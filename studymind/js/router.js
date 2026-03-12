/* ============================================================
   router.js — Page Navigation + HTML Templates
   StudyMind AI Study Planner
   ============================================================ */

const Router = (() => {

  const pages = {
    dashboard: dashboardHTML,
    schedule:  scheduleHTML,
    tasks:     tasksHTML,
    pomodoro:  pomodoroHTML,
    analytics: analyticsHTML,
    coach:     coachHTML,
  };

  let currentPage = null;

  function showPage(name) {
    const main = document.getElementById('main-content');
    // Inject HTML if not present
    if (!document.getElementById('page-' + name)) {
      const div = document.createElement('div');
      div.className = 'page';
      div.id = 'page-' + name;
      div.innerHTML = pages[name]();
      main.appendChild(div);
    }
    // Hide all, show target
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + name).classList.add('active');
    // Update nav
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navItem = document.querySelector(`[data-page="${name}"]`);
    if (navItem) navItem.classList.add('active');
    // Run page init
    currentPage = name;
    onPageLoad(name);
  }

  function onPageLoad(name) {
    if (name === 'dashboard')  Dashboard.init();
    if (name === 'tasks')      Tasks.init();
    if (name === 'analytics')  Analytics.init();
    if (name === 'coach')      Coach.init();
    if (name === 'pomodoro')   Pomodoro.init();
  }

  /* ══════════════════════════════════════════════════
     PAGE TEMPLATES
  ══════════════════════════════════════════════════ */

  function dashboardHTML() {
    return `
    <div class="page-header">
      <div class="page-title">Good <span id="greeting-time">Day</span>, Scholar ⚡</div>
      <div class="page-sub" id="today-date"></div>
    </div>

    <div class="stats-row" style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px">
      <div class="stat-card">
        <div class="stat-label">Today's Study</div>
        <div class="stat-value" id="stat-hours">0h</div>
        <div class="stat-unit">of <span id="stat-goal">4h</span> goal</div>
        <div class="progress-bar"><div class="progress-fill" id="stat-progress" style="width:0%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Tasks Done</div>
        <div class="stat-value" id="stat-tasks">0</div>
        <div class="stat-unit">tasks completed</div>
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
        <div id="dash-schedule">
          <div class="schedule-block"><div class="time-badge">09:00</div><div><div class="subject-name">Mathematics</div><div class="subject-detail">Calculus — Chapter 5 · 90 min</div></div></div>
          <div class="schedule-block"><div class="time-badge">11:00</div><div><div class="subject-name">Physics</div><div class="subject-detail">Mechanics Review · 60 min</div></div></div>
          <div class="schedule-block"><div class="time-badge">14:00</div><div><div class="subject-name">English</div><div class="subject-detail">Essay Writing · 45 min</div></div></div>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Upcoming Deadlines</div>
        <div id="dash-deadlines"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">🤖 AI Daily Insight</div>
      <div id="daily-insight" class="ai-response" style="margin-top:0">Click below to get your personalized AI study tip for today!</div>
      <button class="btn btn-primary" style="margin-top:12px" onclick="Dashboard.getDailyInsight()">✨ Generate Today's Insight</button>
    </div>`;
  }

  function scheduleHTML() {
    return `
    <div class="page-header">
      <div class="page-title">AI <span>Schedule</span> Generator</div>
      <div class="page-sub">Describe your study needs — the AI builds your perfect daily plan</div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Your Study Profile</div>
        <div class="form-group">
          <label>Subjects (comma-separated)</label>
          <input type="text" id="sch-subjects" placeholder="Math, Physics, English, Chemistry" value="Math, Physics, English">
        </div>
        <div class="form-group">
          <label>Available Hours Per Day</label>
          <input type="number" id="sch-hours" value="6" min="1" max="16">
        </div>
        <div class="form-group">
          <label>Exam / Deadline Date</label>
          <input type="text" id="sch-exam" placeholder="e.g. Finals in 2 weeks">
        </div>
        <div class="form-group">
          <label>Study Style</label>
          <select id="sch-style">
            <option value="pomodoro">Pomodoro (25/5 breaks)</option>
            <option value="deep work">Deep Work (90 min blocks)</option>
            <option value="spaced repetition">Spaced Repetition</option>
            <option value="balanced">Balanced Mix</option>
          </select>
        </div>
        <div class="form-group">
          <label>Struggles or priorities?</label>
          <textarea id="sch-struggles" placeholder="e.g. I struggle with calculus and need more time for it..."></textarea>
        </div>
        <button class="btn btn-primary btn-full" id="sch-btn" onclick="Schedule.generate()">🗓 Generate My AI Schedule</button>
      </div>
      <div class="card">
        <div class="card-title">Generated Schedule</div>
        <div id="sch-output" style="color:var(--text-muted);font-size:13px;text-align:center;padding:40px 0">
          Your personalized schedule will appear here...
        </div>
      </div>
    </div>`;
  }

  function tasksHTML() {
    return `
    <div class="page-header">
      <div class="page-title">Task <span>Manager</span></div>
      <div class="page-sub">Add tasks, set deadlines, track completion</div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Add New Task</div>
        <div class="form-group">
          <label>Task Title</label>
          <input type="text" id="t-title" placeholder="e.g. Complete Physics Chapter 5">
        </div>
        <div class="form-group">
          <label>Subject</label>
          <input type="text" id="t-subject" placeholder="e.g. Physics">
        </div>
        <div class="form-group">
          <label>Due Date</label>
          <input type="date" id="t-due">
        </div>
        <div class="form-group">
          <label>Priority</label>
          <select id="t-priority">
            <option value="high">🔴 High Priority</option>
            <option value="med">🟡 Medium Priority</option>
            <option value="low">🟢 Low Priority</option>
          </select>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-primary" onclick="Tasks.add()">+ Add Task</button>
          <button class="btn btn-ghost" onclick="Tasks.aiPrioritize()">🤖 AI Prioritize</button>
        </div>
        <div id="t-ai-output" style="display:none" class="ai-response"></div>
      </div>
      <div class="card">
        <div class="card-title">Task List</div>
        <div class="task-filters">
          <button class="filter-btn active" onclick="Tasks.filter('all', this)">All</button>
          <button class="filter-btn" onclick="Tasks.filter('active', this)">Active</button>
          <button class="filter-btn" onclick="Tasks.filter('done', this)">Completed</button>
          <button class="filter-btn" onclick="Tasks.filter('high', this)">High Priority</button>
        </div>
        <div id="t-list"></div>
      </div>
    </div>`;
  }

  function pomodoroHTML() {
    return `
    <div class="page-header">
      <div class="page-title">Focus <span>Timer</span></div>
      <div class="page-sub">Pomodoro technique — track and log every session</div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="pomodoro-display">
          <div class="timer-circle" id="timer-circle" style="--prog:100%">
            <div>
              <div class="timer-time" id="timer-display">25:00</div>
              <div class="timer-mode-label" id="timer-mode-label">FOCUS SESSION</div>
            </div>
          </div>
          <div class="timer-info">Session #<span id="p-session-num">1</span> &nbsp;·&nbsp; <span id="p-sessions-done">0</span> completed today</div>
          <div class="timer-controls">
            <button class="btn btn-primary" id="p-start-btn" onclick="Pomodoro.toggle()">▶ Start</button>
            <button class="btn btn-ghost" onclick="Pomodoro.reset()">↺ Reset</button>
            <button class="btn btn-ghost" onclick="Pomodoro.skip()">⏭ Skip</button>
          </div>
          <div class="mode-presets">
            <button class="btn btn-ghost btn-sm" onclick="Pomodoro.setMode(25,5,'FOCUS')">25/5</button>
            <button class="btn btn-ghost btn-sm" onclick="Pomodoro.setMode(50,10,'DEEP WORK')">50/10</button>
            <button class="btn btn-ghost btn-sm" onclick="Pomodoro.setMode(90,20,'ULTRA FOCUS')">90/20</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Current Focus Session</div>
        <div class="form-group">
          <label>What are you studying?</label>
          <input type="text" id="p-subject" placeholder="e.g. Calculus — Integration by Parts">
        </div>
        <div class="form-group">
          <label>Session Goal</label>
          <textarea id="p-goal" placeholder="e.g. Complete 10 practice problems and review notes..." style="min-height:60px"></textarea>
        </div>
        <button class="btn btn-ghost btn-full" onclick="Pomodoro.getTip()" style="margin-bottom:10px">🤖 Get AI Focus Tip</button>
        <div id="p-tip" style="display:none" class="ai-response"></div>

        <div style="margin-top:20px">
          <div class="card-title">Today's Sessions</div>
          <div id="p-log" style="color:var(--text-muted);font-size:12px">No sessions logged yet.</div>
        </div>
      </div>
    </div>`;
  }

  function analyticsHTML() {
    return `
    <div class="page-header">
      <div class="page-title">Performance <span>Analytics</span></div>
      <div class="page-sub">AI-powered insights into your study patterns and progress</div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px">
      <div class="stat-card">
        <div class="stat-label">This Week</div>
        <div class="stat-value" id="a-week-total">0h</div>
        <div class="stat-unit">total study time</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Daily Average</div>
        <div class="stat-value" id="a-daily-avg">0h</div>
        <div class="stat-unit">productive hours</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Completion Rate</div>
        <div class="stat-value" id="a-completion">0%</div>
        <div class="stat-unit">tasks on time</div>
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Weekly Study Hours</div>
        <div class="chart-bar-container" id="a-chart"></div>
        <div style="display:flex;justify-content:center;gap:16px;font-size:10px;color:var(--text-muted)">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Subject Breakdown</div>
        <div id="a-subjects"></div>
      </div>
    </div>
    <div class="card">
      <div class="card-title">🤖 AI Performance Analysis</div>
      <div id="a-output" class="ai-response">Click below to generate your personalized AI performance report.</div>
      <button class="btn btn-primary" style="margin-top:12px" onclick="Analytics.analyze()">📊 Analyze My Progress</button>
    </div>`;
  }

  function coachHTML() {
    return `
    <div class="page-header">
      <div class="page-title">AI Study <span>Coach</span></div>
      <div class="page-sub">Your personal AI tutor — ask anything about studying, learning, or motivation</div>
    </div>
    <div class="card coach-wrap">
      <div class="card-title">💬 Chat with StudyMind AI</div>
      <div class="chat-messages" id="coach-messages">
        <div class="msg msg-ai">👋 Hi! I'm your AI Study Coach. I can help you with study strategies, explain concepts, create practice quizzes, manage your schedule, or keep you motivated. What do you need today?</div>
      </div>
      <div class="chat-input-row">
        <input type="text" id="coach-input" placeholder="Ask anything... e.g. 'How do I memorize formulas faster?'" onkeydown="if(event.key==='Enter') Coach.send()">
        <button class="btn btn-primary" onclick="Coach.send()">Send ↗</button>
      </div>
      <div class="quick-prompts">
        <button class="btn btn-ghost btn-sm" onclick="Coach.quick('Give me a 3-minute motivation boost to start studying now')">⚡ Motivate me</button>
        <button class="btn btn-ghost btn-sm" onclick="Coach.quick('What are the top 5 memorization techniques for students?')">🧠 Memory tips</button>
        <button class="btn btn-ghost btn-sm" onclick="Coach.quick('How do I stop procrastinating and start studying?')">🚫 Beat procrastination</button>
        <button class="btn btn-ghost btn-sm" onclick="Coach.quick('Create a 5-question quiz on effective study habits')">📝 Quiz me</button>
        <button class="btn btn-ghost btn-sm" onclick="Coach.quick('Explain the Feynman Technique for learning')">🔬 Feynman Technique</button>
        <button class="btn btn-ghost btn-sm" onclick="Coach.quick('What should I eat and drink to improve focus while studying?')">🍎 Brain food tips</button>
      </div>
    </div>`;
  }

  return { showPage };
})();

// Global nav function
function showPage(name) { Router.showPage(name); }
