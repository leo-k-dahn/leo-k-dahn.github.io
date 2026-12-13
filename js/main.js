const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const themeBtn = document.getElementById("themeBtn");

// Mobile navigation
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation");
  });
});

// Save the theme when browser storage is available.
let savedTheme = null;
try { savedTheme = localStorage.getItem("leo-portfolio-theme"); } catch { /* Storage can be disabled by browser privacy settings. */ }
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";

function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeBtn.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
}
updateThemeButton();
themeBtn.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try { localStorage.setItem("leo-portfolio-theme", dark ? "dark" : "light"); } catch { /* Theme still changes for this visit. */ }
  updateThemeButton();
});

// Reading progress, back-to-top control, and current section navigation.
const progress = document.getElementById("readingProgress");
const backToTop = document.getElementById("backToTop");
const sectionLinks = [...nav.querySelectorAll("a[href^='#']")];
const observedSections = sectionLinks.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean);

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${amount}%`;
  backToTop.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const active = link.hash === `#${entry.target.id}`;
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-25% 0px -60% 0px" });
  observedSections.forEach((section) => observer.observe(section));
}

// Copy the email address and announce the result to assistive technology.
const copyButton = document.getElementById("copyEmail");
const copyStatus = document.getElementById("copyStatus");
copyButton.addEventListener("click", async () => {
  const email = "dahnleo2006@gmail.com";
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      const field = document.createElement("textarea");
      field.value = email;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copy command unavailable");
    }
    copyStatus.textContent = "Email address copied.";
  } catch {
    copyStatus.textContent = "Select the email address above to copy it.";
  }
  window.setTimeout(() => { copyStatus.textContent = ""; }, 3500);
});

document.getElementById("year").textContent = new Date().getFullYear();
