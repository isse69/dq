const demoHamburger = document.getElementById("demoHamburger");
const demoNavLinks = document.getElementById("demoNavLinks");
const demoTopBtn = document.getElementById("demoTopBtn");
const themeToggle = document.getElementById("themeToggle");

// Hamburger
if (demoHamburger && demoNavLinks) {
  demoHamburger.addEventListener("click", () => {
    demoNavLinks.classList.toggle("active");
  });

  document.querySelectorAll("#demoNavLinks a").forEach(a => {
    a.addEventListener("click", () => demoNavLinks.classList.remove("active"));
  });
}

// Back to top
window.addEventListener("scroll", () => {
  if (demoTopBtn) demoTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

if (demoTopBtn) {
  demoTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Dark / Light
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
}

// Fade in
const fades = document.querySelectorAll(".fade");
if (fades.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("show");
    });
  }, { threshold: 0.2 });

  fades.forEach(el => obs.observe(el));
}

// Active nav link on scroll (ScrollSpy)
const pageSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function setActiveLink() {
  let current = "";

  pageSections.forEach(section => {
    const sectionTop = section.offsetTop - 140;
    if (window.scrollY >= sectionTop) current = section.id;
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) link.classList.add("active");
  });
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();

// ===== Project Modal =====
const projectCards = document.querySelectorAll(".project-card");
const modal = document.getElementById("projectModal");
const closeModal = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const modalLink = document.getElementById("modalLink");

if (modal && closeModal) {
  projectCards.forEach(card => {
    card.addEventListener("click", (e) => {
      // haddii user-ku click gareeyo button/link, modal ha furmin
      if (e.target.closest("a")) return;

      modalTitle.textContent = card.dataset.title || "Project";
      modalDescription.textContent = card.dataset.description || "";
      modalTech.textContent = card.dataset.tech || "";
      modalLink.href = card.dataset.link || "#";

      modal.style.display = "flex";
    });
  });

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });
}


