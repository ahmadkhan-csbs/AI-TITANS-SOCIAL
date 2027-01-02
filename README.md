# AI Titans Social · UI prototype

The first version of a social media dashboard, built with HTML, CSS and JavaScript. See [AI Titans Social V2](https://github.com/ahmadkhan-csbs/AI-TITANS-SOCIAL-V2) for Firebase sign-in, the editor and the scheduler.

[Open the demo](https://ai-titans-social.vercel.app/)

[![AI Titans landing page and dashboard preview](docs/preview.jpg)](https://ai-titans-social.vercel.app/)

## Try the prototype

Choose **Get Started** and enter a sample address such as `demo@example.com` and a made-up password of at least eight characters. The form only checks the input locally. It saves the email address in this browser until logout.

Dashboard statistics are examples. No social accounts are connected and no posts are sent.

## Run locally

From the repository root, start a static server.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. No build step is required.

## Check homepage motion

In a Python environment with Playwright and Chromium installed, run `python -B -m unittest discover -s tests -v`. Set `CHROMIUM_PATH` to the path of a system Chromium executable if needed. The tests use local assets and cover the default heading, reduced motion at load and a preference change while the heading is animating.
