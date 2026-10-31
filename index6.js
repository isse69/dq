// Smooth scroll for internal links (#contact, #projects, #top...)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", targetId);
  });
});

// Create Back-to-Top button automatically
const topBtn = document.createElement("button");
topBtn.id = "topBtn";
topBtn.type = "button";
topBtn.title = "Back to top";
topBtn.textContent = "↑";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Small form UX: simple validation message
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    const email = form.querySelector("#email");
    const fullname = form.querySelector("#fullname");

    if (fullname && fullname.value.trim().length < 2) {
      e.preventDefault();
      alert("Please enter your full name.");
      fullname.focus();
      return;
    }

    if (email && !email.value.includes("@")) {
      e.preventDefault();
      alert("Please enter a valid email.");
      email.focus();
    }
  });
}
