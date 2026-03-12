/* ============================================================
   ui.js — Shared UI helpers: navigation, toast, stats
   ============================================================ */

function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function updateStats() {
  const hrs = (State.study.todayMinutes / 60).toFixed(1);
  const goal = 4;
  const pct = Math.min((State.study.todayMinutes / (goal * 60)) * 100, 100);

  const el1 = document.getElementById('stat-hours');
  if (el1) el1.textContent = hrs + 'h';

  const el2 = document.getElementById('stat-progress');
  if (el2) el2.style.width = pct + '%';

  const done = State.tasks.filter(t => t.done).length;
  const el3 = document.getElementById('stat-tasks');
  if (el3) el3.textContent = done;
}
