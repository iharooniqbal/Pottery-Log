const PL = window.PL || {}; PL.modules = PL.modules || {};
PL.modules.dashboard = {
  render(c) {
    const items = PL.storage.getItems();
    const logs = PL.storage.getLogs();
    c.innerHTML = `
      <div class="page-header"><h1>Dashboard</h1><p class="subtitle">Pottery Stamp Collection Manager Ceramics Tracker</p></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${items.length}</div><div class="stat-label">Pieces</div></div>
        <div class="stat-card"><div class="stat-value">${logs.length}</div><div class="stat-label">Firing Logs</div></div>
      </div>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-header"><h2>Pieces</h2><a href="#items" class="text-link">Manage</a></div>
          <div class="panel-body">${items.length === 0 ? '<div class="empty-state"><p>No entries yet.</p><button class="btn btn-primary btn-sm" id="ls">Load sample</button></div>' :
            '<ul class="mini-plant-list">' + items.slice(0,6).map(i => '<li><strong>' + PL.utils.escapeHtml(i.name) + '</strong><span class="muted">' + PL.utils.escapeHtml(i.category||'') + '</span></li>').join('') + '</ul>'}</div></section>
        <section class="panel"><div class="panel-header"><h2>Recent Firing Logs</h2><a href="#logs" class="text-link">All</a></div>
          <div class="panel-body">${logs.length === 0 ? '<p class="muted">No logs yet.</p>' :
            '<ul class="task-list">' + logs.slice().reverse().slice(0,5).map(l => '<li class="task-item"><div class="task-info"><div class="task-title">' + PL.utils.escapeHtml(l.title) + '</div><div class="task-meta">' + PL.utils.formatDate(l.date) + '</div></div></li>').join('') + '</ul>'}</div></section>
      </div>`;
    c.querySelector('#ls')?.addEventListener('click', () => PL.app.loadSample());
  }
};
window.PL = PL;
