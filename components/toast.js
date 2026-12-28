"use strict";
(() => {
  const style = `
    .lnk-toast {position: fixed; bottom: var(--space-lg); right: var(--space-lg); display: flex; flex-direction: column; gap: var(--space-sm); z-index: var(--z-tooltip);}
    .lnk-toast-item {background: var(--color-surface); border-left: 4px solid; padding: var(--space-sm) var(--space-md); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); animation: fadein var(--transition-fast) forwards;}
    .lnk-toast-success {border-color: var(--color-success);}
    .lnk-toast-error {border-color: var(--color-error);}
    .lnk-toast-info {border-color: var(--color-info);}
    @keyframes fadein {from {opacity:0;} to {opacity:1;}}
  `;
  const styleEl = document.createElement('style');
  styleEl.textContent = style;
  document.head.appendChild(styleEl);

  const container = document.createElement('div');
  container.className = 'lnk-toast';
  document.body.appendChild(container);

  function showToast(message, type = 'info', duration = 3000) {
    const item = document.createElement('div');
    item.className = `lnk-toast-item lnk-toast-${type}`;
    item.textContent = message;
    container.appendChild(item);
    setTimeout(() => container.removeChild(item), duration);
  }

  window.LINAKAN = window.LINAKAN || {};
  window.LINAKAN.components = window.LINAKAN.components || {};
  window.LINAKAN.components.Toast = { showToast };
})();