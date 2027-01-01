(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('appearance-enabled');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const themeKey = 'portfolio:theme';
  const paletteKey = 'portfolio:palette';
  const modes = ['system','light','dark'];
  let mode = 'system', palette = 'ink', menu, button;
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
  function apply() {
    const theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    root.dataset.theme = theme; root.dataset.palette = palette; root.dataset.appearance = mode;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = palette === 'ink' ? (theme === 'dark' ? '#0b1118' : '#ffffff') : (theme === 'dark' ? '#0c0c0d' : '#ffffff');
    const toggle = document.getElementById('palette-toggle');
    if (toggle) {
      const label = palette === 'ink' ? 'Blue Ink' : 'Original';
      toggle.title = 'Color palette: ' + label + '. Switch to ' + (palette === 'ink' ? 'Original' : 'Blue Ink');
      toggle.setAttribute('aria-label', toggle.title);
    }
    if (button) { button.title = 'Theme: '+mode; button.setAttribute('aria-label',button.title); }
    if (menu) menu.querySelectorAll('[data-theme-choice]').forEach(x=>x.setAttribute('aria-checked',String(x.dataset.themeChoice===mode)));
  }
  function sync() {
    const saved=read(themeKey) ?? read('uncopy:appearance');
    mode=modes.includes(saved)?saved:'system'; palette=read(paletteKey)==='original'?'original':'ink'; apply();
  }
  sync();
  function normalizeArrows() {
    document.querySelectorAll('a,button').forEach(el => {
      const internal=el.tagName==='A' && new URL(el.href,location.href).origin===location.origin;
      if(internal){el.removeAttribute('target');el.querySelectorAll('svg.external-arrow,svg.link-arrow').forEach(icon=>{icon.querySelector('path')?.setAttribute('d','M2 6h8M6 2l4 4-4 4')});}
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let node, matches = [];
      while ((node = walker.nextNode())) if (node.nodeValue.includes('↗')) matches.push(node);
      for (node of matches) {
        const fragment = document.createDocumentFragment(), parts = node.nodeValue.split(/↗\uFE0F?/);
        parts.forEach((part,i)=>{ if(part) fragment.append(document.createTextNode(part)); if(i<parts.length-1){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','external-arrow');svg.setAttribute('viewBox','0 0 12 12');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.5');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',internal?'M2 6h8M6 2l4 4-4 4':'M2 10 10 2M2 2h8v8');svg.append(path);fragment.append(svg);}});
        node.replaceWith(fragment);
      }
    });
  }
  function setupThemeMenu() {
    button=document.getElementById('appearance');menu=document.getElementById('theme-options');
    if(!button||!menu)return;
    const options=[...menu.querySelectorAll('[data-theme-choice]')];
    function close(restore=false){menu.hidden=true;button.setAttribute('aria-expanded','false');if(restore)button.focus()}
    function open(){menu.hidden=false;button.setAttribute('aria-expanded','true');(options.find(x=>x.dataset.themeChoice===mode)||options[0]).focus()}
    button.addEventListener('click',()=>menu.hidden?open():close(true));
    button.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}});
    for(const option of options){option.addEventListener('click',()=>{mode=option.dataset.themeChoice;save(themeKey,mode);apply();close(true)})}
    menu.addEventListener('keydown',e=>{let i=options.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Home'||e.key==='End'){e.preventDefault();i=e.key==='Home'?0:e.key==='End'?options.length-1:(i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length;options[i].focus()}else if(e.key==='Escape'){e.preventDefault();close(true)}else if(e.key==='Tab'){close(true)}});
    document.addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!button.contains(e.target))close(false)});
  }
  function simplifyFooters() {
    document.querySelectorAll('.editorial-footer .footer-row').forEach(row=>{
      row.querySelector('.footer-links')?.remove();
      if(!row.querySelector('.footer-meta')){
        const note=document.createElement('span');
        note.className='footer-meta';
        note.textContent='Mathematics · Software · Personal journal';
        row.append(note);
      }
    });
  }
  function chooseArticleSection(items, threshold, atBottom) {
    if(!items.length)return null;
    if(atBottom)return items[items.length-1];
    let current=items[0];
    for(const entry of items){if(entry.section.getBoundingClientRect().top<=threshold)current=entry;else break}
    return current;
  }
  function setupArticleContents() {
    const toc=document.querySelector('.blog-toc');
    const prose=document.querySelector('.blog-prose');
    if(!toc||!prose)return;
    const items=[...toc.querySelectorAll('a[href^="#"]')].map(a=>({a,section:document.getElementById(a.hash.slice(1))})).filter(x=>x.section);
    if(!items.length)return;
    let active=null,pending=false;
    const desktop=matchMedia('(min-width: 851px)');
    function update(){
      pending=false;
      const threshold=Math.max(72,Math.min(innerHeight*.28,220));
      const atBottom=Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-4;
      const next=chooseArticleSection(items,threshold,atBottom);
      if(next===active)return;
      active=next;
      items.forEach(item=>{if(item===active)item.a.setAttribute('aria-current','location');else item.a.removeAttribute('aria-current')});
      if(active&&desktop.matches&&toc.scrollHeight>toc.clientHeight){
        const bounds=toc.getBoundingClientRect(),link=active.a.getBoundingClientRect();
        if(link.top<bounds.top+12)toc.scrollTop+=link.top-bounds.top-12;
        else if(link.bottom>bounds.bottom-12)toc.scrollTop+=link.bottom-bounds.bottom+12;
      }
    }
    function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
    addEventListener('scroll',schedule,{passive:true});
    addEventListener('resize',schedule);addEventListener('hashchange',schedule);addEventListener('pageshow',schedule);addEventListener('load',schedule);
    toc.querySelector('details')?.addEventListener('toggle',schedule);
    if('ResizeObserver' in window)new ResizeObserver(schedule).observe(prose);
    if(document.fonts?.ready)document.fonts.ready.then(schedule);
    update();
  }
  function updateNavigation() {
    document.querySelectorAll('.site-header.editorial-header nav').forEach(nav=>{ if(nav.querySelector('a[href="/blog/"]'))return; const link=document.createElement('a');link.href='/blog/';link.textContent='Blog';const github=[...nav.querySelectorAll('a')].find(a=>a.textContent.trim()==='GitHub');nav.insertBefore(link,github||null); });
    function updateHeader(){const path=location.pathname;if(path==='/'&&location.hash==='#projects'){location.replace('/projects/');return;}
      document.querySelectorAll('.site-header nav a').forEach(link=>{const target=new URL(link.href,location.href);if(target.origin!==location.origin)return;link.removeAttribute('aria-current');if(target.pathname==='/blog/'&&path.startsWith('/blog/'))link.setAttribute('aria-current',path==='/blog/'?'page':'location');else if(target.pathname==='/research/'&&path.startsWith('/research/'))link.setAttribute('aria-current',path==='/research/'?'page':'location');else if(target.pathname==='/projects/'&&(path==='/projects/'||/^\/(uncopy|tensor-geometry|quotum|adelica)\//.test(path)))link.setAttribute('aria-current',path==='/projects/'?'page':'location')});
    }
    updateHeader();addEventListener('hashchange',updateHeader);addEventListener('pageshow',updateHeader);
    const groups=[...document.querySelectorAll('.programme-index')].map(nav=>({nav,items:[...nav.querySelectorAll('a[href^="#"]')].map(a=>({a,section:document.getElementById(a.hash.slice(1))})).filter(x=>x.section)}));
    let pending=false;
    function update(){pending=false;for(const {nav,items} of groups){let current=null;const rect=nav.getBoundingClientRect();const offset=Math.max(180,rect.bottom+40);const threshold=Math.min(offset,innerHeight*.35);for(const x of items){if(x.section.getBoundingClientRect().top<=threshold)current=x}if(items.length&&Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-4)current=items.at(-1);for(const x of items){if(x===current)x.a.setAttribute('aria-current','location');else x.a.removeAttribute('aria-current')}}}
    function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('hashchange',schedule);update();
  }
  addEventListener('DOMContentLoaded',()=>{setupThemeMenu();const toggle=document.getElementById('palette-toggle');if(toggle)toggle.addEventListener('click',()=>{palette=palette==='ink'?'original':'ink';save(paletteKey,palette);apply()});apply();simplifyFooters();updateNavigation();setupArticleContents();normalizeArrows()});
  addEventListener('storage',sync);addEventListener('pageshow',sync);system.addEventListener('change',apply);
})();
