(()=>{
  document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
    const source=document.getElementById(b.dataset.copy);if(!source)return;
    let ok=false;
    try{if(navigator.clipboard){await navigator.clipboard.writeText(source.textContent);ok=true}}catch{}
    if(!ok){const t=document.createElement('textarea');t.value=source.textContent;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove()}
    b.textContent=ok?'Copied':'Select text';document.getElementById('copy-status').textContent=ok?'Command copied.':'Copy unavailable; select command text.';
    setTimeout(()=>b.textContent='Copy',1500);
  }));
})();
