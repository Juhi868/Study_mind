/* ============================================================
   app.js — App entry point: init all pages on DOMContentLoaded
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Render all page HTML into their placeholder divs
  renderDashboard();
  renderSchedulePage();
  renderTasksPage();
  renderPomodoroPage();
  renderAnalyticsPage();
  renderCoachPage();
});
