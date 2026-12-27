const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka menu");
    });
  });
}

const serviceBackLink = document.querySelector(".service-back");
if (serviceBackLink) {
  const source = new URLSearchParams(window.location.search).get("from");
  serviceBackLink.href = source === "layanan" ? "layanan.html" : "index.html#layanan";
}

const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

// Subtle reveal motion: content enters once as it becomes visible.
const revealItems = document.querySelectorAll("main section, .service-card, .portfolio-card, .service-feature-grid article, .process-grid article");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");
  revealItems.forEach((item, index) => {
    if (!item.hasAttribute("data-reveal")) item.setAttribute("data-reveal", "");
    if (index % 4) item.setAttribute("data-reveal-delay", String(index % 4));
  });
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
  revealItems.forEach(item => revealObserver.observe(item));
}


// BDS atmospheric motion: decorative only, accessible, and intentionally lightweight.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const scene = document.createElement("div");
  scene.className = "ambient-scene";
  scene.setAttribute("aria-hidden", "true");
  scene.innerHTML = '<div class="ambient-aurora ambient-aurora--one"></div><div class="ambient-aurora ambient-aurora--two"></div><div class="ambient-particles"></div>';
  document.body.prepend(scene);

  const particleLayer = scene.querySelector(".ambient-particles");
  const particlePositions = [
    [8,24,3,18,0],[17,72,2,23,3],[26,42,3,20,7],[35,84,2,25,2],
    [44,18,2,22,9],[53,64,3,19,5],[62,34,2,24,1],[71,78,3,21,8],
    [80,25,2,26,4],[91,57,3,20,10],[13,91,2,24,12],[31,12,2,22,6],
    [48,92,3,25,11],[67,9,2,21,13],[86,88,2,23,14],[96,16,2,26,15],
    [5,55,2,20,16],[58,48,2,24,17]
  ];
  particlePositions.forEach(([x,y,size,duration,delay]) => {
    const particle = document.createElement("span");
    particle.className = "ambient-particle";
    particle.style.setProperty("--x", x + "%");
    particle.style.setProperty("--y", y + "%");
    particle.style.setProperty("--size", size + "px");
    particle.style.setProperty("--duration", duration + "s");
    particle.style.setProperty("--delay", -delay + "s");
    particleLayer.appendChild(particle);
  });

  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, {passive:true});
  }
})();


// Keep the active navigation item in sync with the actual page URL.
(() => {
  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const navLinks = document.querySelectorAll(".site-nav a[href]");
  navLinks.forEach(link => {
    const target = new URL(link.getAttribute("href"), window.location.href);
    const targetFile = (target.pathname.split("/").pop() || "index.html").toLowerCase();
    const isCurrent = targetFile === currentFile && !target.hash;
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
})();

