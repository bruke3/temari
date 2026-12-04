/* ============ Temari – app ============
   Plain JavaScript, no build step. Data comes from data/*.js (window.TEMARI.subjects). */
(() => {
  "use strict";

  /* ---------- Data setup ---------- */
  const SUBJECTS = (window.TEMARI && TEMARI.subjects) || [];
  SUBJECTS.forEach((s) => {
    s.questions.forEach((q, i) => { q.id = `${s.id}-${i}`; q.sid = s.id; });
    s.topics = [...new Set(s.questions.map((q) => q.t))];
  });
  const ALL_Q = SUBJECTS.flatMap((s) => s.questions);
  const SUBJ = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
  const QBYID = Object.fromEntries(ALL_Q.map((q) => [q.id, q]));

  const TIME_LIMIT = 20; // seconds per question in timed modes
  const DAILY_COUNT = 10;

  /* ---------- Saved progress ---------- */
  const KEY = "temari-g9-v1";
  const defaults = () => ({
    xp: 0, answered: 0, correct: 0, bestStreak: 0, quizzes: 0, perfect: 0,
    mastered: {}, mistakes: {}, subj: {}, badges: {},
    daily: { last: null, streak: 0, best: 0, results: {} },
    theme: null, sound: true,
  });
  let S = load();
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      const d = defaults();
      return { ...d, ...raw, daily: { ...d.daily, ...(raw.daily || {}) } };
    } catch { return defaults(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage blocked: play on */ } }

  /* ---------- Levels & badges ---------- */
  const LEVELS = [0, 100, 250, 500, 900, 1400, 2000, 2800, 3800, 5000, 6500, 8500, 11000];
  const TITLES = ["Curious Beginner", "Eager Learner", "Rising Star", "Bright Mind", "Scholar", "Achiever",
    "Knowledge Seeker", "Top Student", "Genius", "Master", "Legend", "Grand Legend", "Temari Champion"];
  function levelInfo(xp) {
    let l = 0;
    while (l + 1 < LEVELS.length && xp >= LEVELS[l + 1]) l++;
    const cur = LEVELS[l], next = LEVELS[l + 1];
    return { level: l + 1, title: TITLES[l], cur, next, pct: next ? (xp - cur) / (next - cur) : 1 };
  }
  const mastery = (s) => s.questions.filter((q) => S.mastered[q.id]).length / s.questions.length;

  const BADGES = [
    { id: "first", icon: "🎯", name: "First Steps", desc: "Finish your first quiz", test: () => S.quizzes >= 1 },
    { id: "perfect", icon: "💯", name: "Perfectionist", desc: "Score 100% on 5+ questions", test: () => S.perfect >= 1 },
    { id: "streak5", icon: "🔥", name: "On Fire", desc: "5 correct in a row", test: () => S.bestStreak >= 5 },
    { id: "streak10", icon: "☄️", name: "Unstoppable", desc: "10 correct in a row", test: () => S.bestStreak >= 10 },
    { id: "q100", icon: "📝", name: "Hard Worker", desc: "Answer 100 questions", test: () => S.answered >= 100 },
    { id: "explorer", icon: "🧭", name: "Explorer", desc: "Try every subject", test: () => SUBJECTS.every((s) => (S.subj[s.id] || {}).answered > 0) },
    { id: "daily3", icon: "📅", name: "Habit Builder", desc: "Daily Challenge 3 days in a row", test: () => S.daily.best >= 3 },
    { id: "lvl5", icon: "🎓", name: "Scholar", desc: "Reach level 5", test: () => levelInfo(S.xp).level >= 5 },
    { id: "master", icon: "🏆", name: "Subject Master", desc: "Master every question in a subject", test: () => SUBJECTS.some((s) => mastery(s) === 1) },
  ];
  function checkBadges() {
    BADGES.forEach((b) => {
      if (!S.badges[b.id] && b.test()) {
        S.badges[b.id] = Date.now();
        toast(b.icon, `Badge unlocked: ${b.name}`, b.desc);
        sfx("badge");
      }
    });
    save();
  }

  /* ---------- Helpers ---------- */
  const $ = (sel) => document.querySelector(sel);
  const app = $("#app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rng = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function dateKey(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dateKey(d); };
  const seedFrom = (str) => [...str].reduce((h, c) => (Math.imul(31, h) + c.charCodeAt(0)) | 0, 7);

  /* ---------- Sound (generated, no files) ---------- */
  let actx;
  function sfx(kind) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { ok: [660, 880], bad: [220, 160], badge: [523, 659, 784, 1047], tick: [900], done: [523, 659, 784] }[kind] || [440];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
        o.type = kind === "bad" ? "sawtooth" : "sine";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(kind === "tick" ? 0.04 : 0.12, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(actx.destination);
        o.start(t); o.stop(t + 0.2);
      });
    } catch { /* audio not available */ }
  }

  /* ---------- Toasts, modal, confetti ---------- */
  function toast(icon, title, sub = "") {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="ti">${icon}</span><div>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ""}</div>`;
    $("#toasts").appendChild(el);
    setTimeout(() => { el.style.transition = "opacity .4s"; el.style.opacity = "0"; }, 3200);
    setTimeout(() => el.remove(), 3700);
  }
  function confirmModal(title, text, okLabel, onOk) {
    const m = $("#modal");
    m.innerHTML = `<div class="modal-box card" role="dialog" aria-modal="true" aria-labelledby="mt">
      <h3 id="mt">${esc(title)}</h3><p>${esc(text)}</p>
      <div class="row"><button class="btn btn-ghost" data-m="no">Keep going</button><button class="btn btn-primary" data-m="yes">${esc(okLabel)}</button></div></div>`;
    m.hidden = false;
    m.querySelector('[data-m="no"]').focus();
    m.onclick = (e) => {
      const b = e.target.closest("[data-m]");
      if (e.target === m || b) { m.hidden = true; m.onclick = null; if (b && b.dataset.m === "yes") onOk(); }
    };
  }
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = $("#confetti"), ctx = c.getContext("2d");
    c.width = innerWidth; c.height = innerHeight;
    const colors = ["#078930", "#fcdd09", "#da121a", "#5b5bf0", "#8b5cf6", "#0ea5e9"];
    const parts = Array.from({ length: 160 }, () => ({
      x: c.width / 2 + (Math.random() - 0.5) * 200, y: c.height * 0.35,
      vx: (Math.random() - 0.5) * 16, vy: Math.random() * -14 - 4,
      s: Math.random() * 7 + 4, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      col: colors[(Math.random() * colors.length) | 0],
    }));
    const start = performance.now(), id = ++confettiRun;
    (function step(now) {
      if (id !== confettiRun) return;                       // a newer burst or a screen change took over
      ctx.clearRect(0, 0, c.width, c.height);
      if (now - start > 3000) return;                       // time-based, so it never freezes on screen
      parts.forEach((p) => {
        p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col;
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      });
      requestAnimationFrame(step);
    })(start);
  }
  let confettiRun = 0;
  function clearConfetti() {
    confettiRun++;
    const c = $("#confetti");
    c.getContext("2d").clearRect(0, 0, c.width, c.height);
  }

  /* ---------- Header ---------- */
  function renderHeader() {
    const L = levelInfo(S.xp);
    $("#xpChip").innerHTML = `<span class="lvl">${L.level}</span><span>${S.xp} XP</span><span class="mini-bar"><i style="width:${Math.round(L.pct * 100)}%"></i></span>`;
    $("#themeBtn").textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙";
    $("#soundBtn").textContent = S.sound ? "🔊" : "🔇";
  }

  /* ---------- UI state ---------- */
  const ui = { view: "home", sid: null, topic: "all", mode: "practice", count: 10, reviewFilter: "all" };
  let quiz = null;   // the running quiz
  let flash = null;  // the running flashcard deck
  let timerId = null;

  function show(html) {
    stopTimer();
    if (ui.view !== "results") clearConfetti();
    app.innerHTML = `<div class="view">${html}</div>`;
    renderHeader();
    window.scrollTo({ top: 0 });
  }

  /* ---------- Home ---------- */
  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? "Selam! Good morning" : h < 18 ? "Selam! Good afternoon" : "Selam! Good evening";
  }
  function renderHome() {
    ui.view = "home";
    const L = levelInfo(S.xp);
    const today = dateKey();
    const doneToday = S.daily.results[today];
    const mistakes = Object.keys(S.mistakes).filter((id) => QBYID[id]).length;
    const totalMastered = Object.keys(S.mastered).filter((id) => QBYID[id]).length;

    show(`
      <section class="hero">
        <div class="hero-main card">
          <div class="hero-eyebrow">Grade 9 · New Curriculum</div>
          <h1>${greeting()} 👋<br/>Let's make learning <span class="grad">fun</span>.</h1>
          <p>Pick a subject, answer questions and read a short explanation after each one. Earn XP, keep your streak alive and unlock badges.</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" data-action="daily">🗓️ ${doneToday ? "Replay" : "Start"} Daily Challenge</button>
            <button class="btn btn-ghost btn-lg" data-action="mixed">🎲 Quick mixed quiz</button>
          </div>
        </div>
        <div class="level-card card">
          <div class="level-top">
            <div class="ring" style="--p:${Math.round(L.pct * 100)}"><div><b>${L.level}</b><small>Level</small></div></div>
            <div>
              <div class="level-title">${esc(L.title)}</div>
              <div class="level-sub">${L.next ? `${L.next - S.xp} XP to level ${L.level + 1}` : "Max level reached! 🏅"}</div>
            </div>
          </div>
          <div class="stats">
            <div class="stat"><b>${pct(S.correct, S.answered)}%</b><span>Accuracy</span></div>
            <div class="stat"><b>${totalMastered}<small style="font-size:13px;color:var(--muted)">/${ALL_Q.length}</small></b><span>Questions mastered</span></div>
            <div class="stat"><b>🔥 ${S.bestStreak}</b><span>Best answer streak</span></div>
            <div class="stat"><b>📅 ${S.daily.last === today || S.daily.last === yesterdayKey() ? S.daily.streak : 0}</b><span>Day streak</span></div>
          </div>
        </div>
      </section>

      <section class="quick">
        <button class="quick-card card daily" data-action="daily">
          <span class="qi">🗓️</span><h3>Daily Challenge</h3>
          <p>10 timed questions from every subject. Everyone gets the same set today.</p>
          <span class="tag">${doneToday ? `✓ Done today · ${doneToday.score}/${doneToday.total}` : "+ bonus XP · not done yet"}</span>
        </button>
        <button class="quick-card card" data-action="mixed">
          <span class="qi">🎲</span><h3>Mixed Practice</h3>
          <p>10 random questions from all subjects, with explanations.</p>
          <span class="tag">${ALL_Q.length} questions in the bank</span>
        </button>
        <button class="quick-card card" data-action="mistakes" ${mistakes ? "" : "disabled"} style="${mistakes ? "" : "opacity:.6;cursor:default"}">
          <span class="qi">🔁</span><h3>Fix My Mistakes</h3>
          <p>Practise the questions you got wrong until you get them right.</p>
          <span class="tag">${mistakes ? `${mistakes} to review` : "Nothing to fix yet 🎉"}</span>
        </button>
      </section>

      <div class="section-title"><h2>Subjects</h2><span>${SUBJECTS.length} subjects · tap one to start</span></div>
      <section class="subjects">
        ${SUBJECTS.map((s) => {
          const m = mastery(s), st = S.subj[s.id] || {};
          return `<button class="subject-card card" style="--c:${s.color}" data-action="subject" data-id="${s.id}">
            <div class="subject-icon">${s.icon}</div>
            <h3>${esc(s.name)}</h3>
            <p>${esc(s.blurb)}</p>
            <div class="meta"><span>${s.topics.length} topics · ${s.questions.length} Qs</span><span>${st.answered ? pct(st.correct, st.answered) + "% acc" : "New"}</span></div>
            <div class="bar"><i style="width:${Math.round(m * 100)}%"></i></div>
          </button>`;
        }).join("")}
      </section>

      <div class="section-title"><h2>Badges</h2><span>${Object.keys(S.badges).length} / ${BADGES.length} unlocked</span></div>
      <section class="badges">
        ${BADGES.map((b) => `<div class="badge card ${S.badges[b.id] ? "" : "locked"}"><span class="bi">${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join("")}
      </section>
    `);
  }

  /* ---------- Subject page ---------- */
  function renderSubject(sid) {
    const s = SUBJ[sid];
    if (!s) return renderHome();
    if (ui.sid !== sid) { ui.sid = sid; ui.topic = "all"; }
    ui.view = "subject";
    const st = S.subj[sid] || {};
    const pool = ui.topic === "all" ? s.questions : s.questions.filter((q) => q.t === ui.topic);
    const mastered = s.questions.filter((q) => S.mastered[q.id]).length;

    const topicChip = (t) => {
      const qs = s.questions.filter((q) => q.t === t);
      const m = qs.filter((q) => S.mastered[q.id]).length;
      const dot = m === qs.length ? "full" : m > 0 ? "half" : "";
      return `<button class="chip ${ui.topic === t ? "on" : ""}" data-action="topic" data-topic="${esc(t)}"><span class="dot ${dot}"></span>${esc(t)} <small>${qs.length}</small></button>`;
    };
    const mode = (id, icon, title, desc) =>
      `<button class="mode card ${ui.mode === id ? "on" : ""}" data-action="mode" data-mode="${id}"><span class="mi">${icon}</span><h3>${title}</h3><p>${desc}</p></button>`;
    const counts = [5, 10, 15, 0];

    show(`
      <div style="--c:${s.color}">
        <button class="back" data-action="home">← All subjects</button>
        <section class="subject-hero card" style="--c:${s.color}">
          <div class="subject-icon">${s.icon}</div>
          <div><h1>${esc(s.name)}</h1><p>${esc(s.blurb)}</p></div>
          <div class="sh-stats">
            <div class="stat"><b>${mastered}/${s.questions.length}</b><span>Mastered</span></div>
            <div class="stat"><b>${st.answered ? pct(st.correct, st.answered) + "%" : "–"}</b><span>Accuracy</span></div>
            <div class="stat"><b>${st.best != null ? st.best + "%" : "–"}</b><span>Best score</span></div>
          </div>
        </section>

        <div class="step-label"><span class="n">1</span>Choose a topic</div>
        <div class="chips">
          <button class="chip ${ui.topic === "all" ? "on" : ""}" data-action="topic" data-topic="all">✨ All topics <small>${s.questions.length}</small></button>
          ${s.topics.map(topicChip).join("")}
        </div>

        <div class="step-label"><span class="n">2</span>Choose how to learn</div>
        <div class="modes">
          ${mode("practice", "🧠", "Practice", "No timer. Read an explanation after every answer.")}
          ${mode("challenge", "⏱️", "Challenge", `${TIME_LIMIT}s per question. Answer fast for bonus XP!`)}
          ${mode("flash", "🃏", "Flashcards", "Flip cards to study the answers and why they're right.")}
        </div>

        ${ui.mode !== "flash" ? `
        <div class="step-label"><span class="n">3</span>How many questions?</div>
        <div class="chips">
          ${counts.map((c) => `<button class="chip ${ui.count === c ? "on" : ""}" data-action="count" data-count="${c}" ${c && c > pool.length ? "disabled style='opacity:.4'" : ""}>${c || `All (${pool.length})`}</button>`).join("")}
        </div>` : ""}

        <div class="start-row">
          <button class="btn btn-primary btn-lg" data-action="start">${ui.mode === "flash" ? "🃏 Open flashcards" : "🚀 Start quiz"}</button>
          <span class="hint">${pool.length} question${pool.length === 1 ? "" : "s"} in ${ui.topic === "all" ? "all topics" : `“${esc(ui.topic)}”`}</span>
        </div>
      </div>
    `);
  }

  /* ---------- Quiz engine ---------- */
  function prepare(q, rng) {
    return { src: q, opts: shuffle(q.o.map((text, k) => ({ text, correct: k === 0 })), rng) };
  }
  function startQuiz({ title, pool, count, timed, kind = "normal", rng = Math.random, color }) {
    const n = count && count < pool.length ? count : pool.length;
    quiz = {
      title, kind, timed, color,
      questions: shuffle(pool, rng).slice(0, n).map((q) => prepare(q, rng)),
      i: 0, correct: 0, streak: 0, bestStreak: 0, xp: 0, fiftyUsed: false, locked: false, answers: [],
      settings: { title, pool, count, timed, kind, color },
    };
    ui.view = "quiz";
    renderQuestion();
  }
  function startFromSubject() {
    const s = SUBJ[ui.sid];
    const pool = ui.topic === "all" ? s.questions : s.questions.filter((q) => q.t === ui.topic);
    if (ui.mode === "flash") return startFlash(s, pool);
    startQuiz({
      title: ui.topic === "all" ? s.name : ui.topic, pool, count: ui.count,
      timed: ui.mode === "challenge", color: s.color,
    });
  }
  function startDaily() {
    const today = dateKey();
    const rng = mulberry32(seedFrom("temari-g9-" + today));
    // one question from each subject first, then fill up randomly – everyone gets the same set today
    const firstPick = SUBJECTS.map((s) => s.questions[Math.floor(rng() * s.questions.length)]);
    const rest = shuffle(ALL_Q.filter((q) => !firstPick.includes(q)), rng);
    const pool = firstPick.concat(rest).slice(0, DAILY_COUNT);
    startQuiz({ title: "Daily Challenge", pool, count: DAILY_COUNT, timed: true, kind: "daily", rng, color: "#078930" });
  }
  function startMixed() {
    startQuiz({ title: "Mixed Practice", pool: ALL_Q, count: 10, timed: false, color: "#5b5bf0" });
  }
  function startMistakes() {
    const pool = Object.keys(S.mistakes).map((id) => QBYID[id]).filter(Boolean);
    if (!pool.length) return toast("🎉", "No mistakes to fix!", "Keep playing to find new challenges.");
    startQuiz({ title: "Fix My Mistakes", pool, count: 10, timed: false, kind: "mistakes", color: "#da121a" });
  }

  function renderQuestion() {
    const qz = quiz, cur = qz.questions[qz.i], s = SUBJ[cur.src.sid];
    qz.locked = false;
    show(`
      <div class="quiz-wrap" style="--c:${s.color}">
        <div class="quiz-top">
          <button class="icon-btn" data-action="quit" aria-label="Quit quiz">✕</button>
          <div class="progress" aria-hidden="true"><i style="width:${(qz.i / qz.questions.length) * 100}%"></i></div>
          <span class="count">${qz.i + 1} / ${qz.questions.length}</span>
        </div>
        <div class="quiz-top" style="margin-bottom:16px">
          <span class="pill">${esc(qz.title)}</span>
          <span class="pill streak ${qz.streak >= 3 ? "hot" : ""}" id="streakPill">🔥 ${qz.streak}</span>
          <span class="pill">⭐ <span id="xpNow">${qz.xp}</span> XP</span>
          ${qz.timed ? `<span class="pill timer-num" id="timerNum">⏱ ${TIME_LIMIT}</span>` : ""}
        </div>

        <article class="q-card card">
          ${qz.timed ? `<div class="timer" id="timerBar" style="width:100%"></div>` : ""}
          <div class="q-meta">
            <span class="q-tag">${s.icon} ${esc(s.name)}</span>
            <span class="q-tag" style="background:var(--surface-2)">${esc(cur.src.t)}</span>
          </div>
          <h2 class="q-text">${esc(cur.src.q)}</h2>
          <div class="options" role="group" aria-label="Answer options">
            ${cur.opts.map((o, k) => `<button class="opt" data-action="answer" data-k="${k}"><span class="k">${"ABCD"[k]}</span><span>${esc(o.text)}</span></button>`).join("")}
          </div>
          <div id="feedback" aria-live="polite"></div>
          <div class="quiz-actions" id="qActions">
            <button class="btn btn-ghost" data-action="fifty" ${qz.fiftyUsed ? "disabled" : ""}>🎯 50 : 50</button>
            <span class="kbd-hint"><kbd>1</kbd>–<kbd>4</kbd> answer · <kbd>5</kbd> 50:50 · <kbd>Enter</kbd> next</span>
          </div>
        </article>
      </div>
    `);
    if (qz.timed) startTimer();
  }

  function startTimer() {
    const end = Date.now() + TIME_LIMIT * 1000;
    let lastWhole = TIME_LIMIT;
    quiz.timeLeft = TIME_LIMIT;
    timerId = setInterval(() => {
      const left = Math.max(0, (end - Date.now()) / 1000);
      quiz.timeLeft = left;
      const bar = $("#timerBar"), num = $("#timerNum");
      if (bar) bar.style.width = `${(left / TIME_LIMIT) * 100}%`;
      const whole = Math.ceil(left);
      if (num && whole !== lastWhole) {
        num.textContent = `⏱ ${whole}`;
        num.classList.toggle("low", whole <= 5);
        if (whole <= 5 && whole > 0) sfx("tick");
        lastWhole = whole;
      }
      if (left <= 0) answer(null);
    }, 100);
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  function useFifty() {
    if (!quiz || quiz.locked || quiz.fiftyUsed) return;
    quiz.fiftyUsed = true;
    const cur = quiz.questions[quiz.i];
    const wrong = shuffle(cur.opts.map((o, k) => (o.correct ? -1 : k)).filter((k) => k >= 0)).slice(0, 2);
    wrong.forEach((k) => {
      const b = app.querySelector(`.opt[data-k="${k}"]`);
      b.classList.add("gone"); b.disabled = true;
    });
    app.querySelector('[data-action="fifty"]').disabled = true;
  }

  function answer(k) {
    if (!quiz || quiz.locked) return;
    quiz.locked = true;
    stopTimer();
    const qz = quiz, cur = qz.questions[qz.i], q = cur.src;
    const chosen = k == null ? null : cur.opts[k];
    const ok = !!(chosen && chosen.correct);
    const before = levelInfo(S.xp).level;

    let gained = 0;
    if (ok) {
      qz.correct++; qz.streak++;
      gained = 10;
      if (qz.timed) gained += Math.ceil(qz.timeLeft / 2);   // speed bonus
      if (qz.streak >= 3) gained += 5;                      // streak bonus
      if (qz.kind === "daily") gained += 5;                 // daily bonus
    } else {
      qz.streak = 0;
    }
    qz.bestStreak = Math.max(qz.bestStreak, qz.streak);
    qz.xp += gained;
    qz.answers.push({ id: q.id, chosen: chosen ? chosen.text : null, ok });

    // Save progress
    const st = (S.subj[q.sid] = S.subj[q.sid] || { answered: 0, correct: 0, best: null });
    st.answered++; S.answered++;
    if (ok) { st.correct++; S.correct++; S.mastered[q.id] = 1; delete S.mistakes[q.id]; }
    else { S.mistakes[q.id] = 1; }
    S.xp += gained;
    S.bestStreak = Math.max(S.bestStreak, qz.streak);
    save();

    // Update the screen in place
    app.querySelectorAll(".opt").forEach((b, idx) => {
      b.disabled = true;
      if (cur.opts[idx].correct) b.classList.add("correct");
      else if (idx === k) b.classList.add("wrong");
      else b.classList.add("dim");
    });
    const right = cur.opts.find((o) => o.correct).text;
    const praise = ["Correct! 🎉", "Nice one! ✨", "Spot on! 🎯", "Brilliant! 🌟", "You got it! 💪"];
    $("#feedback").innerHTML = `
      <div class="feedback ${ok ? "ok" : "bad"}">
        <h4><span>${ok ? praise[(Math.random() * praise.length) | 0] : k == null ? "⏰ Time's up!" : "Not quite 😅"}</span>${gained ? `<span>+${gained} XP</span>` : ""}</h4>
        ${ok ? "" : `<p style="margin-bottom:6px">The correct answer is <b>${esc(right)}</b>.</p>`}
        <p>💡 ${esc(q.e)}</p>
      </div>`;
    const last = qz.i === qz.questions.length - 1;
    $("#qActions").innerHTML = `<span class="kbd-hint">Press <kbd>Enter</kbd> to continue</span>
      <button class="btn btn-primary" data-action="next" id="nextBtn">${last ? "See results 🏁" : "Next question →"}</button>`;
    $("#nextBtn").focus({ preventScroll: true });

    const sp = $("#streakPill");
    sp.textContent = `🔥 ${qz.streak}`;
    sp.classList.toggle("hot", qz.streak >= 3);
    $("#xpNow").textContent = qz.xp;
    renderHeader();
    sfx(ok ? "ok" : "bad");
    if (ok && qz.streak > 0 && qz.streak % 5 === 0) toast("🔥", `${qz.streak} in a row!`, "You're on fire, keep going!");
    const after = levelInfo(S.xp);
    if (after.level > before) { toast("⬆️", `Level up! You're now level ${after.level}`, after.title); sfx("badge"); }
  }

  function next() {
    if (!quiz || !quiz.locked) return;
    if (quiz.i < quiz.questions.length - 1) { quiz.i++; renderQuestion(); }
    else finishQuiz();
  }

  function finishQuiz() {
    const qz = quiz, total = qz.questions.length, p = pct(qz.correct, total);
    S.quizzes++;
    if (p === 100 && total >= 5) S.perfect++;

    // best score per subject (only for single-subject quizzes)
    const sids = new Set(qz.questions.map((x) => x.src.sid));
    if (sids.size === 1 && qz.kind === "normal") {
      const st = S.subj[[...sids][0]];
      st.best = Math.max(st.best ?? 0, p);
    }
    if (qz.kind === "daily") {
      const today = dateKey();
      if (!S.daily.results[today]) {
        S.daily.streak = S.daily.last === yesterdayKey() ? S.daily.streak + 1 : 1;
        S.daily.best = Math.max(S.daily.best, S.daily.streak);
        S.daily.last = today;
        S.daily.results[today] = { score: qz.correct, total, grid: qz.answers.map((a) => (a.ok ? 1 : 0)).join("") };
      }
    }
    save();
    ui.view = "results";
    ui.reviewFilter = qz.correct < total ? "wrong" : "all";
    renderResults();
    sfx("done");
    if (p >= 80) confetti();
    setTimeout(checkBadges, 600);
  }

  function renderResults() {
    const qz = quiz, total = qz.questions.length, p = pct(qz.correct, total);
    const stars = p >= 90 ? 3 : p >= 70 ? 2 : p >= 40 ? 1 : 0;
    const [emoji, headline, sub] =
      p === 100 ? ["🏆", "Perfect score!", "Amazing, you know this material inside out."]
      : p >= 80 ? ["🎉", "Excellent work!", "Just a few things to polish."]
      : p >= 60 ? ["👏", "Good job!", "You're getting there. Review the explanations below."]
      : p >= 40 ? ["💪", "Keep practising!", "Every mistake is a lesson. Check the explanations below."]
      : ["📖", "Let's study this together", "Try Flashcards mode first, then come back for another go."];
    const list = qz.answers.filter((a) => ui.reviewFilter === "all" || !a.ok);
    const wrongCount = total - qz.correct;
    const daily = qz.kind === "daily" ? S.daily.results[dateKey()] : null;

    show(`
      <div class="results">
        <section class="result-hero card">
          <div class="result-emoji">${emoji}</div>
          <h1>${headline}</h1>
          <p>${esc(qz.title)} · ${sub}</p>
          <div class="stars">${[0, 1, 2].map((i) => `<span class="${i < stars ? "" : "off"}">⭐</span>`).join("")}</div>
          <div class="result-stats">
            <div class="stat"><b>${qz.correct}/${total}</b><span>Correct</span></div>
            <div class="stat"><b>${p}%</b><span>Score</span></div>
            <div class="stat"><b>+${qz.xp}</b><span>XP earned</span></div>
            <div class="stat"><b>🔥 ${qz.bestStreak}</b><span>Best streak</span></div>
          </div>
          ${daily ? `<p style="margin-bottom:16px">Today's grid: <span style="letter-spacing:2px">${[...daily.grid].map((c) => (c === "1" ? "🟩" : "🟥")).join("")}</span> · Day streak 📅 ${S.daily.streak}</p>` : ""}
          <div class="result-actions">
            <button class="btn btn-primary" data-action="retry">🔄 Play again</button>
            ${wrongCount ? `<button class="btn btn-ghost" data-action="retry-wrong">🔁 Retry the ${wrongCount} I missed</button>` : ""}
            <button class="btn btn-ghost" data-action="home">🏠 Home</button>
          </div>
        </section>

        <div class="toggle-row">
          <button class="chip ${ui.reviewFilter === "wrong" ? "on" : ""}" data-action="filter" data-f="wrong">❌ Missed (${wrongCount})</button>
          <button class="chip ${ui.reviewFilter === "all" ? "on" : ""}" data-action="filter" data-f="all">📋 All answers (${total})</button>
        </div>
        <section class="review">
          ${list.length ? list.map((a) => {
            const q = QBYID[a.id];
            return `<div class="review-item card ${a.ok ? "" : "bad"}">
              <div class="rq">${a.ok ? "✅" : "❌"} ${esc(q.q)}</div>
              <div class="ra">${a.ok ? "" : `<span class="you">Your answer: ${a.chosen ? esc(a.chosen) : "no answer (time ran out)"}</span> · `}<span class="right">Answer: ${esc(q.o[0])}</span></div>
              <div class="re">💡 ${esc(q.e)}</div>
            </div>`;
          }).join("") : `<div class="empty card">No missed questions. Flawless! 🌟</div>`}
        </section>
      </div>
    `);
  }

  /* ---------- Flashcards ---------- */
  function startFlash(s, pool) {
    flash = { s, cards: shuffle(pool), i: 0, flipped: false };
    ui.view = "flash";
    renderFlash();
  }
  function renderFlash() {
    const f = flash, q = f.cards[f.i], s = f.s;
    show(`
      <div class="flash-wrap" style="--c:${s.color}">
        <div class="quiz-top">
          <button class="icon-btn" data-action="subject" data-id="${s.id}" aria-label="Back">←</button>
          <div class="progress"><i style="width:${((f.i + 1) / f.cards.length) * 100}%"></i></div>
          <span class="count">${f.i + 1} / ${f.cards.length}</span>
        </div>
        <div class="flash ${f.flipped ? "flipped" : ""}" data-action="flip" id="flashCard" role="button" tabindex="0" aria-label="Flip card">
          <div class="flash-inner">
            <div class="flash-face card">
              <span class="q-tag">${s.icon} ${esc(q.t)}</span>
              <div class="fq">${esc(q.q)}</div>
              <span class="flip-hint">Tap the card or press <kbd>Space</kbd> to see the answer</span>
            </div>
            <div class="flash-face back card">
              <span class="q-tag">Answer</span>
              <div class="fa">${esc(q.o[0])}</div>
              <div class="fe">💡 ${esc(q.e)}</div>
            </div>
          </div>
        </div>
        <div class="flash-nav">
          <button class="btn btn-ghost" data-action="fprev" ${f.i === 0 ? "disabled" : ""}>← Prev</button>
          <button class="btn btn-ghost" data-action="flip">🔄 Flip</button>
          ${f.i < f.cards.length - 1
            ? `<button class="btn btn-primary" data-action="fnext">Next →</button>`
            : `<button class="btn btn-primary" data-action="fquiz">✅ Test myself</button>`}
        </div>
        <p class="kbd-hint" style="margin-top:14px"><kbd>←</kbd> <kbd>→</kbd> move · <kbd>Space</kbd> flip</p>
      </div>
    `);
  }
  function flip() { flash.flipped = !flash.flipped; $("#flashCard").classList.toggle("flipped", flash.flipped); }
  function flashMove(d) {
    const n = flash.i + d;
    if (n < 0 || n >= flash.cards.length) return;
    flash.i = n; flash.flipped = false; renderFlash();
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    const a = el.dataset.action;
    switch (a) {
      case "home": return goHome();
      case "subject": ui.mode = ui.mode || "practice"; return renderSubject(el.dataset.id);
      case "topic": ui.topic = el.dataset.topic; return renderSubject(ui.sid);
      case "mode": ui.mode = el.dataset.mode; return renderSubject(ui.sid);
      case "count": ui.count = +el.dataset.count; return renderSubject(ui.sid);
      case "start": return startFromSubject();
      case "daily": return startDaily();
      case "mixed": return startMixed();
      case "mistakes": return startMistakes();
      case "answer": return answer(+el.dataset.k);
      case "fifty": return useFifty();
      case "next": return next();
      case "quit": return confirmModal("Quit this quiz?", "Your XP so far is saved, but this round won't be finished.", "Quit", goHome);
      case "retry": return quiz.kind === "daily" ? startDaily() : startQuiz(quiz.settings);
      case "retry-wrong": {
        const pool = quiz.answers.filter((x) => !x.ok).map((x) => QBYID[x.id]);
        return startQuiz({ ...quiz.settings, title: "Retry: " + quiz.title, pool, count: pool.length, kind: "mistakes", rng: Math.random });
      }
      case "filter": ui.reviewFilter = el.dataset.f; return renderResults();
      case "flip": return flip();
      case "fprev": return flashMove(-1);
      case "fnext": return flashMove(1);
      case "fquiz": return startQuiz({ title: flash.s.name + " · Quick test", pool: flash.cards, count: 10, timed: false, color: flash.s.color });
      case "theme": {
        const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = t; S.theme = t; save(); return renderHeader();
      }
      case "sound": S.sound = !S.sound; save(); return renderHeader();
    }
  });

  function goHome() {
    if (ui.view === "quiz" && quiz && ui.sid && quiz.settings.kind === "normal" && quiz.settings.pool[0].sid === ui.sid) {
      return renderSubject(ui.sid);
    }
    renderHome();
  }

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || !$("#modal").hidden) return;
    const k = e.key.toLowerCase();
    if (ui.view === "quiz" && quiz) {
      if (!quiz.locked) {
        const idx = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
        if (idx >= 0) {
          const b = app.querySelector(`.opt[data-k="${idx}"]`);
          if (b && !b.disabled) { e.preventDefault(); answer(idx); }
        } else if (k === "5") useFifty();
      } else if (k === "enter" || k === " ") { e.preventDefault(); next(); }
      if (k === "escape") app.querySelector('[data-action="quit"]').click();
    } else if (ui.view === "flash" && flash) {
      if (k === " " || k === "enter") { e.preventDefault(); flip(); }
      else if (k === "arrowright") flashMove(1);
      else if (k === "arrowleft") flashMove(-1);
    }
  });

  /* ---------- Go! ---------- */
  renderHome();
})();
