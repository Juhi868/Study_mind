/* ============================================================
   schedule.js — AI Schedule Generator page
   ============================================================ */

function renderSchedulePage() {
  document.getElementById('page-schedule').innerHTML = `
    <div class="page-header">
      <div class="page-title">AI <span>Schedule</span> Generator</div>
      <div class="page-sub">Tell the AI about your subjects and it builds your perfect study plan</div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Your Study Profile</div>
        <div class="form-group"><label>Subjects (comma-separated)</label>
          <input type="text" id="subjects" placeholder="Math, Physics, English, Chemistry" value="Math, Physics, English"></div>
        <div class="form-group"><label>Available Hours Per Day</label>
          <input type="number" id="hours-per-day" value="6" min="1" max="16"></div>
        <div class="form-group"><label>Exam / Deadline (Optional)</label>
          <input type="text" id="exam-date" placeholder="e.g. Finals in 2 weeks"></div>
        <div class="form-group"><label>Study Style Preference</label>
          <select id="study-style">
            <option value="pomodoro">Pomodoro (25/5 breaks)</option>
            <option value="deep work">Deep Work (90 min blocks)</option>
            <option value="spaced">Spaced Repetition</option>
            <option value="balanced">Balanced Mix</option>
          </select></div>
        <div class="form-group"><label>Any struggles or priorities?</label>
          <textarea id="struggles" placeholder="e.g. I struggle with calculus and need more time for it..."></textarea></div>
        <button class="btn btn-primary" id="gen-schedule-btn" onclick="generateSchedule()">🗓 Generate My AI Schedule</button>
      </div>
      <div class="card">
        <div class="card-title">Generated Schedule</div>
        <div id="schedule-output">
          <div style="color:var(--text-muted);font-size:13px;text-align:center;padding:40px 0">Your personalized schedule will appear here after generation...</div>
        </div>
      </div>
    </div>
  `;
}

async function generateSchedule() {
  const btn = document.getElementById('gen-schedule-btn');
  const out = document.getElementById('schedule-output');
  const subjects  = document.getElementById('subjects').value;
  const hours     = document.getElementById('hours-per-day').value;
  const examDate  = document.getElementById('exam-date').value;
  const style     = document.getElementById('study-style').value;
  const struggles = document.getElementById('struggles').value;

  if (!subjects.trim()) { showToast('Please enter your subjects first!'); return; }

  btn.disabled = true;
  out.innerHTML = '<div class="ai-thinking"><div class="spinner"></div> Building your personalized schedule...</div>';

  const prompt = `Create a detailed daily study schedule for a student with these parameters:
- Subjects: ${subjects}
- Available hours per day: ${hours} hours
- Exam/deadline: ${examDate || 'No specific deadline'}
- Preferred study style: ${style}
- Struggles/priorities: ${struggles || 'None specified'}

Format as a clear hour-by-hour schedule. Use EXACTLY this format per block:
[TIME] | [SUBJECT] | [ACTIVITY] | [DURATION]

Example:
09:00 | Mathematics | Calculus Problem Sets | 90 min
10:30 | Break | Short walk + snack | 15 min

Include strategic breaks. Add 2-3 brief tips at the end tailored to their style. Keep total under 400 words.`;

  try {
    const text = await callClaude(prompt, 'You are an expert academic scheduler. Create practical, realistic schedules.');
    renderScheduleOutput(text);
  } catch(e) {
    out.innerHTML = '<div style="color:var(--danger)">Error generating schedule. Please try again.</div>';
  }
  btn.disabled = false;
}

function renderScheduleOutput(text) {
  const out = document.getElementById('schedule-output');
  const lines = text.split('\n').filter(l => l.trim());
  let html = '';
  let inTips = false;

  lines.forEach(line => {
    if (line.toLowerCase().includes('tip') || inTips) {
      inTips = true;
      if (line.trim()) html += `<div style="font-size:12px;color:var(--text-dim);margin:4px 0;padding-left:8px;border-left:2px solid var(--accent2)">${line}</div>`;
      return;
    }
    if (line.includes('|')) {
      const parts = line.split('|').map(p => p.trim());
      if (parts.length >= 3) {
        const isBreakBlock = parts[1].toLowerCase().includes('break');
        html += `<div class="schedule-block" style="${isBreakBlock ? 'opacity:0.6' : ''}">
          <div class="time-badge">${parts[0]}</div>
          <div>
            <div class="subject-name">${parts[1]}</div>
            <div class="subject-detail">${parts[2]}${parts[3] ? ' • ' + parts[3] : ''}</div>
          </div>
        </div>`;
      }
    } else if (line.trim()) {
      html += `<div style="font-size:12px;color:var(--text-dim);margin:6px 0">${line}</div>`;
    }
  });

  out.innerHTML = html || `<div class="ai-response">${text}</div>`;
}
