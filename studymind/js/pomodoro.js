/* ============================================================
   pomodoro.js — Focus Timer (Pomodoro) module
   ============================================================ */

function renderPomodoroPage() {
  document.getElementById('page-pomodoro').innerHTML = `
    <div class="page-header">
      <div class="page-title">Focus <span>Timer</span></div>
      <div class="page-sub">Pomodoro technique with AI productivity tracking</div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="pomodoro-display">
          <div class="timer-circle" id="timer-circle" style="--prog: 100%">
            <div>
              <div class="timer-time" id="timer-display">25:00</div>
              <div class="timer-label" id="timer-mode-label">FOCUS SESSION</div>
            </div>
          </div>
          <div style="margin-bottom:20px">
            <div style="font-size:12px;color:var(--text-muted)">Session #<span id="session-count">1</span> · <span id="sessions-today">0</span> completed today</div>
          </div>
          <div class="timer-controls">
            <button class="btn btn-primary" id="timer-btn" onclick="toggleTimer()">▶ Start</button>
            <button class="btn btn-ghost" onclick="resetTimer()">↺ Reset</button>
            <button class="btn btn-ghost" onclick="skipSession()">⏭ Skip</button>
          </div>
          <div style="margin-top:20px;display:flex;gap:10px;justify-content:center">
            <button class="btn btn-ghost" style="font-size:11px" onclick="setMode(25,5,'FOCUS')">25/5</button>
            <button class="btn btn-ghost" style="font-size:11px" onclick="setMode(50,10,'DEEP WORK')">50/10</button>
            <button class="btn btn-ghost" style="font-size:11px" onclick="setMode(90,20,'ULTRA FOCUS')">90/20</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Current Focus Task</div>
        <div class="form-group"><label>What are you studying?</label>
          <input type="text" id="focus-subject" placeholder="e.g. Calculus — Integration by Parts"></div>
        <div class="form-group"><label>Session Goal</label>
          <textarea id="focus-goal" placeholder="e.g. Complete 10 practice problems..." style="min-height:60px"></textarea></div>
        <button class="btn btn-ghost" onclick="getStudyTip()" style="width:100%;margin-bottom:10px">🤖 Get Focus Tip</button>
        <div id="focus-tip-output" style="display:none" class="ai-response"></div>
        <div style="margin-top:20px">
          <div class="card-title">Today's Pomodoros</div>
          <div id="pomodoro-log" style="color:var(--text-muted);font-size:12px">No sessions completed yet.</div>
        </div>
      </div>
    </div>
  `;
  updateTimerDisplay();
}

function setMode(focus, brk, label) {
  State.timer.focusMin  = focus;
  State.timer.breakMin  = brk;
  State.timer.modeLabel = label;
  resetTimer();
}

function toggleTimer() {
  State.timer.running ? pauseTimer() : startTimer();
}

function startTimer() {
  State.timer.running = true;
  document.getElementById('timer-btn').textContent = '⏸ Pause';

  State.timer.interval = setInterval(() => {
    State.timer.remainSec--;
    if (State.timer.remainSec <= 0) {
      clearInterval(State.timer.interval);
      State.timer.running = false;
      handleSessionEnd();
      return;
    }
    updateTimerDisplay();
  }, 1000);
}

function pauseTimer() {
  State.timer.running = false;
  clearInterval(State.timer.interval);
  document.getElementById('timer-btn').textContent = '▶ Resume';
}

function resetTimer() {
  clearInterval(State.timer.interval);
  State.timer.running   = false;
  State.timer.isBreak   = false;
  State.timer.totalSec  = State.timer.focusMin * 60;
  State.timer.remainSec = State.timer.totalSec;
  const btn = document.getElementById('timer-btn');
  if (btn) btn.textContent = '▶ Start';
  const lbl = document.getElementById('timer-mode-label');
  if (lbl) lbl.textContent = State.timer.modeLabel + ' SESSION';
  updateTimerDisplay();
}

function skipSession() {
  clearInterval(State.timer.interval);
  State.timer.running = false;
  handleSessionEnd();
}

function handleSessionEnd() {
  const T = State.timer;
  if (!T.isBreak) {
    T.sessionsCompleted++;
    const subject = document.getElementById('focus-subject')?.value || 'Study Session';
    T.log.unshift({ subject, mins: T.focusMin, time: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }) });
    State.study.todayMinutes += T.focusMin;
    renderPomodoroLog();
    updateStats();
    showToast(`🎉 Session complete! +${T.focusMin} min logged`);
    T.isBreak   = true;
    T.totalSec  = T.breakMin * 60;
    T.remainSec = T.totalSec;
    const lbl = document.getElementById('timer-mode-label');
    if (lbl) lbl.textContent = 'BREAK TIME';
    const btn = document.getElementById('timer-btn');
    if (btn) btn.textContent = '▶ Start Break';
    document.getElementById('session-count').textContent  = T.sessionsCompleted + 1;
    document.getElementById('sessions-today').textContent = T.sessionsCompleted;
  } else {
    T.isBreak   = false;
    T.totalSec  = T.focusMin * 60;
    T.remainSec = T.totalSec;
    const lbl = document.getElementById('timer-mode-label');
    if (lbl) lbl.textContent = T.modeLabel + ' SESSION';
    const btn = document.getElementById('timer-btn');
    if (btn) btn.textContent = '▶ Start';
    showToast('Break over — back to focus! 💪');
  }
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const T = State.timer;
  const m = Math.floor(T.remainSec / 60).toString().padStart(2, '0');
  const s = (T.remainSec % 60).toString().padStart(2, '0');
  const disp = document.getElementById('timer-display');
  if (disp) disp.textContent = `${m}:${s}`;
  const pct = (T.remainSec / T.totalSec) * 100;
  const circle = document.getElementById('timer-circle');
  if (circle) circle.style.setProperty('--prog', pct + '%');
}

function renderPomodoroLog() {
  const el = document.getElementById('pomodoro-log');
  if (!el) return;
  if (!State.timer.log.length) { el.textContent = 'No sessions completed yet.'; return; }
  el.innerHTML = State.timer.log.slice(0, 5).map(p =>
    `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:12px">
      <span>🍅 ${p.subject}</span>
      <span style="color:var(--accent)">${p.mins}min · ${p.time}</span>
    </div>`
  ).join('');
}

async function getStudyTip() {
  const out = document.getElementById('focus-tip-output');
  out.style.display = 'block';
  out.innerHTML = '<div class="ai-thinking"><div class="spinner"></div>Getting your focus tip...</div>';
  const subject = document.getElementById('focus-subject')?.value || 'general studying';
  const goal    = document.getElementById('focus-goal')?.value    || 'complete the session';
  const prompt  = `Give one specific, actionable study tip for someone about to start a ${State.timer.focusMin}-minute focus session on "${subject}" with the goal to "${goal}". Keep it under 60 words, practical, and energizing.`;
  try {
    out.textContent = await callClaude(prompt);
  } catch(e) {
    out.textContent = `For ${subject}: Start with a quick 2-min review of your last session's key points, then dive in. Phone face-down!`;
  }
}
