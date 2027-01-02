"""Offline homepage tests. Set CHROMIUM_PATH to use a system Chromium."""
import os
from pathlib import Path
import unittest
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class MotionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()

    def site(self, motion):
        page = self.browser.new_page(reduced_motion=motion)
        self.addCleanup(page.close)

        def route(request):
            url = urlsplit(request.request.url)
            source = (ROOT / (url.path.strip("/") or "index.html")).resolve()
            if url.hostname == "prototype.test" and ROOT in source.parents and source.is_file():
                return request.fulfill(path=source)
            return request.abort()

        page.route("**/*", route)
        page.goto("https://prototype.test/")
        return page

    def test_reduced_motion_at_load(self):
        page = self.site("reduce")
        expect(page.locator(".hero h2")).to_contain_text("Plan Your Posts.")
        self.assertEqual(page.evaluate("document.getAnimations().map(a => a.animationName)"), [])
        expect(page.locator("html")).to_have_css("scroll-behavior", "auto")
        page.locator("#heroStart").hover()
        expect(page.locator("#heroStart")).to_have_css("transform", "none")
        page.locator('[href="#features"]').click()
        self.assertTrue(page.url.endswith("#features"))

    def test_switching_mid_typing_finishes_the_heading(self):
        page = self.site("no-preference")
        self.assertTrue(page.evaluate("document.getAnimations().length > 0"))
        page.emulate_media(reduced_motion="reduce")
        heading = page.locator(".hero h2")
        expect(heading).to_contain_text("Plan Your Posts.", timeout=800)
        expect(heading.locator("br")).to_have_count(1)
        self.assertEqual(page.evaluate("document.getAnimations().length"), 0)
        page.emulate_media(reduced_motion="no-preference")
        expect(heading).to_contain_text("Plan Your Posts.")

    def test_default_motion_preserves_the_complete_mobile_heading(self):
        page = self.site("no-preference")
        page.set_viewport_size({"width": 360, "height": 760})
        heading = page.locator(".hero h2")
        expect(heading).to_have_text("Create Once. Plan Your Posts.", use_inner_text=True)
        expect(heading.locator("br")).to_have_count(1)
        expect(page.locator("html")).to_have_css("scroll-behavior", "smooth")
