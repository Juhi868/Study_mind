/* ============================================================
   coach.js — AI Study Coach chat module
   ============================================================ */

const COACH_SYSTEM = 'You are StudyMind AI, an expert, encouraging study coach for students. Be concise (under 150 words), practical, and warm. Use simple formatting. Help with study strategies, motivation, concept explanations, quiz generation, and time management.';

function renderCoachPage() {
  document.getElementById('page-coach').innerHTML = `
    <div class="page-header">
      <div class="page-title">AI Study <span>Coach</span></div>
      <div class="page-sub">Your personal AI tutor — ask anything about studying, learning strategies, or motivation</div>
    </div>
    <div class="card" style="max-width:800px">
      <div class="card-title">💬 Chat with your AI Coach</div>
      <div class="chat-messages" id="chat-messages">
        <div class="msg msg-ai">👋 Hi! I'm your AI Study Coach. I can help with study strategies, explain concepts, create quizzes, or keep you motivated. What do you need help with today?</div>
      </div>
      <div class="chat-input-row">
        <input type="text" id="chat-input" placeholder="Ask anything... e.g. 'How do I memorize formulas faster?'" onkeydown="if(event.key==='Enter') sendChat()">
        <button class="btn btn-primary" onclick="sendChat()">Send ↗</button>
      </div>
      <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px">
        <button class="btn btn-ghost" style="font-size:11px" onclick="quickChat('Give me a 5-minute motivation boost')">⚡ Motivate me</button>
        <button class="btn btn-ghost" style="font-size:11px" onclick="quickChat('What are the best memorization techniques?')">🧠 Memory tips</button>
        <button class="btn btn-ghost" style="font-size:11px" onclick="quickChat('How do I avoid procrastination while studying?')">🚫 Beat procrastination</button>
        <button class="btn btn-ghost" style="font-size:11px" onclick="quickChat('Create a quick quiz on study techniques')">📝 Quiz me</button>
      </div>
    </div>
  `;
}

function sendChat() {
  const input = document.getElementById('chat-input');
  const msg   = input.value.trim();
  if (!msg) return;
  input.value = '';
  quickChat(msg);
}

async function quickChat(msg) {
  const container = document.getElementById('chat-messages');
  container.innerHTML += `<div class="msg msg-user">${msg}</div>`;
  container.innerHTML += `<div class="msg msg-ai" id="ai-typing"><div class="ai-thinking"><div class="spinner"></div> Thinking...</div></div>`;
  container.scrollTop = container.scrollHeight;

  State.chatHistory.push({ role: 'user', content: msg });

  try {
    const reply = await callClaudeWithHistory(State.chatHistory, COACH_SYSTEM);
    State.chatHistory.push({ role: 'assistant', content: reply });
    const typing = document.getElementById('ai-typing');
    if (typing) { typing.textContent = reply; typing.removeAttribute('id'); }
  } catch(e) {
    const typing = document.getElementById('ai-typing');
    if (typing) { typing.textContent = 'Connection error. Please try again.'; typing.removeAttribute('id'); }
  }
  container.scrollTop = container.scrollHeight;
}
