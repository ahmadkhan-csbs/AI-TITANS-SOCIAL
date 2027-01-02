// ===============================
// AI TITANS SOCIAL
// script.js
// ===============================

// Navbar Background Change on Scroll

const navbar = document.querySelector(".navbar");

function syncHeaderHeight() {
    document.documentElement.style.setProperty("--nav-height", navbar.offsetHeight + "px");
}

syncHeaderHeight();
if ("ResizeObserver" in window) {
    new ResizeObserver(syncHeaderHeight).observe(navbar);
} else {
    window.addEventListener("resize", syncHeaderHeight);
}

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "#0F172A";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

    } else {

        navbar.style.background = "rgba(15,23,42,.85)";
        navbar.style.boxShadow = "none";
    }

});


// ===============================
// Hero Text Typing Effect
// ===============================


const heroTitle = document.querySelector(".hero h2");

const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

if (heroTitle && !motion?.matches) {
    const original = [...heroTitle.childNodes];
    const text = heroTitle.innerText.trim();
    heroTitle.replaceChildren();
    let index = 0;

    function typeText() {
        if (motion?.matches || index >= text.length) {
            heroTitle.replaceChildren(...original);
            return;
        }
        const character = text[index++];
        heroTitle.append(character === "\n" ? document.createElement("br") : character);
        setTimeout(typeText, 60);
    }

    typeText();
}

// ===============================
// Navigation Buttons
// ===============================

const loginBtn = document.getElementById("loginBtn");
const startBtn = document.getElementById("startBtn");
const heroStart = document.getElementById("heroStart");
const watchDemo = document.getElementById("watchDemo");

// Login Button

if (loginBtn) {

    loginBtn.addEventListener("click", () => {

        window.location.href = "login.html";

    });

}

// Navbar Get Started

if (startBtn) {

    startBtn.addEventListener("click", () => {

        window.location.href = "login.html";

    });

}

// Hero Get Started

if (heroStart) {

    heroStart.addEventListener("click", () => {

        window.location.href = "login.html";

    });

}

// The preview is available without signing in.
watchDemo?.addEventListener("click", () => {
    window.location.href = "assets/dashboard.png";
});

document.querySelectorAll(".pricing .primary-btn, .cta .primary-btn").forEach((button) => {
    button.addEventListener("click", () => {
        window.location.href = "login.html";
    });
});
