(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  $("#year").textContent = new Date().getFullYear();

  // Mobile menu
  const menuBtn = $("#menuBtn"), nav = $("#mainNav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", () => nav.classList.remove("open"));

  // Class cards -> filter notes
  let activeClass = "all";
  const classGrid = $("#classGrid");
  classGrid.innerHTML = window.DN_CLASSES.map((c) => `
    <button class="card class-card" data-class="${esc(c.id)}">
      <div class="class-num">${esc(c.title)}</div>
      <h3>${esc(c.subject)}</h3>
      <p>${esc(c.desc)}</p>
      <strong>Notes dekho →</strong>
    </button>`).join("");
  classGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-class]");
    if (!btn) return;
    activeClass = btn.dataset.class;
    renderChips(); renderNotes();
    document.getElementById("notes").scrollIntoView({ behavior: "smooth" });
  });

  // Notes search + filter
  const chipsEl = $("#classChips");
  function renderChips() {
    const all = [{ id: "all", title: "Sab Classes" }].concat(window.DN_CLASSES);
    chipsEl.innerHTML = all.map((c) =>
      `<button class="chip ${activeClass === c.id ? "active" : ""}" data-chip="${esc(c.id)}">${esc(c.title)}</button>`
    ).join("");
  }
  chipsEl.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-chip]");
    if (!chip) return;
    activeClass = chip.dataset.chip;
    renderChips(); renderNotes();
  });

  function noteCard(n) {
    const cls = window.DN_CLASSES.find((c) => c.id === n.classId);
    const pdfBtn = n.pdf
      ? `<a class="download" href="${esc(n.pdf)}" download>⬇ PDF Notes</a>`
      : `<span class="coming">PDF jald aa raha hai</span>`;
    const videoBtn = n.video
      ? `<a class="watch" href="${esc(n.video)}" target="_blank" rel="noopener">▶ Video dekho</a>`
      : "";
    return `<article class="card">
      <div class="note-top"><span class="tag">${esc(cls ? cls.title : "")}</span><small>${esc(n.chapter)}</small></div>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.desc)}</p>
      <div class="card-actions">${pdfBtn}${videoBtn}</div>
    </article>`;
  }

  function renderNotes() {
    const q = ($("#noteSearch").value || "").toLowerCase().trim();
    const list = window.DN_NOTES.filter((n) => {
      const inClass = activeClass === "all" || n.classId === activeClass;
      const hay = (n.title + " " + n.chapter + " " + n.desc + " " + (n.tags || []).join(" ")).toLowerCase();
      return inClass && (!q || hay.includes(q));
    });
    $("#notesGrid").innerHTML = list.map(noteCard).join("");
    $("#notesEmpty").hidden = list.length > 0;
  }
  $("#noteSearch").addEventListener("input", renderNotes);
  renderChips(); renderNotes();

  // Videos
  $("#videoGrid").innerHTML = window.DN_VIDEOS.map((v) => `
    <article class="card video-card">
      <a href="${esc(v.url)}" target="_blank" rel="noopener">
        <img src="${esc(v.thumb)}" alt="${esc(v.title)}" loading="lazy">
      </a>
      <div class="card-body">
        <span class="badge">${esc(v.badge)}</span>
        <h3>${esc(v.title)}</h3>
        <p>${esc(v.desc)}</p>
        <a href="${esc(v.url)}" target="_blank" rel="noopener"><strong>▶ YouTube par dekho</strong></a>
      </div>
    </article>`).join("");

  // Resources / affiliate
  $("#resourceGrid").innerHTML = window.DN_RESOURCES.map((r) => {
    const btn = r.url
      ? `<a class="download" href="${esc(r.url)}" target="_blank" rel="noopener sponsored">${esc(r.cta)} →</a>`
      : `<span class="coming">Link jald aayega</span>`;
    return `<article class="card"><h3>${esc(r.title)}</h3><p>${esc(r.desc)}</p>
      <div class="card-actions">${btn}</div></article>`;
  }).join("");

  // Cast
  $("#castGrid").innerHTML = window.DN_CAST.map((c) => `
    <article class="card cast-card">
      <div class="avatar" aria-hidden="true">${esc(c.initial)}</div>
      <h3>${esc(c.name)}</h3>
      <p><strong>${esc(c.role)}</strong><br>${esc(c.desc)}</p>
    </article>`).join("");

  // Quiz
  let qi = 0, score = 0, answered = false;
  const qEl = $("#quizQuestion"), oEl = $("#quizOptions"), fEl = $("#quizFeedback");
  const nextBtn = $("#quizNext"), restartBtn = $("#quizRestart");
  function renderQuiz() {
    answered = false;
    const item = window.DN_QUIZ[qi];
    $("#quizProgress").textContent = `Question ${qi + 1} / ${window.DN_QUIZ.length}`;
    $("#quizScore").textContent = `Score: ${score}`;
    qEl.textContent = item.q;
    fEl.textContent = "";
    nextBtn.hidden = true; restartBtn.hidden = true;
    oEl.innerHTML = item.options.map((o, i) =>
      `<button type="button" data-i="${i}">${esc(o)}</button>`).join("");
  }
  oEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-i]");
    if (!btn || answered) return;
    answered = true;
    const item = window.DN_QUIZ[qi];
    const picked = Number(btn.dataset.i);
    [...oEl.children].forEach((b, i) => {
      if (i === item.answer) b.classList.add("correct");
      else if (i === picked) b.classList.add("wrong");
      b.disabled = true;
    });
    if (picked === item.answer) { score++; fEl.textContent = "✅ Sahi jawab! " + item.why; }
    else { fEl.textContent = "❌ Galat. " + item.why; }
    $("#quizScore").textContent = `Score: ${score}`;
    if (qi < window.DN_QUIZ.length - 1) nextBtn.hidden = false;
    else {
      fEl.textContent += ` Quiz khatm — final score ${score}/${window.DN_QUIZ.length}. ` +
        (score === window.DN_QUIZ.length ? "Perfect, dost! 🏆" : "Notes revise karke phir try karo.");
      restartBtn.hidden = false;
    }
  });
  nextBtn.addEventListener("click", () => { qi++; renderQuiz(); });
  restartBtn.addEventListener("click", () => { qi = 0; score = 0; renderQuiz(); });
  renderQuiz();

  // AdSense: sirf tab load hoga jab config me asli publisher ID hogi.
  const cfg = window.DN_CONFIG || {};
  if (cfg.adsensePublisherId) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
      encodeURIComponent(cfg.adsensePublisherId);
    s.crossOrigin = "anonymous";
    document.head.appendChild(s);
    document.querySelectorAll(".ad-slot").forEach((slot) => {
      slot.innerHTML = `<ins class="adsbygoogle" style="display:block"
        data-ad-client="${esc(cfg.adsensePublisherId)}"
        data-ad-slot="${esc(slot.dataset.adSlot || "")}"
        data-ad-format="auto" data-full-width-responsive="true"></ins>`;
    });
    s.onload = () => {
      document.querySelectorAll(".adsbygoogle").forEach(() => {
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
      });
    };
  }
})();
