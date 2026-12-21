(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'portfolio:theme';
  let preference;
  function read() {
    try {
      const value = localStorage.getItem(key) ?? localStorage.getItem('uncopy:appearance');
      return ['light', 'dark'].includes(value) ? value : null;
    } catch { return preference; }
  }
  function apply() {
    const theme = preference || (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#111111' : '#ffffff';
    const button = document.querySelector('#appearance');
    if (!button) return;
    button.hidden = false;
    button.title = 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode';
    button.setAttribute('aria-label', button.title);
  }
  function sync() { preference = read(); apply(); }
  sync();
  addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('appearance').addEventListener('click', () => {
      preference = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(key, preference); } catch { /* This page still works. */ }
      apply();
    });
  });
  addEventListener('storage', sync);
  addEventListener('pageshow', sync);
  system.addEventListener('change', apply);
})();
