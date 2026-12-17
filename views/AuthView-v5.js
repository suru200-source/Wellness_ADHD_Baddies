export class AuthView {
  constructor() {
    this.gate = document.querySelector('#authGate');
    this.form = document.querySelector('#authForm');
    this.message = document.querySelector('#authMessage');
    this.setup = document.querySelector('#authSetup');
    this.submit = document.querySelector('#authSubmit');
  }

  onMode(callback) { document.querySelectorAll('[data-auth-mode]').forEach(button => button.addEventListener('click', () => callback(button.dataset.authMode))); }
  onSubmit(callback) { this.form.addEventListener('submit', callback); }
  onGoogle(callback) { document.querySelector('#googleSignIn').addEventListener('click', callback); }
  onPhoneSend(callback) { document.querySelector('#phoneSend').addEventListener('click', callback); }
  onPhoneVerify(callback) { document.querySelector('#phoneVerify').addEventListener('click', callback); }
  onPhoneOpen(callback) { document.querySelector('#phoneOpen').addEventListener('click', callback); }
  onEmailOpen(callback) { document.querySelector('#emailOpen').addEventListener('click', callback); }
  onGuest(callback) { document.querySelector('#guestMode').addEventListener('click', callback); }
  onForgot(callback) { document.querySelector('#forgotPassword').addEventListener('click', callback); }
  onOpenAuth(callback) { document.querySelector('#openAuth').addEventListener('click', callback); }
  onSignOut(callback) { document.querySelector('#signOut').addEventListener('click', callback); }

  setMode(mode) {
    this.form.reset();
    document.querySelector('.auth-tabs').hidden = mode === 'recovery';
    document.querySelectorAll('[data-auth-mode]').forEach(button => button.classList.toggle('active', button.dataset.authMode === mode));
    this.form.elements.password.autocomplete = mode === 'login' ? 'current-password' : 'new-password';
    this.form.elements.confirmPassword.disabled = mode === 'login';
    document.querySelector('#confirmPasswordLabel').hidden = mode === 'login';
    document.querySelector('#passwordLabel').textContent = mode === 'recovery' ? 'New password' : 'Password';
    this.submit.innerHTML = mode === 'signup' ? 'Create my account <span>→</span>' : mode === 'recovery' ? 'Save new password <span>→</span>' : 'Sign in <span>→</span>';
    document.querySelector('#forgotPassword').hidden = mode !== 'login';
    this.say(mode === 'signup' ? 'Use a unique password with at least 10 characters.' : mode === 'recovery' ? 'Choose a new password you have not used here before.' : 'Welcome back. Sign in to your private space.');
  }

  say(text, error = false) {
    this.message.textContent = text;
    this.message.classList.toggle('error', error);
  }

  showSetup(text) { this.setup.textContent = text; this.setup.hidden = false; }
  setGuestLabel(text) { document.querySelector('#guestMode').textContent = text; }
  hideGuest() { document.querySelector('#guestMode').hidden = true; }
  setLoading(loading) { this.submit.disabled = loading; }
  showAuth(mode = 'signup') { this.gate.hidden = false; this.setMode(mode); }
  showApp() { this.gate.hidden = true; }
  showAccount(userId) {
    document.querySelector('#signOut').hidden = userId === 'guest';
    document.querySelector('#openAuth').hidden = userId !== 'guest';
    document.querySelector('#accountStatus').textContent = userId === 'guest' ? 'Using this device only' : 'Signed in to your private space';
  }
  getCredentials() {
    return { email: this.form.elements.email.value.trim(), password: this.form.elements.password.value, confirmation: this.form.elements.confirmPassword.value };
  }
  getPhoneCredentials() { return { phone: document.querySelector('#phoneNumber').value.trim(), token: document.querySelector('#phoneCode').value.trim() }; }
  showPhoneEntry(show) {
    this.form.hidden = show;
    document.querySelector('#phoneAuthForm').hidden = !show;
    document.querySelector('#emailOpen').hidden = !show;
    document.querySelector('#phoneOpen').hidden = show;
    document.querySelector('.email-divider').hidden = show;
    document.querySelector('#forgotPassword').hidden = show || this.form.dataset.mode !== 'login';
    document.querySelector('#phoneCodeLabel').hidden = true;
    document.querySelector('#phoneVerify').hidden = true;
    document.querySelector('#phoneSend').hidden = false;
    if (!show) this.form.dataset.mode = this.mode || 'signup';
  }
  phoneCodeSent() {
    document.querySelector('#phoneCodeLabel').hidden = false;
    document.querySelector('#phoneVerify').hidden = false;
    document.querySelector('#phoneSend').hidden = true;
    document.querySelector('#phoneCode').focus();
  }
}

