document.addEventListener('DOMContentLoaded', () => {
  PL.router.register('dashboard', el => PL.modules.dashboard.render(el));
  PL.router.register('items', el => PL.modules.items.render(el));
  PL.router.register('logs', el => PL.modules.logs.render(el));
  PL.router.register('settings', el => PL.modules.settings.render(el));
  PL.app.init();
});
