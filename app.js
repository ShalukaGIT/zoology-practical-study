(() => {
  const practicals = window.ZOO_DATA || [];
  const state = {
    pracIdx: 0,
    specIdx: 0,
    imgIdx: 0,
    showOutcomes: false,
    lbImages: [],
    lbIndex: 0,
    lbZoomed: false,
  };

  const els = {
    notePosLabel: document.getElementById("notePosLabel"),
    progressFill: document.getElementById("progressFill"),
    notesToggleBtn: document.getElementById("notesToggleBtn"),
    outcomesDrawer: document.getElementById("outcomesDrawer"),
    specimenCard: document.getElementById("specimenCard"),
    prevSpecBtn: document.getElementById("prevSpecBtn"),
    nextSpecBtn: document.getElementById("nextSpecBtn"),
    specMiniCounter: document.getElementById("specMiniCounter"),
    prevPracBtn: document.getElementById("prevPracBtn"),
    nextPracBtn: document.getElementById("nextPracBtn"),
    pracLabelBtn: document.getElementById("pracLabelBtn"),
    pracCodeText: document.getElementById("pracCodeText"),
    pracTitleText: document.getElementById("pracTitleText"),
    pracSheet: document.getElementById("pracSheet"),
    closeSheetBtn: document.getElementById("closeSheetBtn"),
    pracSheetList: document.getElementById("pracSheetList"),
    lightbox: document.getElementById("lightbox"),
    lbCounter: document.getElementById("lbCounter"),
    lbZoomBtn: document.getElementById("lbZoomBtn"),
    lbCloseBtn: document.getElementById("lbCloseBtn"),
    lbStage: document.getElementById("lbStage"),
    lbImg: document.getElementById("lbImg"),
    lbCaption: document.getElementById("lbCaption"),
    lbPrevBtn: document.getElementById("lbPrevBtn"),
    lbNextBtn: document.getElementById("lbNextBtn"),
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    if (!practicals.length) return;
    const prac = practicals[state.pracIdx];
    const specs = prac.specimens || [];
    if (state.specIdx >= specs.length) state.specIdx = 0;
    if (state.specIdx < 0) state.specIdx = Math.max(0, specs.length - 1);
    const spec = specs[state.specIdx];
    const imgs = (spec && spec.images) || [];
    if (state.imgIdx >= imgs.length) state.imgIdx = 0;

    // Progress bar
    const total = specs.length || 1;
    const pos = state.specIdx + 1;
    els.notePosLabel.textContent = `Note ${pos} of ${total}`;
    els.specMiniCounter.textContent = `${pos} / ${total}`;
    els.progressFill.style.width = `${Math.round((pos / total) * 100)}%`;

    // Bottom practical pill
    const numMatch = (prac.code || "").match(/\d+/);
    const pNum = numMatch ? numMatch[0].padStart(2, "0") : String(state.pracIdx + 1).padStart(2, "0");
    els.pracCodeText.textContent = `PRACTICAL ${pNum}`;
    els.pracTitleText.textContent = prac.title || prac.shortTitle;

    // Outcomes drawer
    els.notesToggleBtn.classList.toggle("active", state.showOutcomes);
    els.outcomesDrawer.classList.toggle("hidden", !state.showOutcomes);
    if (state.showOutcomes) {
      const conceptsHtml = (prac.concepts || [])
        .map(
          (c) => `<h4>${esc(c.title)}</h4><ul>${c.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
        )
        .join("");
      els.outcomesDrawer.innerHTML = `
        <h4>Objectives &amp; Outcomes</h4>
        <ul>
          ${(prac.objectives || []).map((o) => `<li>${esc(o)}</li>`).join("")}
          ${(prac.outcomes || []).map((o) => `<li><strong>Outcome:</strong> ${esc(o)}</li>`).join("")}
        </ul>
        ${conceptsHtml}`;
    }

    // Specimen card
    if (!spec) {
      els.specimenCard.innerHTML = `<p class="note-text">No notes in this practical.</p>`;
      return;
    }

    const activeImg = imgs[state.imgIdx] || { file: "", caption: "" };
    const thumbsHtml =
      imgs.length > 1
        ? `<div class="thumb-dots-strip">
            ${imgs
              .map(
                (im, i) => `
              <button class="mini-thumb ${i === state.imgIdx ? "active" : ""}" data-thumb-idx="${i}" type="button" title="${esc(im.caption)}">
                <img src="images/${esc(im.file)}" alt="${esc(im.caption)}" />
              </button>`
              )
              .join("")}
           </div>`
        : "";

    const taxText = Object.entries(spec.taxonomy || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join(" \u2022 ");

    els.specimenCard.innerHTML = `
      <div class="hero-img-wrap" id="heroZoomTrigger">
        <img src="images/${esc(activeImg.file)}" alt="${esc(activeImg.caption)}" />
        <button class="zoom-circle-btn" type="button" aria-label="Zoom image">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
        </button>
      </div>
      ${thumbsHtml}
      <p class="img-cap-line">${esc(activeImg.caption)}</p>

      <h2 class="spec-title">${esc(spec.name)}</h2>
      ${spec.commonName ? `<p class="spec-sub">${esc(spec.commonName)}</p>` : `<div style="height:8px"></div>`}

      ${
        taxText
          ? `<div class="note-block">
               <p class="note-label"><span class="note-dot"></span>Taxonomy</p>
               <p class="note-text">${esc(taxText)}</p>
             </div>`
          : ""
      }

      <div class="note-block">
        <p class="note-label"><span class="note-dot"></span>Habitat</p>
        <p class="note-text">${esc(spec.habitat)}</p>
      </div>

      <div class="note-block">
        <p class="note-label"><span class="note-dot"></span>Mode of Life</p>
        <p class="note-text">${esc(spec.modeOfLife)}</p>
      </div>

      ${
        (spec.morphology || []).length
          ? `<div class="note-block">
               <p class="note-label"><span class="note-dot"></span>Morphology</p>
               <p class="note-text">${esc(spec.morphology.join(" "))}</p>
             </div>`
          : ""
      }

      ${
        (spec.sif || []).length
          ? `<div class="note-block" style="margin-bottom:0;">
               <p class="note-label"><span class="note-dot"></span>Special Identification Features</p>
               <ul class="sif-list">${spec.sif.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
             </div>`
          : ""
      }
    `;
  }

  function renderPracSheet() {
    els.pracSheetList.innerHTML = practicals
      .map(
        (p, i) => `
        <button class="sheet-item ${i === state.pracIdx ? "active" : ""}" data-jump-prac="${i}" type="button">
          <strong>${esc(p.code)}</strong> — ${esc(p.title)} (${p.specimens.length} notes)
        </button>`
      )
      .join("");
  }

  function openLightbox(images, index) {
    state.lbImages = images;
    state.lbIndex = index;
    state.lbZoomed = false;
    renderLightbox();
    els.lightbox.classList.remove("hidden");
  }

  function renderLightbox() {
    const item = state.lbImages[state.lbIndex];
    if (!item) return;
    els.lbImg.src = `images/${item.file}`;
    els.lbImg.alt = item.caption || "";
    els.lbCaption.textContent = item.caption || "";
    els.lbCounter.textContent = `${state.lbIndex + 1} / ${state.lbImages.length}`;
    els.lbStage.classList.toggle("zoomed", state.lbZoomed);
    els.lbZoomBtn.textContent = state.lbZoomed ? "1× Fit" : "2× Zoom";
  }

  // Controls
  els.notesToggleBtn.addEventListener("click", () => {
    state.showOutcomes = !state.showOutcomes;
    render();
  });

  els.prevSpecBtn.addEventListener("click", () => {
    state.specIdx -= 1;
    state.imgIdx = 0;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.nextSpecBtn.addEventListener("click", () => {
    state.specIdx += 1;
    state.imgIdx = 0;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.prevPracBtn.addEventListener("click", () => {
    state.pracIdx = (state.pracIdx - 1 + practicals.length) % practicals.length;
    state.specIdx = 0;
    state.imgIdx = 0;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.nextPracBtn.addEventListener("click", () => {
    state.pracIdx = (state.pracIdx + 1) % practicals.length;
    state.specIdx = 0;
    state.imgIdx = 0;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.pracLabelBtn.addEventListener("click", () => {
    renderPracSheet();
    els.pracSheet.classList.remove("hidden");
  });

  els.closeSheetBtn.addEventListener("click", () => els.pracSheet.classList.add("hidden"));
  els.pracSheet.addEventListener("click", (e) => {
    if (e.target === els.pracSheet) els.pracSheet.classList.add("hidden");
  });

  document.addEventListener("click", (e) => {
    const thumb = e.target.closest("[data-thumb-idx]");
    if (thumb) {
      state.imgIdx = Number(thumb.dataset.thumbIdx);
      render();
      return;
    }
    if (e.target.closest("#heroZoomTrigger")) {
      const spec = practicals[state.pracIdx]?.specimens?.[state.specIdx];
      if (spec && spec.images && spec.images.length) {
        openLightbox(spec.images, state.imgIdx);
      }
      return;
    }
    const jump = e.target.closest("[data-jump-prac]");
    if (jump) {
      state.pracIdx = Number(jump.dataset.jumpPrac);
      state.specIdx = 0;
      state.imgIdx = 0;
      els.pracSheet.classList.add("hidden");
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  els.lbCloseBtn.addEventListener("click", () => els.lightbox.classList.add("hidden"));
  els.lbZoomBtn.addEventListener("click", () => {
    state.lbZoomed = !state.lbZoomed;
    renderLightbox();
  });
  els.lbPrevBtn.addEventListener("click", () => {
    if (!state.lbImages.length) return;
    state.lbIndex = (state.lbIndex - 1 + state.lbImages.length) % state.lbImages.length;
    state.lbZoomed = false;
    renderLightbox();
  });
  els.lbNextBtn.addEventListener("click", () => {
    if (!state.lbImages.length) return;
    state.lbIndex = (state.lbIndex + 1) % state.lbImages.length;
    state.lbZoomed = false;
    renderLightbox();
  });

  render();
})();
