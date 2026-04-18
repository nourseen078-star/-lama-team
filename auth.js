
const AUTH_STORAGE_KEY = 'asirGuideAuth';
const DEMO_CREDENTIALS = {
  email: 'admin@asirguide.com',
  password: 'Asir@123'
};

function getAuthUser(){
  try {
    return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

function setAuthUser(user){
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

function clearAuthUser(){
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

function injectAuthNav(){
  const nav = document.getElementById('mainNav');
  if(!nav || nav.dataset.authReady === 'true') return;
  nav.dataset.authReady = 'true';

  const currentFile = location.pathname.split('/').pop() || 'index.html';
  const user = getAuthUser();
  const staticLoginLinks = [...nav.querySelectorAll('a[href="login.html"]')];

  if(user){
    staticLoginLinks.forEach(link => link.remove());

    const chip = document.createElement('span');
    chip.className = 'user-chip';
    chip.textContent = `مرحبًا، ${user.name}`;

    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.className = 'btn logout-btn';
    logoutBtn.textContent = 'تسجيل خروج';
    logoutBtn.addEventListener('click', () => {
      clearAuthUser();
      location.href = 'login.html';
    });

    nav.appendChild(chip);
    nav.appendChild(logoutBtn);
  } else if(staticLoginLinks.length) {
    staticLoginLinks[0].classList.toggle('active', currentFile === 'login.html');
    staticLoginLinks.slice(1).forEach(link => link.remove());
  } else {
    const loginLink = document.createElement('a');
    loginLink.href = 'login.html';
    loginLink.textContent = 'تسجيل الدخول';
    if(currentFile === 'login.html') loginLink.classList.add('active');
    nav.appendChild(loginLink);
  }
}

function validateEmail(value){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function setupLoginForm(){
  const form = document.getElementById('loginForm');
  if(!form) return;

  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const messageBox = document.getElementById('formMessage');
  const passwordToggle = document.getElementById('togglePassword');

  const setFieldError = (inputId, message='') => {
    const error = document.querySelector(`[data-error-for="${inputId}"]`);
    if(!error) return;
    error.textContent = message;
    error.classList.toggle('show', Boolean(message));
  };

  const setFormMessage = (message, type='error') => {
    messageBox.textContent = message;
    messageBox.className = `form-message show ${type}`;
  };

  const clearFormMessage = () => {
    messageBox.textContent = '';
    messageBox.className = 'form-message';
  };

  const validateForm = () => {
    let ok = true;
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    setFieldError('email');
    setFieldError('password');
    clearFormMessage();

    if(!email){
      setFieldError('email', 'من فضلك أدخل البريد الإلكتروني.');
      ok = false;
    } else if(!validateEmail(email)){
      setFieldError('email', 'صيغة البريد الإلكتروني غير صحيحة.');
      ok = false;
    }

    if(!password){
      setFieldError('password', 'من فضلك أدخل كلمة المرور.');
      ok = false;
    } else if(password.length < 6){
      setFieldError('password', 'كلمة المرور يجب ألا تقل عن 6 أحرف.');
      ok = false;
    }

    return ok;
  };

  passwordToggle?.addEventListener('click', () => {
    const hidden = passwordInput.type === 'password';
    passwordInput.type = hidden ? 'text' : 'password';
    passwordToggle.textContent = hidden ? 'إخفاء' : 'إظهار';
  });

  [emailInput, passwordInput].forEach(input => {
    input.addEventListener('input', () => {
      setFieldError(input.id);
      clearFormMessage();
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    if(!validateForm()) return;

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value.trim();

    if(email !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password){
      setFormMessage('بيانات الدخول غير صحيحة. جرّب البريد وكلمة المرور التجريبيين الموضحين بالصفحة.', 'error');
      return;
    }

    setAuthUser({
      name: 'مستخدم عسير',
      email,
      loggedAt: new Date().toISOString()
    });

    setFormMessage('تم تسجيل الدخول بنجاح. سيتم تحويلك إلى الصفحة الرئيسية.', 'success');
    setTimeout(() => {
      location.href = 'index.html';
    }, 900);
  });
}
