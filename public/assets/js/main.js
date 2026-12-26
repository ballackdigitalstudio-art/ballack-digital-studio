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
