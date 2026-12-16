"use strict";
/* ============================================================
   Game logic: state, input (pointer + keyboard), timer,
   scoring, hints, pause, sound and overlays.
   Depends on data.js (LEVELS/DIFFICULTY/SCORING) and
   scenes.js (SCENES) being loaded first — classic scripts,
   so everything works from file:// with zero network.
   ============================================================ */

const $ = (id) => document.getElementById(id);
const els = {
  levelButtons: $("levelButtons"), difficultySeg: $("difficultySeg"),
  stageA: $("stageA"), stageB: $("stageB"),
  statFound: $("statFound"), statRemaining: $("statRemaining"),
  statTime: $("statTime"), statTimeBox: $("statTimeBox"), statTimeLabel: $("statTimeLabel"),
  statScore: $("statScore"), statMistakes: $("statMistakes"), statHints: $("statHints"),
  progressFill: $("progressFill"), status: $("status"),
  hintBtn: $("hintBtn"), restartBtn: $("restartBtn"), pauseBtn: $("pauseBtn"), soundBtn: $("soundBtn"),
  overlay: $("overlay"), pauseOverlay: $("pauseOverlay"),
  dialogIcon: $("dialogIcon"), dialogTitle: $("dialogTitle"), dialogText: $("dialogText"),
  dlgTime: $("dlgTime"), dlgMistakes: $("dlgMistakes"), dlgScore: $("dlgScore"),
  dlgReplay: $("dlgReplay"), dlgNext: $("dlgNext"), resumeBtn: $("resumeBtn")
};
const stages = [els.stageA, els.stageB];

const state = {
  levelIndex: 0,
  difficulty: "normal",
  found: new Set(),
  completed: new Set(),
  mistakes: 0,
  hintsLeft: 0,
  score: 0,
  streak: 0,
  elapsed: 0,          // seconds played this attempt
  running: false,      // timer ticking
  paused: false,
  finished: false,
  soundOn: false,
  crosshair: { x: VIEW_W / 2, y: VIEW_H / 2 },
  crosshairStage: null
};

const level = () => LEVELS[state.levelIndex];
const diffCfg = () => DIFFICULTY[state.difficulty];
const remaining = () => level().diffs.length - state.found.size;

function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}
function setStatus(msg) { els.status.textContent = msg; }

/* ---------------- sound (WebAudio, no assets) ---------------- */
let audioCtx = null;
function beep(freq, dur, type) {
  if (!state.soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) { /* sound is optional */ }
}
const sndFound = () => { beep(880, 0.14); setTimeout(() => beep(1318, 0.18), 90); };
const sndMiss  = () => beep(196, 0.2, "triangle");
const sndWin   = () => [659, 880, 1046, 1318].forEach((f, i) => setTimeout(() => beep(f, 0.22), i * 130));

/* ---------------- rendering ---------------- */
function renderLevelButtons() {
  els.levelButtons.innerHTML = LEVELS.map((lv, i) => `
    <button type="button" class="level-btn" data-level="${i}"
      aria-pressed="${i === state.levelIndex}">
      <span>${lv.name}<small>${lv.tagline}</small></span>
      ${state.completed.has(i) ? '<span class="done" aria-label="completed">✓</span>' : ""}
    </button>`).join("");
  els.levelButtons.querySelectorAll("[data-level]").forEach((btn) => {
    btn.addEventListener("click", () => startLevel(Number(btn.dataset.level)));
  });
}

function renderScenes() {
  const render = SCENES[level().id];
  els.stageA.innerHTML = render("a", "a-");
  els.stageB.innerHTML = render("b", "b-");
  drawFoundRings();
}

function overlayOf(stage) { return stage.querySelector(".marks"); }

function drawFoundRings() {
  stages.forEach((stage) => {
    const g = overlayOf(stage);
    if (!g) return;
    g.querySelectorAll(".found-group").forEach((n) => n.remove());
    state.found.forEach((idx) => {
      const d = level().diffs[idx];
      const r = Math.max(30, d.r * 0.92);
      const bx = d.x + r * 0.72, by = d.y - r * 0.72;
      g.insertAdjacentHTML("beforeend", `
        <g class="found-group">
          <circle class="found-ring" cx="${d.x}" cy="${d.y}" r="${r}"/>
          <circle class="found-badge" cx="${bx}" cy="${by}" r="15"/>
          <path class="found-check" d="M${bx - 7} ${by} l5 5 l9 -10"/>
        </g>`);
    });
  });
}

function flashMarker(stage, x, y, kind) {
  const g = overlayOf(stage);
  if (!g) return;
  const id = "m" + Math.random().toString(36).slice(2, 8);
  const shape = kind === "miss"
    ? `<g id="${id}"><path class="miss-mark" d="M${x - 16} ${y - 16} L${x + 16} ${y + 16} M${x + 16} ${y - 16} L${x - 16} ${y + 16}"/></g>`
    : `<circle id="${id}" class="hint-ring" cx="${x}" cy="${y}" r="118"/>`;
  g.insertAdjacentHTML("beforeend", shape);
  setTimeout(() => { const n = g.querySelector("#" + id); if (n) n.remove(); }, kind === "miss" ? 650 : 2200);
}

function drawCrosshair() {
  stages.forEach((stage) => {
    const g = overlayOf(stage);
    if (!g) return;
    g.querySelectorAll(".crosshair-group").forEach((n) => n.remove());
    if (stage === state.crosshairStage && !state.finished) {
      const { x, y } = state.crosshair;
      g.insertAdjacentHTML("beforeend", `
        <g class="crosshair-group">
          <circle class="crosshair" cx="${x}" cy="${y}" r="26"/>
          <path class="crosshair" d="M${x - 36} ${y} h20 M${x + 16} ${y} h20 M${x} ${y - 36} v20 M${x} ${y + 16} v20"/>
        </g>`);
    }
  });
}

function updateStats() {
  const total = level().diffs.length;
  els.statFound.textContent = state.found.size + " / " + total;
  els.statRemaining.textContent = remaining();
  els.statScore.textContent = state.score;
  els.statMistakes.textContent = state.mistakes;
  els.statHints.textContent = state.hintsLeft;
  els.progressFill.style.width = (state.found.size / total * 100) + "%";
  els.hintBtn.disabled = state.hintsLeft <= 0 || state.finished || state.paused;
  if (diffCfg().countdown) {
    const left = level().challengeSeconds - state.elapsed;
    els.statTimeLabel.textContent = "Time left";
    els.statTime.textContent = fmtTime(left);
    els.statTimeBox.classList.toggle("warn", left <= 30 && !state.finished);
  } else {
    els.statTimeLabel.textContent = "Time";
    els.statTime.textContent = fmtTime(state.elapsed);
    els.statTimeBox.classList.remove("warn");
  }
}

/* ---------------- game flow ---------------- */
function startLevel(index) {
  state.levelIndex = index;
  state.found = new Set();
  state.mistakes = 0;
  state.score = 0;
  state.streak = 0;
  state.elapsed = 0;
  state.hintsLeft = diffCfg().hints;
  state.running = true;
  state.paused = false;
  state.finished = false;
  state.crosshair = { x: VIEW_W / 2, y: VIEW_H / 2 };
  els.overlay.classList.remove("show");
  els.pauseOverlay.classList.remove("show");
  els.pauseBtn.textContent = "⏸ Pause";
  renderLevelButtons();
  renderScenes();
  updateStats();
  setStatus(level().name + " — find all " + level().diffs.length + " differences!");
}

function guess(stage, x, y) {
  if (state.finished || state.paused) return;
  const scale = diffCfg().radiusScale;
  let best = -1, bestDist = Infinity;
  level().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r * scale && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    const bonus = state.streak * SCORING.streakStep;
    state.score += SCORING.perFind + bonus;
    state.streak += 1;
    drawFoundRings();
    sndFound();
    setStatus("Found! " + level().diffs[best].desc + ". " + remaining() + " to go" +
      (bonus ? " (streak bonus +" + bonus + ")" : "") + ".");
    if (remaining() === 0) finishLevel(true);
  } else {
    // Tapping an already-found spot is not a mistake.
    const already = level().diffs.some((d, i) =>
      state.found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.r * scale);
    if (already) { setStatus("Already found that one — " + remaining() + " to go."); return; }
    state.mistakes += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score + SCORING.mistake);
    flashMarker(stage, x, y, "miss");
    stage.classList.remove("shake"); void stage.offsetWidth; stage.classList.add("shake");
    sndMiss();
    setStatus("Not a difference. " + remaining() + " still hiding…");
  }
  updateStats();
}

function finishLevel(won) {
  state.finished = true;
  state.running = false;
  if (won) {
    state.completed.add(state.levelIndex);
    const cfg = diffCfg();
    const bonusSeconds = cfg.countdown
      ? Math.max(0, level().challengeSeconds - state.elapsed)
      : Math.max(0, 300 - state.elapsed);
    const timeBonus = Math.round(bonusSeconds) * cfg.timeBonusPerSec;
    state.score += timeBonus;
    sndWin();
    const allDone = state.completed.size === LEVELS.length;
    els.dialogIcon.textContent = allDone ? "👑" : "🏆";
    els.dialogTitle.textContent = allDone ? "Every scene solved!" : "Level complete!";
    els.dialogText.textContent = allDone
      ? "You cleared all four scenes. Try Challenge mode for a sterner test."
      : "You found every difference in " + level().name +
        (timeBonus ? " — time bonus +" + timeBonus + "." : ".");
    els.dlgNext.textContent = state.levelIndex < LEVELS.length - 1 ? "Next level →" : "Back to level 1";
    renderLevelButtons();
  } else {
    els.dialogIcon.textContent = "⏰";
    els.dialogTitle.textContent = "Time's up!";
    els.dialogText.textContent = "You found " + state.found.size + " of " +
      level().diffs.length + " in " + level().name + ". The rest were well hidden.";
    els.dlgNext.textContent = "Try another level";
    sndMiss();
  }
  els.dlgTime.textContent = fmtTime(state.elapsed);
  els.dlgMistakes.textContent = state.mistakes;
  els.dlgScore.textContent = state.score;
  updateStats();
  setTimeout(() => els.overlay.classList.add("show"), won ? 650 : 150);
}

function useHint() {
  if (state.finished || state.paused || state.hintsLeft <= 0) return;
  const left = level().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!left.length) return;
  const d = level().diffs[left[Math.floor(Math.random() * left.length)]];
  state.hintsLeft -= 1;
  state.streak = 0;
  state.score = Math.max(0, state.score + SCORING.hint);
  // Glow near the difference, offset so it never points at the exact spot.
  const ox = d.x < VIEW_W / 2 ? 55 : -55;
  const oy = d.y < VIEW_H / 2 ? 45 : -45;
  stages.forEach((stage) => flashMarker(stage, d.x + ox, d.y + oy, "hint"));
  beep(1174, 0.16);
  setStatus("Hint: look inside the glowing ring…");
  updateStats();
}

function togglePause(force) {
  if (state.finished) return;
  state.paused = force !== undefined ? force : !state.paused;
  els.pauseOverlay.classList.toggle("show", state.paused);
  els.pauseBtn.textContent = state.paused ? "▶ Resume" : "⏸ Pause";
  updateStats();
}

/* ---------------- input ---------------- */
function stageCoords(stage, clientX, clientY) {
  const r = stage.getBoundingClientRect();
  return {
    x: (clientX - r.left) / r.width * VIEW_W,
    y: (clientY - r.top) / r.height * VIEW_H
  };
}
stages.forEach((stage) => {
  stage.addEventListener("pointerdown", (e) => {
    const p = stageCoords(stage, e.clientX, e.clientY);
    state.crosshair = p; state.crosshairStage = stage;
    guess(stage, p.x, p.y);
  });
  stage.addEventListener("focus", () => { state.crosshairStage = stage; drawCrosshair(); });
  stage.addEventListener("blur", () => {
    if (state.crosshairStage === stage) state.crosshairStage = null;
    drawCrosshair();
  });
  stage.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 48 : 18;
    const c = state.crosshair;
    let used = true;
    if (e.key === "ArrowLeft") c.x -= step;
    else if (e.key === "ArrowRight") c.x += step;
    else if (e.key === "ArrowUp") c.y -= step;
    else if (e.key === "ArrowDown") c.y += step;
    else if (e.key === "Enter" || e.key === " ") guess(stage, c.x, c.y);
    else used = false;
    if (used) {
      e.preventDefault();
      c.x = Math.min(VIEW_W, Math.max(0, c.x));
      c.y = Math.min(VIEW_H, Math.max(0, c.y));
      state.crosshairStage = stage;
      drawCrosshair();
    }
  });
});

els.hintBtn.addEventListener("click", useHint);
els.restartBtn.addEventListener("click", () => startLevel(state.levelIndex));
els.pauseBtn.addEventListener("click", () => togglePause());
els.resumeBtn.addEventListener("click", () => togglePause(false));
els.dlgReplay.addEventListener("click", () => startLevel(state.levelIndex));
els.dlgNext.addEventListener("click", () =>
  startLevel((state.levelIndex + 1) % LEVELS.length));
els.soundBtn.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  els.soundBtn.textContent = state.soundOn ? "🔊 Sound on" : "🔇 Sound off";
  els.soundBtn.setAttribute("aria-pressed", String(state.soundOn));
  if (state.soundOn) beep(880, 0.12);
});
els.difficultySeg.querySelectorAll("[data-diff]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.difficulty = btn.dataset.diff;
    els.difficultySeg.querySelectorAll("[data-diff]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b === btn)));
    startLevel(state.levelIndex);
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "h" || e.key === "H") useHint();
  if (e.key === "p" || e.key === "P") togglePause();
});

/* ---------------- timer ---------------- */
let lastTick = Date.now();
setInterval(() => {
  const now = Date.now();
  const dt = (now - lastTick) / 1000;
  lastTick = now;
  if (!state.running || state.paused || state.finished) return;
  state.elapsed += dt;
  if (diffCfg().countdown && state.elapsed >= level().challengeSeconds) {
    state.elapsed = level().challengeSeconds;
    updateStats();
    finishLevel(false);
    return;
  }
  updateStats();
}, 200);

startLevel(0);
