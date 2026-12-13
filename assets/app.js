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
    location.hash = "#/class/" + btn.dataset.class;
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
    const soon = n.status === "coming-soon" && !n.pdf;
    const pdfBtn = `<a class="download" href="#/note/${esc(n.id)}">📖 Notes kholo</a>`;
    const videoBtn = soon
      ? `<span class="badge badge-soon">Coming Soon</span>`
      : `<span class="badge badge-live">Live</span>`;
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
      <a href="#/video/${window.DN_VIDEOS.indexOf(v)}">
        <img src="${esc(v.thumb)}" alt="${esc(v.title)}" loading="lazy">
      </a>
      <div class="card-body">
        <span class="badge">${esc(v.badge)}</span>
        <h3>${esc(v.title)}</h3>
        <p>${esc(v.desc)}</p>
        <a href="#/video/${window.DN_VIDEOS.indexOf(v)}"><strong>▶ Website me dekho</strong></a>
      </div>
    </article>`).join("");

  // Resources / affiliate
  $("#resourceGrid").innerHTML = window.DN_RESOURCES.map((r) => {
    const btn = `<a class="download" href="#/resource/${window.DN_RESOURCES.indexOf(r)}">Detail dekho →</a>`;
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


  // ---- In-website pages (hash routing): har link website ke andar khulta hai ----
  const mainEl = document.getElementById("main");
  const pageEl = document.getElementById("pageView");
  const ytId = (url) => {
    const m = String(url || "").match(/(?:shorts\/|v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : "";
  };
  const noteStatus = (n) => (n.pdf || n.video)
    ? '<span class="badge badge-live">Live</span>'
    : '<span class="badge badge-soon">Coming Soon — material jald aayega</span>';

  function showPage(html) {
    mainEl.hidden = true;
    pageEl.hidden = false;
    pageEl.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function showHome() {
    pageEl.hidden = true;
    pageEl.innerHTML = "";
    mainEl.hidden = false;
  }

  function classPage(id) {
    const cls = window.DN_CLASSES.find((c) => c.id === id);
    if (!cls) return showHome();
    const notes = window.DN_NOTES.filter((n) => n.classId === id);
    showPage(`
      <div class="reader-head">
        <a class="back-link" href="#home">← Home</a>
        <p class="eyebrow">${esc(cls.subject)}</p>
        <h1>${esc(cls.title)} — Notes Library</h1>
        <p>${esc(cls.desc)} Har chapter ka apna page hai — notes, video aur PDF sab website ke andar khulega.</p>
      </div>
      <div class="roadmap">
        ${notes.map((n) => `<a href="#/note/${esc(n.id)}">
          <span>${esc(n.title)}<br><small>${esc(n.chapter)}</small></span>${noteStatus(n)}</a>`).join("")}
      </div>`);
  }

  function notePage(id) {
    const n = window.DN_NOTES.find((x) => x.id === id);
    if (!n) return showHome();
    const cls = window.DN_CLASSES.find((c) => c.id === n.classId);
    const content = (window.DN_CONTENT && window.DN_CONTENT[n.id]) || window.DN_DEFAULT_CONTENT;
    const vid = ytId(n.video);
    const related = window.DN_NOTES.filter((x) => x.classId === n.classId && x.id !== n.id).slice(0, 4);
    const shareUrl = encodeURIComponent(location.href);
    const shareText = encodeURIComponent(n.title + " — Devanshu Notes");
    showPage(`
      <div class="reader-head">
        <a class="back-link" href="#/class/${esc(n.classId)}">← ${esc(cls ? cls.title : "")} ke saare notes</a>
        <p class="eyebrow">${esc(cls ? cls.title + " • " + cls.subject : "")} • ${esc(n.chapter)}</p>
        <h1>${esc(n.title)}</h1>
        <p>${esc(n.desc)}</p>
        ${noteStatus(n)}
        <div class="share-row">
          <a class="btn primary" href="https://wa.me/?text=${shareText}%20${shareUrl}" target="_blank" rel="noopener">WhatsApp par share karo</a>
          ${n.pdf ? `<a class="btn" href="${esc(n.pdf)}" download>⬇ PDF download</a>` : ""}
        </div>
      </div>
      <div class="reader-grid">
        <div>
          ${vid ? `<div class="side-card"><h2>▶ Video yahin dekho</h2>
            <iframe class="video-frame" src="https://www.youtube-nocookie.com/embed/${esc(vid)}"
              title="${esc(n.title)}" loading="lazy" allowfullscreen
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture"></iframe></div>` : ""}
          <article class="paper">
            <h2>✍️ Notes — easy Hindi me</h2>
            <p>${esc(content.summary)}</p>
            <h3>Key points</h3>
            <ul>${content.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
            <h3>Practice</h3>
            <p>${esc(content.practice)}</p>
            ${(content.sections || []).map((sec) =>
              `<h3>${esc(sec.h)}</h3><p>${esc(sec.b)}</p>`).join("")}
          </article>
          ${n.pdf ? `<div class="side-card" style="margin-top:20px"><h2>📄 PDF notes yahin padho</h2>
            <iframe class="pdf-frame" src="${esc(n.pdf)}" title="${esc(n.title)} PDF" loading="lazy"></iframe>
            <p><a href="${esc(n.pdf)}" download><strong>⬇ PDF download bhi kar sakte ho</strong></a></p></div>`
          : `<div class="side-card" style="margin-top:20px"><h2>📄 PDF notes</h2>
            <p><strong>Coming Soon.</strong> Is topic ka handwritten PDF taiyaar ho raha hai.
            Aate hi yahi page par khulne lagega — link wahi rahega, sirf material jud jayega.</p></div>`}
        </div>
        <aside>
          <div class="side-card"><h3>Is class ke aur notes</h3>
            <div class="roadmap">${related.map((r) =>
              `<a href="#/note/${esc(r.id)}"><span>${esc(r.title)}</span></a>`).join("")}</div>
          </div>
          <div class="ad-slot" data-ad-slot="note-side"><small>Advertisement</small>
            <span>AdSense approval ke baad yahan ad dikhega</span></div>
          <div class="side-card"><h3>Roz naya note chahiye?</h3>
            <p>Channel subscribe karo, har Short ke notes yahin milenge.</p>
            <a class="btn primary" href="https://www.youtube.com/@DevanshuNotes?sub_confirmation=1" target="_blank" rel="noopener">🔔 Subscribe karo</a>
          </div>
        </aside>
      </div>`);
  }

  function videoPage(i) {
    const v = window.DN_VIDEOS[Number(i)];
    if (!v) return showHome();
    const vid = ytId(v.url);
    showPage(`
      <div class="reader-head">
        <a class="back-link" href="#videos">← Saare videos</a>
        <p class="eyebrow">${esc(v.badge)}</p>
        <h1>${esc(v.title)}</h1>
        <p>${esc(v.desc)}</p>
      </div>
      <div class="reader-grid"><div>
        ${vid ? `<iframe class="video-frame" src="https://www.youtube-nocookie.com/embed/${esc(vid)}"
          title="${esc(v.title)}" allowfullscreen
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"></iframe>`
        : `<p><a class="btn primary" href="${esc(v.url)}" target="_blank" rel="noopener">▶ YouTube par kholo</a></p>`}
        <article class="paper" style="margin-top:20px"><h2>Video ke notes</h2>
          <p>Is video ke PDF notes notes library me milenge. Neeche se apni class ke notes kholo.</p>
          <p><a href="#notes"><strong>📚 Notes library dekho →</strong></a></p></article>
      </div>
      <aside><div class="side-card"><h3>Channel</h3>
        <p>Devanshu Notes — roz ek naya note Short.</p>
        <a class="btn primary" href="https://www.youtube.com/@DevanshuNotes?sub_confirmation=1" target="_blank" rel="noopener">🔔 Subscribe karo</a>
      </div></aside></div>`);
  }

  function resourcePage(i) {
    const r = window.DN_RESOURCES[Number(i)];
    if (!r) return showHome();
    showPage(`
      <div class="reader-head">
        <a class="back-link" href="#resources">← Saare resources</a>
        <p class="eyebrow">Student Resource</p>
        <h1>${esc(r.title)}</h1>
        <p>${esc(r.desc)}</p>
      </div>
      <article class="paper">
        <h2>Ye kyun recommend kiya?</h2>
        <p>${esc((window.DN_RESOURCE_CONTENT[Number(i)] || {}).why || r.desc)}</p>
        <h3>Kiske liye hai?</h3>
        <p>${esc((window.DN_RESOURCE_CONTENT[Number(i)] || {}).who || "Sab students")}</p>
        <h3>Dhyaan dein</h3>
        <p>${esc((window.DN_RESOURCE_CONTENT[Number(i)] || {}).caution || "")}</p>
        ${r.url ? `<p><a class="btn primary" href="${esc(r.url)}" target="_blank" rel="noopener sponsored">${esc(r.cta)} →</a></p>`
                : `<p><strong>Coming Soon</strong> — link jald aayega.</p>`}
        <p class="disclosure"><strong>Disclosure:</strong> Kuch links affiliate/referral ho sakte hain.
        Unse kharidne par channel ko chhota commission mil sakta hai, aapko extra paisa nahi dena padega.</p>
      </article>`);
  }

  function route() {
    const h = location.hash || "#home";
    const m = h.match(/^#\/(note|class|video|resource)\/(.+)$/);
    if (!m) return showHome();
    if (m[1] === "note") notePage(decodeURIComponent(m[2]));
    else if (m[1] === "class") classPage(decodeURIComponent(m[2]));
    else if (m[1] === "video") videoPage(m[2]);
    else resourcePage(m[2]);
  }
  window.addEventListener("hashchange", route);
  route();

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
