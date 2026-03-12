/* ============================================================
   utils.js — Shared Utility Functions
   StudyMind AI Study Planner
   ============================================================ */

const Utils = (() => {

  /* ── Toast notifications ──────────────────────────── */
  function toast(message, duration = 3000) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      el.style.transition = 'all 0.3s ease';
      setTimeout(() => el.remove(), 300);
    }, duration);
  }

  /* ── AI thinking placeholder ──────────────────────── */
  function showThinking(el, message = 'AI is thinking...') {
    el.innerHTML = `<div class="ai-thinking"><div class="spinner"></div>${message}</div>`;
  }

  /* ── Date helpers ─────────────────────────────────── */
  function formatDate(dateStr) {
    if (!dateStr || dateStr === 'No deadline') return 'No deadline';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function daysUntil(dateStr) {
    if (!dateStr || dateStr === 'No deadline') return null;
    const now  = new Date(); now.setHours(0,0,0,0);
    const then = new Date(dateStr + 'T00:00:00');
    return Math.round((then - now) / 86400000);
  }

  function dueBadge(dateStr) {
    const d = daysUntil(dateStr);
    if (d === null) return '';
    if (d < 0)  return `<span style="color:var(--danger);font-size:10px">Overdue</span>`;
    if (d === 0)return `<span style="color:var(--danger);font-size:10px">Due today!</span>`;
    if (d === 1)return `<span style="color:var(--warning);font-size:10px">Tomorrow</span>`;
    return `<span style="color:var(--text-muted);font-size:10px">In ${d} days</span>`;
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Morning';
    if (h < 17) return 'Afternoon';
    return 'Evening';
  }

  function todayLong() {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  /* ── Time formatting ──────────────────────────────── */
  function fmtSeconds(s) {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  }

  /* ── DOM helpers ──────────────────────────────────── */
  function el(id)      { return document.getElementById(id); }
  function qs(sel)     { return document.querySelector(sel); }
  function qsa(sel)    { return document.querySelectorAll(sel); }

  function setHTML(id, html) {
    const node = el(id);
    if (node) node.innerHTML = html;
  }

  function setText(id, text) {
    const node = el(id);
    if (node) node.textContent = text;
  }

  function show(id) { const n = el(id); if(n) n.style.display = 'block'; }
  function hide(id) { const n = el(id); if(n) n.style.display = 'none'; }

  return {
    toast, showThinking, formatDate, daysUntil, dueBadge,
    getGreeting, todayLong, fmtSeconds,
    el, qs, qsa, setHTML, setText, show, hide
  };
})();
