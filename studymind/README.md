# StudyMind AI — File Structure

```
studymind/
├── index.html              ← Main HTML shell (sidebar + page containers)
│
├── css/
│   ├── base.css            ← CSS variables, reset, body, inputs
│   ├── layout.css          ← App shell, sidebar, main, grid, nav
│   ├── components.css      ← Cards, buttons, tasks, schedule, timer, charts, chat
│   └── animations.css      ← All @keyframe animations (fadeIn, spin, pulse, slideUp)
│
├── js/
│   ├── api.js              ← Claude API wrapper (callClaude, callClaudeWithHistory)
│   ├── state.js            ← Global app state (tasks, timer, study stats, chat history)
│   ├── ui.js               ← Shared UI helpers (showPage, showToast, updateStats)
│   ├── dashboard.js        ← Dashboard page render + AI daily insight
│   ├── schedule.js         ← AI schedule generator page
│   ├── tasks.js            ← Task manager (add, toggle, delete, AI prioritize)
│   ├── pomodoro.js         ← Pomodoro/focus timer logic + AI focus tips
│   ├── analytics.js        ← Analytics charts + AI performance analysis
│   ├── coach.js            ← AI coach chat module
│   └── app.js              ← Entry point — initializes all pages on load
│
└── README.md               ← This file
```

## Modules
| Module | Files |
|--------|-------|
| AI Schedule Generator | `schedule.js` |
| Task & Deadline Manager | `tasks.js` |
| Productivity Tracking | `pomodoro.js`, `state.js` |
| Smart Reminders | `dashboard.js`, `ui.js` |
| Performance Analytics | `analytics.js` |
| AI Coach Chat | `coach.js`, `api.js` |

## How to Run
Open `index.html` in any modern browser. No build step required.
