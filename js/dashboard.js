// ==========================================
// AI TITANS SOCIAL
// Dashboard JS
// ==========================================

// -------------------------------
// Active Sidebar Menu
// -------------------------------

const destinations = {
    Dashboard: ".topbar h1",
    Scheduler: ".right-column .panel h3",
    Analytics: ".left-column .panel h3"
};

document.querySelectorAll(".menu li:not(#logoutBtn)").forEach(item => {
    const name = item.querySelector("span").textContent.trim();
    enableShortcut(item, name);
    item.addEventListener("click", () => {
        if (name === "Inbox") return document.querySelector(".fa-envelope")?.click();
        if (name === "AI Content") return document.querySelector(".hero-box button")?.click();
        const target = destinations[name] && document.querySelector(destinations[name]);
        if (!target) return alert(name + " is unavailable in this prototype.");
        document.querySelector(".menu .active")?.classList.remove("active");
        item.classList.add("active");
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "center" });
    });
});

// -------------------------------
// Hero Button
// -------------------------------

const heroButton = document.querySelector(".hero-box button");

if(heroButton){

heroButton.addEventListener("click",()=>{

alert("🚀 AI Content Generator will be available soon!");

});

}

// -------------------------------
// Notification Bell
// -------------------------------

function enableShortcut(element, label) {
    if (!element) return;
    element.setAttribute("role", "button");
    element.setAttribute("aria-label", label);
    element.tabIndex = 0;
    element.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        if (!event.repeat) element.click();
    });
}

const bell = document.querySelector(".fa-bell");
enableShortcut(bell, "Notifications");

if(bell){

bell.addEventListener("click",()=>{

alert("🔔 No New Notifications");

});

}

// -------------------------------
// Mail
// -------------------------------

const mail = document.querySelector(".fa-envelope");

enableShortcut(mail, "Inbox");

if(mail){

mail.addEventListener("click",()=>{

alert("📧 Inbox is empty");

});

}

// -------------------------------
// Animated Counter
// -------------------------------

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const counters=document.querySelectorAll(".card h2");

counters.forEach(counter=>{
    if (reduceMotion) return;

let target=counter.innerText;

if(target.includes("K")){

let num=parseFloat(target);

let count=0;

let interval=setInterval(()=>{

count+=0.2;

counter.innerText=count.toFixed(1)+"K";

if(count>=num){

counter.innerText=target;

clearInterval(interval);

}

},30);

}

else if(target.includes("%")){

let num=parseInt(target);

let count=0;

let interval=setInterval(()=>{

count++;

counter.innerText=count+"%";

if(count>=num){

counter.innerText=target;

clearInterval(interval);

}

},20);

}

else{

let num=parseInt(target);

let count=0;

let step=Math.ceil(num/60);

let interval=setInterval(()=>{

count+=step;

counter.innerText=count;

if(count>=num){

counter.innerText=target;

clearInterval(interval);

}

},20);

}

});

// -------------------------------
// Cards Hover Animation
// -------------------------------

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{
    if (reduceMotion) return;

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px) scale(1)";

});

});

// -------------------------------
// Panels Animation
// -------------------------------

const panels=document.querySelectorAll(".panel");

panels.forEach(panel=>{

panel.addEventListener("mouseenter",()=>{

panel.style.boxShadow="0 25px 60px rgba(37,99,235,.25)";

});

panel.addEventListener("mouseleave",()=>{

panel.style.boxShadow="none";

});

});

// -------------------------------
// Welcome Message
// -------------------------------

const hour=new Date().getHours();

let greeting="Welcome 👋";

if(hour<12){

greeting="🌅 Good Morning";

}

else if(hour<18){

greeting="☀️ Good Afternoon";

}

else{

greeting="🌙 Good Evening";

}

const heading=document.querySelector(".topbar h1");

if(heading){

heading.innerText=greeting;

}

// -------------------------------
// Console
// -------------------------------

console.log("AI TITANS SOCIAL Dashboard Loaded 🚀");




// ===============================
// USER WELCOME
// ===============================

function refreshWelcome() {
    const welcomeText = document.querySelector(".welcome-text");
    if (!welcomeText) return;
    let name = "";
    try {
        const email = localStorage.getItem("userEmail");
        name = email?.split("@")[0].trim() || "";
    } catch {
        // A cached page must not retain the previous visitor's name.
    }
    const displayName = name.charAt(0).toUpperCase() + name.slice(1);
    welcomeText.textContent = displayName ? `Welcome back, ${displayName} 👋` : "Welcome back 👋";
}

refreshWelcome();
window.addEventListener("pageshow", refreshWelcome);
window.addEventListener("storage", event => {
    if (event.key === "userEmail" || event.key === null) refreshWelcome();
});

// ===============================
// Logout
// ===============================

const logoutBtn = document.getElementById("logoutBtn");

enableShortcut(logoutBtn, "Log out");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            try {
                localStorage.removeItem("userEmail");
            } catch {
                alert("This browser blocked clearing your saved email. Check site storage.");
                return;
            }

            window.location.href = "login.html";

        }

    });

}