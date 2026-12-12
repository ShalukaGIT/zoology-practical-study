(() => {
  const practicals = window.ZOO_DATA || [];
  const allSpecimens = practicals.flatMap((p) =>
    p.specimens.map((s) => ({ ...s, pracId: p.id, pracCode: p.code, pracTitle: p.title }))
  );

  const STORAGE_KEY = "zoo1121_mastered_v1";
  let mastered = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

  const state = {
    tab: "study",
    prac: "all",
    search: "",
    fcIndex: 0,
    fcFlipped: false,
    fcHideName: true,
    fcUnmasteredOnly: false,
    quiz: null,
    lbImages: [],
    lbIndex: 0,
    lbZoomed: false,
  };

  const els = {
    masteryPill: document.getElementById("masteryPill"),
    searchToggleBtn: document.getElementById("searchToggleBtn"),
    searchWrap: document.getElementById("searchWrap"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    pracChips: document.getElementById("pracChips"),
    tabStudy: document.getElementById("tabStudy"),
    tabFlashcards: document.getElementById("tabFlashcards"),
    tabQuiz: document.getElementById("tabQuiz"),
    studyOutcomes: document.getElementById("studyOutcomes"),
    studyList: document.getElementById("studyList"),
    fcHideName: document.getElementById("fcHideName"),
    fcUnmasteredOnly: document.getElementById("fcUnmasteredOnly"),
    fcCounter: document.getElementById("fcCounter"),
    fcStage: document.getElementById("fcStage"),
    fcPrevBtn: document.getElementById("fcPrevBtn"),
    fcPracticeBtn: document.getElementById("fcPracticeBtn"),
    fcGotItBtn: document.getElementById("fcGotItBtn"),
    fcNextBtn: document.getElementById("fcNextBtn"),
    quizContainer: document.getElementById("quizContainer"),
    navBtns: document.querySelectorAll(".nav-btn"),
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

  function saveMastered() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...mastered]));
    updateMasteryPill();
  }

  function updateMasteryPill() {
    els.masteryPill.textContent = `${mastered.size} / ${allSpecimens.length} Mastered`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getFilteredSpecimens() {
    const q = state.search.trim().toLowerCase();
    return allSpecimens.filter((s) => {
      if (state.prac !== "all" && s.pracId !== state.prac) return false;
      if (!q) return true;
      const hay = [
        s.name,
        s.commonName,
        s.habitat,
        s.modeOfLife,
        s.pracCode,
        s.pracTitle,
        ...Object.values(s.taxonomy || {}),
        ...(s.morphology || []),
        ...(s.sif || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function renderPracChips() {
    const chips = [
      `<button class="prac-chip ${state.prac === "all" ? "active" : ""}" data-prac="all">All (${allSpecimens.length})</button>`,
      ...practicals.map(
        (p) =>
          `<button class="prac-chip ${state.prac === p.id ? "active" : ""}" data-prac="${p.id}">${esc(p.code)} · ${esc(p.shortTitle)}</button>`
      ),
    ];
    els.pracChips.innerHTML = chips.join("");
  }

  function renderOutcomes() {
    const activePracs = state.prac === "all" ? practicals : practicals.filter((p) => p.id === state.prac);
    if (state.search.trim()) {
      els.studyOutcomes.innerHTML = "";
      return;
    }
    els.studyOutcomes.innerHTML = activePracs
      .map((p, idx) => {
        const openByDefault = state.prac !== "all" && idx === 0;
        const conceptsHtml = (p.concepts || [])
          .map(
            (c) => `
            <h4>${esc(c.title)}</h4>
            <ul>${c.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
          )
          .join("");
        return `
          <div class="accordion-card">
            <button class="accordion-head" data-acc="${p.id}">
              <span>${esc(p.code)}: ${esc(p.title)} (${p.specimens.length} items)</span>
              <span>${openByDefault ? "−" : "+"}</span>
            </button>
            <div class="accordion-body ${openByDefault ? "" : "hidden"}" id="acc-${p.id}">
              <h4>Objectives & Outcomes</h4>
              <ul>
                ${(p.objectives || []).map((o) => `<li>${esc(o)}</li>`).join("")}
                ${(p.outcomes || []).map((o) => `<li><strong>Outcome:</strong> ${esc(o)}</li>`).join("")}
              </ul>
              ${conceptsHtml}
            </div>
          </div>`;
      })
      .join("");
  }

  function renderStudy() {
    renderOutcomes();
    const list = getFilteredSpecimens();
    if (!list.length) {
      els.studyList.innerHTML = `<div class="empty-state">No specimens match "${esc(state.search)}".</div>`;
      return;
    }

    els.studyList.innerHTML = list
      .map((s) => {
        const isMastered = mastered.has(s.id);
        const imgs = (s.images || [])
          .map(
            (img, idx) => `
            <button class="img-thumb-btn" data-zoom-spec="${s.id}" data-zoom-idx="${idx}">
              <span class="zoom-badge">Zoom</span>
              <img src="images/${esc(img.file)}" alt="${esc(img.caption)}" loading="lazy" />
              <div class="img-caption">${esc(img.caption)}</div>
            </button>`
          )
          .join("");
        const taxPills = Object.entries(s.taxonomy || {})
          .map(([k, v]) => `<span class="tax-pill"><strong>${esc(k)}:</strong> ${esc(v)}</span>`)
          .join("");
        return `
          <article class="specimen-card ${isMastered ? "mastered" : ""}">
            <div class="img-strip">${imgs}</div>
            <div class="card-body">
              <div class="card-top">
                <div>
                  <h3 class="spec-name">${esc(s.name)}</h3>
                  ${s.commonName ? `<p class="spec-common">${esc(s.commonName)} · ${esc(s.pracCode)}</p>` : `<p class="spec-common">${esc(s.pracCode)}</p>`}
                </div>
                <button class="master-btn ${isMastered ? "active" : ""}" data-master="${s.id}">
                  ${isMastered ? "Mastered ✓" : "Mark Done"}
                </button>
              </div>
              <div class="tax-row">${taxPills}</div>
              <p class="detail-line"><strong>Habitat:</strong> ${esc(s.habitat)}</p>
              <p class="detail-line"><strong>Mode of Life:</strong> ${esc(s.modeOfLife)}</p>
              ${(s.morphology || []).length ? `<p class="detail-line"><strong>Morphology:</strong> ${esc(s.morphology.join(" "))}</p>` : ""}
              <div class="sif-box">
                <p class="sif-title">Special Identification Features</p>
                <ul>${(s.sif || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function getFlashcardPool() {
    let pool = getFilteredSpecimens();
    if (state.fcUnmasteredOnly) {
      pool = pool.filter((s) => !mastered.has(s.id));
    }
    return pool;
  }

  function renderFlashcards() {
    const pool = getFlashcardPool();
    if (!pool.length) {
      els.fcCounter.textContent = "0 / 0";
      els.fcStage.innerHTML = `<div class="empty-state">All filtered cards are mastered! Uncheck "Need practice only" or switch practicals.</div>`;
      return;
    }
    if (state.fcIndex >= pool.length) state.fcIndex = 0;
    if (state.fcIndex < 0) state.fcIndex = pool.length - 1;
    const s = pool[state.fcIndex];
    els.fcCounter.textContent = `${state.fcIndex + 1} / ${pool.length}`;
    const mainImg = (s.images && s.images[0]) || { file: "", caption: "" };

    if (!state.fcFlipped) {
      els.fcStage.innerHTML = `
        <div class="fc-card" id="fcFlipArea">
          <div>
            <div class="fc-front-img-wrap">
              <img src="images/${esc(mainImg.file)}" alt="${esc(mainImg.caption)}" />
              <button class="zoom-badge" data-zoom-spec="${s.id}" data-zoom-idx="0" style="border:none;cursor:pointer;">Zoom</button>
            </div>
            <p class="detail-line" style="margin-top:10px;text-align:center;"><strong>${esc(s.pracCode)}</strong> · ${esc(state.fcHideName ? "Identify this specimen" : s.name)}</p>
          </div>
          <p class="fc-hint">Tap card to reveal taxonomy, habitat &amp; SIF</p>
        </div>`;
    } else {
      const taxPills = Object.entries(s.taxonomy || {})
        .map(([k, v]) => `<span class="tax-pill"><strong>${esc(k)}:</strong> ${esc(v)}</span>`)
        .join("");
      els.fcStage.innerHTML = `
        <div class="fc-card" id="fcFlipArea">
          <div>
            <h3 class="spec-name">${esc(s.name)}</h3>
            ${s.commonName ? `<p class="spec-common">${esc(s.commonName)}</p>` : ""}
            <div class="tax-row">${taxPills}</div>
            <p class="detail-line"><strong>Habitat:</strong> ${esc(s.habitat)}</p>
            <p class="detail-line"><strong>Mode of Life:</strong> ${esc(s.modeOfLife)}</p>
            <div class="sif-box">
              <p class="sif-title">Special Identification Features</p>
              <ul>${(s.sif || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
            </div>
          </div>
          <p class="fc-hint">Tap card to flip back to image</p>
        </div>`;
    }
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuiz(count = 10) {
    const pool = getFilteredSpecimens().filter((s) => s.images && s.images.length);
    if (pool.length < 4) {
      els.quizContainer.innerHTML = `<div class="empty-state">Select "All" or a practical with at least 4 specimens to run a Spot Quiz.</div>`;
      return;
    }
    const chosen = shuffle(pool).slice(0, Math.min(count, pool.length));
    const questions = chosen.map((target, idx) => {
      const qType = idx % 3;
      const distractors = shuffle(allSpecimens.filter((x) => x.id !== target.id)).slice(0, 3);
      const img = target.images[Math.floor(Math.random() * target.images.length)];
      if (qType === 0) {
        return {
          target,
          img,
          prompt: "Identify this lab specimen / slide:",
          correct: target.name,
          options: shuffle([target.name, ...distractors.map((d) => d.name)]),
        };
      } else if (qType === 1) {
        const getTaxLabel = (x) =>
          [x.taxonomy?.Phylum, x.taxonomy?.Class].filter(Boolean).join(" > ") || x.pracCode;
        const correct = getTaxLabel(target);
        const otherLabels = [];
        for (const d of shuffle(allSpecimens)) {
          const lbl = getTaxLabel(d);
          if (lbl !== correct && !otherLabels.includes(lbl)) otherLabels.push(lbl);
          if (otherLabels.length === 3) break;
        }
        return {
          target,
          img,
          prompt: `Which classification matches ${target.name}?`,
          correct,
          options: shuffle([correct, ...otherLabels]),
        };
      } else {
        const correct = (target.sif && target.sif[0]) || target.habitat;
        const otherSifs = distractors.map((d) => (d.sif && d.sif[0]) || d.habitat);
        return {
          target,
          img,
          prompt: `Which key feature identifies ${target.name}?`,
          correct,
          options: shuffle([correct, ...otherSifs]),
        };
      }
    });

    state.quiz = { questions, idx: 0, score: 0, answered: null };
    renderQuiz();
  }

  function renderQuiz() {
    if (!state.quiz) {
      const poolLen = getFilteredSpecimens().length;
      els.quizContainer.innerHTML = `
        <div class="quiz-card">
          <h3 class="spec-name">Lab Spotter Quiz</h3>
          <p class="detail-line">Test yourself on real micrographs and labelled diagrams from the active practical filter (${poolLen} specimens).</p>
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
            <button class="btn btn-teal" data-start-quiz="10">Start 10 Questions</button>
            <button class="btn btn-ghost" data-start-quiz="20">Start 20 Questions</button>
            <button class="btn btn-ghost" data-start-quiz="999">Full Practical</button>
          </div>
        </div>`;
      return;
    }

    const qState = state.quiz;
    if (qState.idx >= qState.questions.length) {
      const pct = Math.round((qState.score / qState.questions.length) * 100);
      els.quizContainer.innerHTML = `
        <div class="quiz-card" style="text-align:center;">
          <h3 class="spec-name">Spot Quiz Complete!</h3>
          <p style="font-size:2rem;font-weight:800;color:var(--teal-700);margin:10px 0;">${qState.score} / ${qState.questions.length} (${pct}%)</p>
          <div style="display:flex;gap:8px;justify-content:center;margin-top:14px;">
            <button class="btn btn-teal" data-start-quiz="10">New 10-Q Quiz</button>
            <button class="btn btn-ghost" id="quizResetBtn">Change Mode</button>
          </div>
        </div>`;
      return;
    }

    const q = qState.questions[qState.idx];
    const taxStr = Object.entries(q.target.taxonomy || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join(" · ");

    els.quizContainer.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-meta">
          <span>Question ${qState.idx + 1} / ${qState.questions.length}</span>
          <span>Score: ${qState.score}</span>
        </div>
        <div class="fc-front-img-wrap" style="height:210px;">
          <img src="images/${esc(q.img.file)}" alt="Spotter specimen" />
          <button class="zoom-badge" data-zoom-file="${esc(q.img.file)}" data-zoom-cap="${esc(q.target.name)}" style="border:none;cursor:pointer;">Zoom</button>
        </div>
        <p class="quiz-q">${esc(q.prompt)}</p>
        <div class="quiz-opts">
          ${q.options
            .map((opt, i) => {
              let cls = "quiz-opt";
              if (qState.answered !== null) {
                if (opt === q.correct) cls += " correct";
                else if (i === qState.answered) cls += " wrong";
              }
              return `<button class="${cls}" data-qopt="${i}" ${qState.answered !== null ? "disabled" : ""}>${esc(opt)}</button>`;
            })
            .join("")}
        </div>
        ${
          qState.answered !== null
            ? `<div class="quiz-explain">
                <strong>${esc(q.target.name)}</strong> (${esc(q.target.pracCode)})<br/>
                ${esc(taxStr)}<br/>
                <em>Habitat:</em> ${esc(q.target.habitat)}
               </div>
               <button id="quizNextBtn" class="btn btn-teal" style="width:100%;margin-top:10px;">
                 ${qState.idx + 1 < qState.questions.length ? "Next Question" : "See Results"}
               </button>`
            : ""
        }
      </div>`;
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

  function renderActiveTab() {
    els.tabStudy.classList.toggle("active", state.tab === "study");
    els.tabFlashcards.classList.toggle("active", state.tab === "flashcards");
    els.tabQuiz.classList.toggle("active", state.tab === "quiz");
    els.navBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === state.tab));

    if (state.tab === "study") renderStudy();
    else if (state.tab === "flashcards") renderFlashcards();
    else renderQuiz();
  }

  // Event Listeners
  els.searchToggleBtn.addEventListener("click", () => {
    els.searchWrap.classList.toggle("hidden");
    if (!els.searchWrap.classList.contains("hidden")) els.searchInput.focus();
  });

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value;
    els.clearSearchBtn.classList.toggle("hidden", !state.search);
    state.fcIndex = 0;
    state.fcFlipped = false;
    renderActiveTab();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    els.searchInput.value = "";
    state.search = "";
    els.clearSearchBtn.classList.add("hidden");
    renderActiveTab();
  });

  els.pracChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-prac]");
    if (!btn) return;
    state.prac = btn.dataset.prac;
    state.fcIndex = 0;
    state.fcFlipped = false;
    state.quiz = null;
    renderPracChips();
    renderActiveTab();
  });

  els.navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      renderActiveTab();
    });
  });

  document.addEventListener("click", (e) => {
    const accBtn = e.target.closest("[data-acc]");
    if (accBtn) {
      const body = document.getElementById(`acc-${accBtn.dataset.acc}`);
      if (body) {
        const hidden = body.classList.toggle("hidden");
        accBtn.querySelector("span:last-child").textContent = hidden ? "+" : "−";
      }
      return;
    }

    const masterBtn = e.target.closest("[data-master]");
    if (masterBtn) {
      const id = masterBtn.dataset.master;
      if (mastered.has(id)) mastered.delete(id);
      else mastered.add(id);
      saveMastered();
      renderStudy();
      return;
    }

    const zoomSpecBtn = e.target.closest("[data-zoom-spec]");
    if (zoomSpecBtn) {
      e.stopPropagation();
      const s = allSpecimens.find((x) => x.id === zoomSpecBtn.dataset.zoomSpec);
      if (s && s.images) openLightbox(s.images, Number(zoomSpecBtn.dataset.zoomIdx || 0));
      return;
    }

    const zoomFileBtn = e.target.closest("[data-zoom-file]");
    if (zoomFileBtn) {
      e.stopPropagation();
      openLightbox([{ file: zoomFileBtn.dataset.zoomFile, caption: zoomFileBtn.dataset.zoomCap || "" }], 0);
      return;
    }

    if (e.target.closest("#fcFlipArea")) {
      state.fcFlipped = !state.fcFlipped;
      renderFlashcards();
      return;
    }

    const startQuizBtn = e.target.closest("[data-start-quiz]");
    if (startQuizBtn) {
      startQuiz(Number(startQuizBtn.dataset.startQuiz));
      return;
    }

    if (e.target.closest("#quizResetBtn")) {
      state.quiz = null;
      renderQuiz();
      return;
    }

    const qOptBtn = e.target.closest("[data-qopt]");
    if (qOptBtn && state.quiz && state.quiz.answered === null) {
      const idx = Number(qOptBtn.dataset.qopt);
      const q = state.quiz.questions[state.quiz.idx];
      state.quiz.answered = idx;
      if (q.options[idx] === q.correct) state.quiz.score += 1;
      renderQuiz();
      return;
    }

    if (e.target.closest("#quizNextBtn") && state.quiz) {
      state.quiz.idx += 1;
      state.quiz.answered = null;
      renderQuiz();
    }
  });

  els.fcHideName.addEventListener("change", () => {
    state.fcHideName = els.fcHideName.checked;
    renderFlashcards();
  });

  els.fcUnmasteredOnly.addEventListener("change", () => {
    state.fcUnmasteredOnly = els.fcUnmasteredOnly.checked;
    state.fcIndex = 0;
    state.fcFlipped = false;
    renderFlashcards();
  });

  els.fcPrevBtn.addEventListener("click", () => {
    state.fcIndex -= 1;
    state.fcFlipped = false;
    renderFlashcards();
  });

  els.fcNextBtn.addEventListener("click", () => {
    state.fcIndex += 1;
    state.fcFlipped = false;
    renderFlashcards();
  });

  els.fcPracticeBtn.addEventListener("click", () => {
    const pool = getFlashcardPool();
    if (!pool.length) return;
    mastered.delete(pool[state.fcIndex].id);
    saveMastered();
    state.fcIndex += 1;
    state.fcFlipped = false;
    renderFlashcards();
  });

  els.fcGotItBtn.addEventListener("click", () => {
    const pool = getFlashcardPool();
    if (!pool.length) return;
    mastered.add(pool[state.fcIndex].id);
    saveMastered();
    if (!state.fcUnmasteredOnly) state.fcIndex += 1;
    state.fcFlipped = false;
    renderFlashcards();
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

  // Init
  updateMasteryPill();
  renderPracChips();
  renderActiveTab();
})();
