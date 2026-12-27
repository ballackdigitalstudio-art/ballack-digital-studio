// Interactive portfolio filters and accessible project detail disclosures.
(() => {
  const filters = [...document.querySelectorAll("[data-portfolio-filter]")];
  const cards = [...document.querySelectorAll("[data-portfolio-category]")];
  const count = document.querySelector("[data-portfolio-count]");
  if (!filters.length || !cards.length) return;

  const updateCount = (visible) => {
    if (count) count.textContent = visible + (visible === 1 ? " proyek ditampilkan" : " proyek ditampilkan");
  };

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const category = filter.dataset.portfolioFilter;
      filters.forEach((item) => item.setAttribute("aria-pressed", String(item === filter)));
      let visible = 0;
      cards.forEach((card) => {
        const show = category === "all" || card.dataset.portfolioCategory === category;
        card.hidden = !show;
        if (show) visible++;
      });
      updateCount(visible);
    });
  });

  document.querySelectorAll("[data-portfolio-toggle]").forEach((button) => {
    const detail = document.getElementById(button.getAttribute("aria-controls"));
    if (!detail) return;
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      detail.hidden = expanded;
      button.textContent = expanded ? "Lihat detail proyek" : "Tutup detail proyek";
    });
  });


  // Load a real project website only after the visitor explicitly opens its preview.
  document.querySelectorAll("[data-live-preview]").forEach((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const frame = panel?.querySelector("[data-preview-frame]");
    if (!panel || !frame) return;

    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      button.textContent = expanded ? "Lihat preview langsung" : "Tutup preview";

      if (!expanded && !frame.src) {
        frame.src = frame.dataset.previewFrame;
      }
    });
  });

  document.querySelectorAll("[data-preview-fullscreen]").forEach((button) => {
    button.addEventListener("click", async () => {
      const preview = button.closest(".portfolio-live-preview");
      if (!preview) return;
      try {
        if (document.fullscreenElement === preview) {
          await document.exitFullscreen();
        } else if (preview.requestFullscreen) {
          await preview.requestFullscreen();
        }
      } catch {
        button.textContent = "Mode layar penuh tidak tersedia";
      }
    });
  });

})();