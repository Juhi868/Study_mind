/* ============================================================
   tasks.js — Task & Deadline Manager
   ============================================================ */

function renderTasksPage() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDate = tomorrow.toISOString().split('T')[0];

  document.getElementById('page-tasks').innerHTML = `
    <div class="page-header">
      <div class="page-title">Task <span>Manager</span></div>
      <div class="page-sub">Manage deadlines, prioritize work, track completion</div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Add New Task</div>
        <div class="form-group"><label>Task Title</label>
          <input type="text" id="task-title" placeholder="e.g. Complete Physics Chapter 5"></div>
        <div class="form-group"><label>Subject</label>
          <input type="text" id="task-subject" placeholder="e.g. Physics"></div>
        <div class="form-group"><label>Due Date</label>
          <input type="date" id="task-due" value="${defaultDate}"></div>
        <div class="form-group"><label>Priority</label>
          <select id="task-priority">
            <option value="high">🔴 High Priority</option>
            <option value="med">🟡 Medium Priority</option>
            <option value="low">🟢 Low Priority</option>
          </select></div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-primary" onclick="addTask()">+ Add Task</button>
          <button class="btn btn-ghost" onclick="prioritizeWithAI()">🤖 AI Prioritize</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Active Tasks</div>
        <div id="task-list"></div>
        <div id="ai-priority-output" style="display:none" class="ai-response"></div>
      </div>
    </div>
  `;
  renderTaskList();
}

function renderTaskList() {
  const list = document.getElementById('task-list');
  if (!list) return;

  const sorted = [...State.tasks].sort((a, b) => {
    const po = { high: 0, med: 1, low: 2 };
    return a.done - b.done || po[a.priority] - po[b.priority];
  });

  list.innerHTML = sorted.map(t => `
    <div class="task-item ${t.done ? 'completed' : ''}">
      <div class="task-check ${t.done ? 'done' : ''}" onclick="toggleTask(${t.id})">${t.done ? '✓' : ''}</div>
      <div class="priority-dot p-${t.priority}"></div>
      <div style="flex:1">
        <div class="task-title">${t.title}</div>
        <div class="task-due">${t.subject} · Due: ${t.due}</div>
      </div>
      <button class="btn btn-danger" style="padding:4px 8px;font-size:10px" onclick="deleteTask(${t.id})">✕</button>
    </div>
  `).join('');

  updateStats();
}

function addTask() {
  const title    = document.getElementById('task-title').value.trim();
  const subject  = document.getElementById('task-subject').value.trim();
  const due      = document.getElementById('task-due').value;
  const priority = document.getElementById('task-priority').value;

  if (!title) { showToast('Please enter a task title!'); return; }

  State.tasks.push({
    id: State.taskIdCounter++,
    title,
    subject: subject || 'General',
    due: due || 'No deadline',
    priority,
    done: false
  });

  document.getElementById('task-title').value   = '';
  document.getElementById('task-subject').value = '';
  renderTaskList();
  showToast('Task added! ✅');
}

function toggleTask(id) {
  const t = State.tasks.find(t => t.id === id);
  if (t) { t.done = !t.done; if (t.done) State.study.todayTasks++; }
  renderTaskList();
}

function deleteTask(id) {
  State.tasks = State.tasks.filter(t => t.id !== id);
  renderTaskList();
}

async function prioritizeWithAI() {
  const out = document.getElementById('ai-priority-output');
  out.style.display = 'block';
  out.innerHTML = '<div class="ai-thinking"><div class="spinner"></div> AI analyzing your tasks...</div>';

  const taskList = State.tasks
    .filter(t => !t.done)
    .map(t => `- ${t.title} (${t.subject}, due: ${t.due}, priority: ${t.priority})`)
    .join('\n');

  if (!taskList) { out.textContent = 'No pending tasks to analyze!'; return; }

  const prompt = `As a study coach, analyze these student tasks and give a smart prioritization recommendation in under 100 words:\n${taskList}\n\nSuggest which to tackle first and why, using a practical, encouraging tone.`;
  try {
    out.textContent = await callClaude(prompt);
  } catch(e) {
    out.textContent = 'Focus on high priority items first, especially those due soonest!';
  }
}
