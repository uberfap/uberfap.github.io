(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'portfolio:theme';
  const paletteKey = 'portfolio:palette';
  let palette = 'ink';
  const next = {system: 'light', light: 'dark', dark: 'system'};
  let mode = 'system';
  function apply() {
    const theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    root.dataset.theme = theme;
    root.dataset.palette = palette;
    root.dataset.appearance = mode;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = palette === 'ink' ? (theme === 'dark' ? '#10151d' : '#f7f8fb') : (theme === 'dark' ? '#111111' : '#ffffff');
    const paletteButton = document.getElementById('palette-toggle');
    if (paletteButton) { const label = palette === 'ink' ? 'Blue Ink' : 'Original'; paletteButton.querySelector('.palette-label').textContent = label; paletteButton.title = 'Palette: ' + label + '. Switch to ' + (palette === 'ink' ? 'Original' : 'Blue Ink'); paletteButton.setAttribute('aria-label',paletteButton.title); paletteButton.setAttribute('aria-pressed',String(palette === 'ink')); }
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
      palette = localStorage.getItem(paletteKey) === 'original' ? 'original' : 'ink';
    } catch { /* Keep this page's selection when storage is disabled. */ }
    apply();
  }
  sync();
  addEventListener('DOMContentLoaded', () => {
    const appearance = document.getElementById('appearance');
    if (!appearance) return;
    const toggle = document.createElement('button');
    toggle.type='button'; toggle.id='palette-toggle'; toggle.innerHTML='<span class="palette-dot" aria-hidden="true"></span><span class="palette-label">Blue Ink</span>';
    appearance.before(toggle);
    toggle.addEventListener('click',()=>{palette=palette==='ink'?'original':'ink';try{localStorage.setItem(paletteKey,palette)}catch{}apply()});
    apply();
    appearance.addEventListener('click', () => {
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
