const demoLogin = get('login-dialog');
const demoForm = get('login-form');
const demoPassword = get('login-password');
const loginOut = get('login-out');
const loginVisibility = get('login-visibility');
const workspace = get('conteudo');

function setPasswordVisibility(visible) {
  demoPassword.type = visible ? 'text' : 'password';
  loginVisibility.textContent = visible ? 'Ocultar senha' : 'Mostrar senha';
  loginVisibility.setAttribute('aria-pressed', String(visible));
}

loginVisibility.addEventListener('click', () => setPasswordVisibility(demoPassword.type === 'password'));
demoForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!demoForm.reportValidity()) return;
  demoForm.reset();
  setPasswordVisibility(false);
  demoLogin.hidden = true;
  workspace.hidden = false;
  loginOut.hidden = false;
  get('a11y-toggle').hidden = false;
  const activeTab = document.querySelector('[role="tab"][aria-selected="true"]');
  activeTab.focus();
});

loginOut.addEventListener('click', () => {
  location.replace('app.html');
});
