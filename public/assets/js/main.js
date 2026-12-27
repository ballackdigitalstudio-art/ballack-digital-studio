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


// BDS AI Companion — persistent visitor assistant.
(() => {
  if (document.querySelector(".bds-assistant")) return;
  const assistantStyles = document.createElement("link");
  assistantStyles.rel = "stylesheet";
  assistantStyles.href = "/assets/css/bds-assistant.css";
  document.head.append(assistantStyles);

  const root = document.createElement("section");
  root.className = "bds-assistant";
  root.setAttribute("aria-label", "BDS AI Companion");
  root.innerHTML = `
    <div class="bds-assistant-greeting" role="status" aria-live="polite">
      <button class="bds-greeting-close" type="button" aria-label="Tutup sapaan">×</button>
      <span class="bds-assistant-kicker">BDS AI COMPANION</span>
      <p>Halo! Selamat datang di BALLACK Digital Studio. Ada yang bisa saya bantu?</p>
      <button class="bds-greeting-open" type="button">Ayo ngobrol <span aria-hidden="true">↗</span></button>
    </div>
    <button class="bds-assistant-launcher" type="button" aria-label="Buka BDS AI Companion" aria-expanded="false">
      <img src="/assets/images/ballack-logo-neon.png" alt="">
      <span class="bds-launcher-pulse" aria-hidden="true"></span>
    </button>
    <section class="bds-assistant-panel" aria-label="Percakapan dengan BDS AI" aria-hidden="true">
      <header class="bds-chat-header">
        <img src="/assets/images/ballack-logo-neon.png" alt="" width="42" height="42">
        <div><strong>BDS AI Companion</strong><span><i></i> Asisten digital BDS</span></div>
        <button class="bds-chat-close" type="button" aria-label="Tutup percakapan">×</button>
      </header>
      <div class="bds-chat-messages" role="log" aria-live="polite" aria-relevant="additions">
        <div class="bds-chat-message assistant">Halo! Saya BDS AI Companion. Saya siap membantu menjelaskan layanan, portofolio, dan proses kerja BALLACK Digital Studio. Apa yang ingin kamu ketahui?</div>
      </div>
      <div class="bds-chat-suggestions">
        <button type="button">Layanan BDS</button><button type="button">Lihat portofolio</button><button type="button">Konsultasi proyek</button>
      </div>
      <form class="bds-chat-form">
        <label class="bds-sr-only" for="bds-chat-input">Tulis pesan</label>
        <textarea id="bds-chat-input" rows="1" maxlength="1200" placeholder="Tulis pertanyaanmu..." required></textarea>
        <button type="submit" aria-label="Kirim pesan"><span aria-hidden="true">↑</span></button>
      </form>
      <p class="bds-chat-note">AI dapat membuat kekeliruan. Konfirmasi detail proyek bersama tim BDS.</p>
    </section>`;
  document.body.append(root);

  const launcher = root.querySelector(".bds-assistant-launcher");
  const panel = root.querySelector(".bds-assistant-panel");
  const greeting = root.querySelector(".bds-assistant-greeting");
  const closeGreeting = root.querySelector(".bds-greeting-close");
  const messagesEl = root.querySelector(".bds-chat-messages");
  const form = root.querySelector(".bds-chat-form");
  const input = root.querySelector("#bds-chat-input");
  const send = form.querySelector("button");
  const suggestions = root.querySelector(".bds-chat-suggestions");
  const history = [];
  let busy = false;

  function openChat() {
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    launcher.setAttribute("aria-expanded", "true");
    greeting.classList.remove("is-visible");
    window.setTimeout(() => input.focus(), 180);
  }
  function closeChat() {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    launcher.setAttribute("aria-expanded", "false");
  }
  function addMessage(role, text) {
    const bubble = document.createElement("div");
    bubble.className = "bds-chat-message " + role;
    bubble.textContent = text;
    messagesEl.append(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return bubble;
  }
  async function sendMessage(value) {
    const message = value.trim();
    if (!message || busy) return;
    busy = true;
    send.disabled = true;
    suggestions.hidden = true;
    addMessage("user", message);
    input.value = "";
    input.style.height = "auto";
    history.push({ role: "user", content: message });
    const typing = addMessage("assistant typing", "Sedang berpikir…");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-12) })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Maaf, koneksi asisten sedang bermasalah. Silakan coba lagi.");
      if (!data.reply) throw new Error("Saya belum menerima jawaban. Silakan coba sekali lagi.");
      typing.textContent = data.reply;
      typing.classList.remove("typing");
      history.push({ role: "assistant", content: data.reply });
    } catch (error) {
      typing.textContent = error.message || "Maaf, saya belum bisa menjawab saat ini.";
      typing.classList.remove("typing");
      typing.classList.add("error");
      history.pop();
    } finally {
      busy = false;
      send.disabled = false;
      input.focus();
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  launcher.addEventListener("click", () => panel.classList.contains("is-open") ? closeChat() : openChat());
  root.querySelector(".bds-greeting-open").addEventListener("click", openChat);
  root.querySelector(".bds-chat-close").addEventListener("click", closeChat);
  closeGreeting.addEventListener("click", () => greeting.classList.remove("is-visible"));
  form.addEventListener("submit", event => { event.preventDefault(); sendMessage(input.value); });
  input.addEventListener("input", () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 112) + "px"; });
  suggestions.querySelectorAll("button").forEach(button => button.addEventListener("click", () => sendMessage(button.textContent)));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeChat(); });
  window.setTimeout(() => { if (!panel.classList.contains("is-open")) greeting.classList.add("is-visible"); }, 2600);
})();
