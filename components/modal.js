(function(){
  const style=`
    .lnk-modal-backdrop{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:var(--z-modal-backdrop);display:none;}
    .lnk-modal{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:var(--color-surface);border-radius:var(--radius-lg);box-shadow:var(--shadow-md);z-index:var(--z-modal);padding:var(--space-lg);display:none;}
    .lnk-modal-close{position:absolute;top:var(--space-sm);right:var(--space-sm);background:none;border:none;cursor:pointer;}
  `;
  const styleEl=document.createElement('style');styleEl.textContent=style;document.head.appendChild(styleEl);
  const backdrop=document.createElement('div');backdrop.className='lnk-modal-backdrop';
  const modal=document.createElement('div');modal.className='lnk-modal';
  const closeBtn=document.createElement('button');closeBtn.className='lnk-modal-close';closeBtn.setAttribute('aria-label','Close');closeBtn.innerHTML='&times;';
  closeBtn.addEventListener('click',()=>Modal.close());
  modal.appendChild(closeBtn);
  const content=document.createElement('div');modal.appendChild(content);
  backdrop.appendChild(modal);document.body.appendChild(backdrop);
  const Modal={
    open(contentHTML){content.innerHTML=contentHTML;backdrop.style.display='block';modal.style.display='block';closeBtn.focus();},
    close(){backdrop.style.display='none';modal.style.display='none';}
  };
  window.LINAKAN=window.LINAKAN||{};window.LINAKAN.components=window.LINAKAN.components||{};window.LINAKAN.components.Modal=Modal;
})();