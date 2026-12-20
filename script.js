document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const year = document.querySelector("#year");

if (year) year.textContent = new Date().getFullYear();

const profileCard = document.querySelector(".profile-card");
const profileMotion = document.querySelector(".profile-motion");

if (profileCard) {
  const front = profileCard.querySelector(".profile-front");
  const back = profileCard.querySelector(".profile-back");
  const flip = profileCard.querySelector(".profile-flip-trigger");
  const returnToPhoto = profileCard.querySelector(".profile-flip-return");

  if (front && back && flip && returnToPhoto) {
    let turnTimer;
    const setFlipped = (flipped, moveFocus = true) => {
      if (moveFocus) {
        window.clearTimeout(turnTimer);
        profileCard.classList.add("is-turning");
        turnTimer = window.setTimeout(() => profileCard.classList.remove("is-turning"), 950);
      }
      profileCard.classList.toggle("is-flipped", flipped);
      front.inert = flipped;
      back.inert = !flipped;
      front.setAttribute("aria-hidden", String(flipped));
      back.setAttribute("aria-hidden", String(!flipped));
      if (moveFocus) (flipped ? returnToPhoto : flip).focus({ preventScroll: true });
    };

    flip.addEventListener("click", () => setFlipped(true));
    returnToPhoto.addEventListener("click", () => setFlipped(false));
    setFlipped(false, false);
    profileCard.classList.add("flip-ready");
  }
}

async function initializePortrait() {
  const frame = profileCard?.querySelector(".portrait-frame");
  const image = frame?.querySelector("img");
  const loader = frame?.querySelector(".portrait-loader");
  if (!frame || !image || !loader) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion) {
    frame.classList.add("portrait-pending");
    loader.hidden = false;
  }

  const loadImage = async () => {
    if (!image.complete) {
      await new Promise((resolve) => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      });
    }
    return image.naturalWidth > 0;
  };

  const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));
  let timeout;
  const deadline = new Promise((resolve) => {
    timeout = window.setTimeout(() => resolve(image.naturalWidth > 0), 6500);
  });
  const [loaded] = await Promise.all([
    Promise.race([loadImage(), deadline]),
    reducedMotion ? Promise.resolve() : wait(2300),
  ]);
  window.clearTimeout(timeout);

  const reveal = () => {
    frame.classList.remove("portrait-pending", "portrait-failed");
    if (!reducedMotion && !profileCard.classList.contains("motion-paused")) {
      frame.classList.add("portrait-revealed");
      window.setTimeout(() => { loader.hidden = true; }, 500);
    } else {
      loader.hidden = true;
    }
  };

  if (loaded) {
    reveal();
  } else {
    frame.classList.remove("portrait-pending");
    frame.classList.add("portrait-failed");
    loader.hidden = true;
    // A slow image can still appear if it finishes after the deadline.
    if (image.naturalWidth > 0) reveal();
    else if (!image.complete) image.addEventListener("load", reveal, { once: true });
  }
}

initializePortrait();

if (profileCard && profileMotion) {
  profileMotion.addEventListener("click", () => {
    const paused = profileCard.classList.toggle("motion-paused");
    profileMotion.querySelector(".motion-label").textContent = paused ? "Resume motion" : "Pause motion";
  });
}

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
