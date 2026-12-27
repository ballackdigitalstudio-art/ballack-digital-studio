(() => {
  const form = document.querySelector("#project-planner-form");
  if (!form) return;

  const progressValue = document.querySelector("#planner-progress-value");
  const progressBar = document.querySelector("#planner-progress-bar");
  const summary = document.querySelector("#planner-summary");
  const actions = document.querySelector("#planner-result-actions");
  const whatsapp = document.querySelector("#planner-whatsapp");
  const copyButton = document.querySelector("#planner-copy");
  const copyStatus = document.querySelector("#planner-copy-status");
  let currentSummary = "";

  const fields = {
    type: () => form.querySelector('input[name="projectType"]:checked')?.value || "",
    goal: () => form.elements.goal.value,
    timeline: () => form.elements.timeline.value,
    features: () => [...form.querySelectorAll('input[name="features"]:checked')].map(input => input.value),
    notes: () => form.elements.notes.value.trim(),
    name: () => form.elements.name.value.trim(),
    organization: () => form.elements.organization.value.trim()
  };

  function updateProgress() {
    const checks = [fields.type(), fields.goal(), fields.timeline()];
    const completed = checks.filter(Boolean).length;
    const percent = Math.round(completed / checks.length * 100);
    progressValue.textContent = percent + "%";
    progressBar.style.width = percent + "%";
  }

  function buildSummary() {
    const features = fields.features();
    const lines = [
      "Halo BALLACK Digital Studio, saya ingin mendiskusikan kebutuhan proyek berikut.",
      "",
      "BDS PROJECT PLANNER",
      "Jenis proyek: " + fields.type(),
      "Tujuan: " + fields.goal(),
      "Fitur yang dibutuhkan: " + (features.length ? features.join(", ") : "Belum ditentukan"),
      "Target waktu: " + fields.timeline(),
      "Nama: " + (fields.name() || "Belum diisi"),
      "Organisasi/usaha: " + (fields.organization() || "Belum diisi"),
      "Catatan: " + (fields.notes() || "Tidak ada"),
      "",
      "Mohon informasi mengenai langkah diskusi selanjutnya. Terima kasih."
    ];
    return lines.join("\n");
  }

  function renderSummary() {
    const data = [
      ["JENIS PROYEK", fields.type()],
      ["TUJUAN", fields.goal()],
      ["FITUR", fields.features().join(", ") || "Belum ditentukan"],
      ["TARGET WAKTU", fields.timeline()],
      ["KONTAK", [fields.name(), fields.organization()].filter(Boolean).join(" · ") || "Belum diisi"],
      ["CATATAN", fields.notes() || "Tidak ada"]
    ];
    summary.replaceChildren();
    data.forEach(([label, value]) => {
      if (!value) return;
      const group = document.createElement("div");
      group.className = "summary-group";
      const small = document.createElement("small");
      small.textContent = label;
      const content = document.createElement(label === "CATATAN" ? "p" : "strong");
      content.textContent = value;
      group.append(small, content);
      summary.append(group);
    });
    if (!data.some(([, value]) => value)) {
      const empty = document.createElement("p");
      empty.className = "summary-empty";
      empty.textContent = "Ringkasan proyek akan tampil setelah Anda melengkapi informasi utama.";
      summary.append(empty);
    }
  }

  form.addEventListener("input", updateProgress);
  form.addEventListener("change", updateProgress);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    currentSummary = buildSummary();
    renderSummary();
    whatsapp.href = "https://wa.me/628218852545?text=" + encodeURIComponent(currentSummary);
    actions.hidden = false;
    copyStatus.textContent = "";
    actions.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"nearest"});
  });

  copyButton.addEventListener("click", async () => {
    if (!currentSummary) return;
    try {
      await navigator.clipboard.writeText(currentSummary);
      copyStatus.textContent = "Ringkasan berhasil disalin.";
    } catch {
      copyStatus.textContent = "Salin otomatis tidak tersedia di browser ini. Silakan gunakan tombol WhatsApp.";
    }
  });
  updateProgress();
})();