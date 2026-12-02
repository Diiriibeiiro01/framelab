const sessionKey = 'framelab-demo-session';
const loginForm = document.getElementById('login-form');

function hasDemoSession() {
  try {
    return sessionStorage.getItem(sessionKey) === 'active';
  } catch {
    return false;
  }
}

if (loginForm) {
  const login = document.getElementById('login-dialog');
  const home = document.getElementById('project-home');
  const password = document.getElementById('login-password');
  const visibility = document.getElementById('login-visibility');

  function syncHome() {
    const signedIn = hasDemoSession();
    login.hidden = signedIn;
    home.hidden = !signedIn;
  }

  function showPassword(visible) {
    password.type = visible ? 'text' : 'password';
    visibility.textContent = visible ? 'Ocultar senha' : 'Mostrar senha';
    visibility.setAttribute('aria-pressed', String(visible));
  }

  visibility.addEventListener('click', () => showPassword(password.type === 'password'));
  loginForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;
    try {
      sessionStorage.setItem(sessionKey, 'active');
    } catch {
      document.getElementById('demo-session-error').textContent = 'Permita o armazenamento de sessão neste navegador para continuar.';
      return;
    }
    loginForm.reset();
    showPassword(false);
    syncHome();
    home.querySelector('.presentation-cta').focus();
  });
  window.addEventListener('pageshow', syncHome);
  syncHome();
} else {
  const workspace = document.getElementById('conteudo');
  const logout = document.getElementById('login-out');
  const accessibility = document.getElementById('a11y-toggle');

  function syncTools() {
    const signedIn = hasDemoSession();
    workspace.hidden = !signedIn;
    logout.hidden = !signedIn;
    accessibility.hidden = !signedIn;
    if (!signedIn) location.replace('index.html');
  }

  logout.addEventListener('click', () => {
    sessionStorage.removeItem(sessionKey);
    syncTools();
  });
  window.addEventListener('pageshow', syncTools);
  syncTools();
}
