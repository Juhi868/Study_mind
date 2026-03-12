/* ============================================================
   state.js — Global application state
   ============================================================ */

const State = {
  tasks: [
    { id:1, title:'Math Assignment',    subject:'Math',    due:'2025-12-20', priority:'high', done:false },
    { id:2, title:'Physics Lab Report', subject:'Physics', due:'2025-12-22', priority:'med',  done:false },
    { id:3, title:'English Essay Draft',subject:'English', due:'2025-12-27', priority:'low',  done:true  }
  ],
  taskIdCounter: 4,

  timer: {
    interval:    null,
    running:     false,
    totalSec:    25 * 60,
    remainSec:   25 * 60,
    isBreak:     false,
    focusMin:    25,
    breakMin:    5,
    modeLabel:   'FOCUS',
    sessionsCompleted: 0,
    log: []
  },

  study: {
    todayMinutes: 0,
    todayTasks:   0
  },

  chatHistory: []
};
