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
  function normalizeArrows() {
    // Use one monochrome icon, not the emoji presentation of U+2197.
    document.querySelectorAll('a,button').forEach(el => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let node, matches = [];
      while ((node = walker.nextNode())) if (node.nodeValue.includes('↗')) matches.push(node);
      for (node of matches) {
        const fragment = document.createDocumentFragment(), parts = node.nodeValue.split(/↗\uFE0F?/);
        parts.forEach((part,i)=>{ if(part) fragment.append(document.createTextNode(part)); if(i<parts.length-1){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','external-arrow');svg.setAttribute('viewBox','0 0 12 12');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.5');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d','M2 10 10 2M2 2h8v8');svg.append(path);fragment.append(svg);}});
        node.replaceWith(fragment);
      }
    });
  }
  function updateNavigation() {
    function updateHeader(){const path = location.pathname;
    document.querySelectorAll('.site-header nav a').forEach(link=>{
      const target = new URL(link.href, location.href);
      if(target.origin !== location.origin) return;
      link.removeAttribute('aria-current');
      if(target.pathname === '/research/' && path.startsWith('/research/')) link.setAttribute('aria-current',path==='/research/'?'page':'location');
      else if(target.pathname === '/' && target.hash === '#projects' && (/^\/(uncopy|tensor-geometry|quotum)\//.test(path) || path==='/' && location.hash==='#projects')) link.setAttribute('aria-current','location');
    });}
    updateHeader();addEventListener('hashchange',updateHeader);addEventListener('pageshow',updateHeader);
    const groups = [...document.querySelectorAll('.programme-index')].map(nav=>[...nav.querySelectorAll('a[href^="#"]')].map(a=>({a,section:document.getElementById(a.hash.slice(1))})).filter(x=>x.section));
    let pending = false;
    function update(){pending=false;for(const group of groups){let current=null;for(const x of group){if(x.section.getBoundingClientRect().top<=Math.min(180,innerHeight*.28))current=x;}for(const x of group){if(x===current)x.a.setAttribute('aria-current','location');else x.a.removeAttribute('aria-current');}}}
    function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('hashchange',schedule);update();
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
    updateNavigation();
    normalizeArrows();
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
