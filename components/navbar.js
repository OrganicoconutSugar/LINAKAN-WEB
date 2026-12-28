(function(){
  const template=`<nav class="lnk-navbar" role="navigation" aria-label="Main navigation">
    <div class="lnk-brand">LINAKAN</div>
    <ul class="lnk-actions">
      <li><button class="lnk-login" aria-label="Login">Login</button></li>
      <li><button class="lnk-role" aria-label="Switch role">Switch Role</button></li>
    </ul>
  </nav>`;
  function create({currentRole, onLoginClick, onRoleSwitch}){
    const el=document.createElement('div');
    el.innerHTML=template;
    const nav=el.firstElementChild;
    const loginBtn=nav.querySelector('.lnk-login');
    const roleBtn=nav.querySelector('.lnk-role');
    loginBtn.addEventListener('click',onLoginClick);
    roleBtn.addEventListener('click',onRoleSwitch);
    roleBtn.textContent=currentRole||'Role';
    return nav;
  }
  window.LINAKAN=window.LINAKAN||{};window.LINAKAN.components=window.LINAKAN.components||{};window.LINAKAN.components.Navbar={create};
})();