// ------- Dark mode -------
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme){
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

// load saved theme or use system
const saved = localStorage.getItem("theme");
if (saved) {
  setTheme(saved);
} else {
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(prefersDark ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// ------- Mobile menu -------
const menuBtn = document.getElementById("menuBtn");
const siteNav = document.getElementById("siteNav");

menuBtn.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Close menu when clicking a link (mobile)
siteNav.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link) return;
  siteNav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});
