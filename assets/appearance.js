(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'portfolio:theme';
  const next = {system: 'light', light: 'dark', dark: 'system'};
  let mode = 'system';
  function apply() {
    const theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    root.dataset.theme = theme;
    root.dataset.appearance = mode;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#111111' : '#ffffff';
    const button = document.getElementById('appearance');
    if (!button) return;
    button.hidden = false;
    button.title = 'Theme: ' + mode + '. Switch to ' + next[mode] + ' mode';
    button.setAttribute('aria-label', button.title);
  }
  function sync() {
    try {
      const value = localStorage.getItem(key) ?? localStorage.getItem('uncopy:appearance');
      mode = Object.hasOwn(next, value) ? value : 'system';
    } catch { /* Keep this page's selection when storage is disabled. */ }
    apply();
  }
  sync();
  addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('appearance').addEventListener('click', () => {
      mode = next[mode];
      // Save system explicitly so a legacy uncopy preference cannot override it.
      try { localStorage.setItem(key, mode); } catch { /* Session only. */ }
      apply();
    });
  });
  addEventListener('storage', sync);
  addEventListener('pageshow', sync);
  system.addEventListener('change', apply);
})();
