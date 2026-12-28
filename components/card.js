(function(){
  const style=`
    .lnk-card{background:var(--color-surface);border-radius:var(--radius-md);box-shadow:var(--shadow-sm);padding:var(--space-md);}
    .lnk-card-header{font-weight:var(--font-weight-medium);margin-bottom:var(--space-sm);}
    .lnk-card-body{margin-bottom:var(--space-sm);}
    .lnk-card-footer{font-size:var(--font-size-sm);color:var(--color-text-muted);}
  `;
  const styleEl=document.createElement('style');styleEl.textContent=style;document.head.appendChild(styleEl);
  function create({header='',body='',footer=''}){
    const el=document.createElement('div');el.className='lnk-card';
    if(header){const h=document.createElement('div');h.className='lnk-card-header';h.innerHTML=header;el.appendChild(h);}
    if(body){const b=document.createElement('div');b.className='lnk-card-body';b.innerHTML=body;el.appendChild(b);}
    if(footer){const f=document.createElement('div');f.className='lnk-card-footer';f.innerHTML=footer;el.appendChild(f);}
    return el;
  }
  window.LINAKAN=window.LINAKAN||{};window.LINAKAN.components=window.LINAKAN.components||{};window.LINAKAN.components.Card={create};
})();