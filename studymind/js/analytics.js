/* ============================================================
   analytics.js — Performance Analytics page
   ============================================================ */

function renderAnalyticsPage() {
  document.getElementById('page-analytics').innerHTML = `
    <div class="page-header">
      <div class="page-title">Performance <span>Analytics</span></div>
      <div class="page-sub">AI-powered insights into your study patterns</div>
    </div>
    <div class="grid-3" style="margin-bottom:16px">
      <div class="stat-card"><div class="stat-label">This Week</div><div class="stat-value">18h</div><div class="stat-unit">total study time</div></div>
      <div class="stat-card"><div class="stat-label">Avg Daily</div><div class="stat-value">2.6h</div><div class="stat-unit">productive hours</div></div>
      <div class="stat-card"><div class="stat-label">Completion</div><div class="stat-value">78%</div><div class="stat-unit">tasks completed on time</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Weekly Study Hours</div>
        <div class="chart-bar-container" id="weekly-chart"></div>
      </div>
      <div class="card">
        <div class="card-title">Subject Breakdown</div>
        <div id="subject-breakdown"></div>
      </div>
    </div>
    <div class="card">
      <div class="card-title">🤖 AI Performance Analysis</div>
      <div id="analytics-output" class="ai-response">Click below to get your AI-generated performance analysis and improvement recommendations.</div>
      <button class="btn btn-primary" style="margin-top:12px" onclick="getAnalysis()">📊 Analyze My Progress</button>
    </div>
  `;

  renderWeeklyChart();
  renderSubjectBreakdown();
}

function renderWeeklyChart() {
  const data = [
    { day:'Mon', hrs:3.5 }, { day:'Tue', hrs:4.0 }, { day:'Wed', hrs:2.0 },
    { day:'Thu', hrs:5.5 }, { day:'Fri', hrs:4.5 }, { day:'Sat', hrs:1.5 }, { day:'Sun', hrs:2.5 }
  ];
  const max = Math.max(...data.map(d => d.hrs));
  const el  = document.getElementById('weekly-chart');
  el.innerHTML = data.map(d => {
    const h = Math.round((d.hrs / max) * 100);
    return `<div class="chart-bar-wrap">
      <div class="bar-val">${d.hrs}h</div>
      <div class="chart-bar" style="height:${h}%" title="${d.hrs} hours"></div>
      <div class="bar-label">${d.day}</div>
    </div>`;
  }).join('');
}

function renderSubjectBreakdown() {
  const subjects = [
    { name:'Mathematics', pct:40, color:'var(--accent)'  },
    { name:'Physics',     pct:25, color:'var(--accent2)' },
    { name:'English',     pct:20, color:'var(--accent3)' },
    { name:'Other',       pct:15, color:'var(--success)' }
  ];
  const el = document.getElementById('subject-breakdown');
  el.innerHTML = subjects.map(s => `
    <div style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
        <span>${s.name}</span><span style="color:${s.color}">${s.pct}%</span>
      </div>
      <div class="progress-bar" style="height:8px">
        <div style="height:100%;width:${s.pct}%;border-radius:4px;background:${s.color};transition:width 0.8s ease"></div>
      </div>
    </div>
  `).join('');
}

async function getAnalysis() {
  const el = document.getElementById('analytics-output');
  el.innerHTML = '<div class="ai-thinking"><div class="spinner"></div> Analyzing your study data...</div>';
  const completed = State.tasks.filter(t => t.done).length;
  const total     = State.tasks.length;
  const prompt    = `As an AI study coach, analyze this student's performance and give personalized recommendations:
- Weekly study: ~18 hours (Mon:3.5h, Tue:4h, Wed:2h, Thu:5.5h, Fri:4.5h, Sat:1.5h, Sun:2.5h)
- Tasks completed: ${completed}/${total}
- Focus sessions today: ${State.timer.sessionsCompleted}
- Study time today: ${State.study.todayMinutes} minutes
- Top subject: Mathematics (40% of time)

Give 3 specific, actionable recommendations to improve study effectiveness. Be encouraging but honest. Under 150 words.`;
  try {
    el.textContent = await callClaude(prompt, 'You are a data-driven academic performance coach.');
  } catch(e) {
    el.textContent = 'Your consistency this week is commendable! Consider balancing your study hours more evenly and increasing Wednesday/Saturday sessions.';
  }
}
