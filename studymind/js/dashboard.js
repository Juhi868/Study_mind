/* ============================================================
   dashboard.js — Dashboard page: render + AI daily insight
   ============================================================ */

function renderDashboard() {
  document.getElementById('page-dashboard').innerHTML = `
    <div class="page-header">
      <div class="page-title">Good <span id="greeting-time">Morning</span>, Scholar ⚡</div>
      <div class="page-sub" id="today-date"></div>
    </div>

    <div class="grid-3" style="margin-bottom:16px">
      <div class="stat-card">
        <div class="stat-label">Today's Study</div>
        <div class="stat-value" id="stat-hours">0h</div>
        <div class="stat-unit">of <span id="stat-goal">4h</span> goal</div>
        <div class="progress-bar"><div class="progress-fill" id="stat-progress" style="width:0%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Tasks Done</div>
        <div class="stat-value" id="stat-tasks">0</div>
        <div class="stat-unit">tasks completed today</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Focus Streak</div>
        <div class="stat-value">3</div>
        <div class="stat-unit">days in a row 🔥</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-title">Today's Schedule</div>
        <div class="schedule-block"><div class="time-badge">09:00</div><div><div class="subject-name">Mathematics</div><div class="subject-detail">Calculus — Chapter 5 • 90 min</div></div></div>
        <div class="schedule-block"><div class="time-badge">11:00</div><div><div class="subject-name">Physics</div><div class="subject-detail">Mechanics Review • 60 min</div></div></div>
        <div class="schedule-block"><div class="time-badge">14:00</div><div><div class="subject-name">Essay Writing</div><div class="subject-detail">English Lit • 45 min</div></div></div>
      </div>
      <div class="card">
        <div class="card-title">Upcoming Deadlines</div>
        <div class="task-item"><div class="priority-dot p-high"></div><div class="task-title">Math Assignment</div><div class="task-due">Tomorrow</div></div>
        <div class="task-item"><div class="priority-dot p-med"></div><div class="task-title">Physics Lab Report</div><div class="task-due">3 days</div></div>
        <div class="task-item"><div class="priority-dot p-low"></div><div class="task-title">English Essay Draft</div><div class="task-due">1 week</div></div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">🤖 AI Daily Insight</div>
      <div id="daily-insight" class="ai-response" style="margin-top:0">Click to get your personalized AI study tip for today!</div>
      <button class="btn btn-primary" style="margin-top:12px" onclick="getDailyInsight()">✨ Get AI Insight</button>
    </div>
  `;

  // Set greeting and date
  const now = new Date();
  const h = now.getHours();
  document.getElementById('greeting-time').textContent = h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : 'Evening';
  document.getElementById('today-date').textContent = now.toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  updateStats();
}

async function getDailyInsight() {
  const el = document.getElementById('daily-insight');
  el.innerHTML = '<div class="ai-thinking"><div class="spinner"></div> Generating your personalized insight...</div>';
  const taskCount = State.tasks.filter(t => !t.done).length;
  const prompt = `You are an enthusiastic study coach. Give a concise, personalized motivational study tip for today. Keep it under 80 words, practical, and energizing. The student has ${taskCount} pending tasks and has been studying consistently. Make it specific and actionable.`;
  try {
    el.textContent = await callClaude(prompt);
  } catch(e) {
    el.textContent = 'Stay consistent — every study session compounds into mastery. Start with your hardest task first when your energy is highest!';
  }
}
