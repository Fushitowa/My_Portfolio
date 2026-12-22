document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const year = document.querySelector("#year");

if (year) year.textContent = new Date().getFullYear();

if (menuToggle && navLinks) {
  const setMenu = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    navLinks.classList.toggle("is-open", open);
  };

  menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
      setMenu(false);
    }
  });

  window.matchMedia("(min-width: 821px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const aboutSection = document.querySelector(".about-section");
if (aboutSection && "IntersectionObserver" in window && !reducedMotion.matches) {
  const intro = aboutSection.querySelector(".about-intro");
  const paragraphs = [...aboutSection.querySelectorAll(".about-copy > p")];
  const revealAbout = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const animateCircuit = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-in-view", entry.isIntersecting));
  }, { threshold: 0.15 });

  document.documentElement.classList.add("about-motion-ready");
  if (intro) {
    revealAbout.observe(intro);
    animateCircuit.observe(intro);
  }
  paragraphs.forEach((paragraph) => revealAbout.observe(paragraph));
}
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(".reveal").forEach((item) => {
    // Keep content already in view visible on first paint.
    if (item.getBoundingClientRect().top < window.innerHeight) return;
    item.classList.add("reveal-ready");
    revealObserver.observe(item);
  });
}

const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections = sectionLinks.map((link) => document.querySelector(link.getAttribute("href")));
let scrollScheduled = false;

function updateCurrentSection() {
  const marker = window.scrollY + 120;
  let current = -1;
  sections.forEach((section, index) => {
    if (section && section.offsetTop <= marker) current = index;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 && window.scrollY > 0) {
    current = sections.length - 1;
  }
  sectionLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollScheduled = false;
}

window.addEventListener("scroll", () => {
  if (!scrollScheduled) {
    scrollScheduled = true;
    window.requestAnimationFrame(updateCurrentSection);
  }
}, { passive: true });
window.addEventListener("resize", updateCurrentSection);
updateCurrentSection();
