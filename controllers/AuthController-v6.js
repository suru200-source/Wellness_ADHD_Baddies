import { AuthModel } from '../models/AuthModel-v5.js';
import { AuthView } from '../views/AuthView-v5.js';

function toE164(phoneInput) {
  const value = phoneInput.trim();
  const digits = value.replace(/\D/g, '');
  if (value.startsWith('+')) return `+${digits}`;
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `+91${digits.slice(1)}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return '';
}

export class AuthController {
  constructor(model = new AuthModel(), view = new AuthView()) {
    this.model = model;
    this.view = view;
    this.mode = 'signup';
  }

  async start() {
    this.view.onMode(mode => this.setMode(mode));
    this.view.onSubmit(event => this.submit(event));
    this.view.onGoogle(() => this.googleSignIn());
    this.view.onPhoneOpen(() => this.view.showPhoneEntry(true));
    this.view.onEmailOpen(() => this.view.showPhoneEntry(false));
    this.view.onPhoneSend(() => this.sendPhoneCode());
    this.view.onPhoneVerify(() => this.verifyPhoneCode());
    this.view.onGuest(() => this.enter('guest'));
    this.view.onForgot(() => this.resetPassword());
    this.view.onOpenAuth(() => {
      document.querySelector('#profileDialog').close();
      this.view.showAuth('signup');
    });
    this.view.onSignOut(() => this.signOut());
    this.setMode('signup');

    await this.model.initialize();

    if (!this.model.connected) {
      this.view.showSetup(this.model.connectionError
        ? 'The secure sign-in service could not load. Check your connection and try again.'
        : 'Connect the account service and turn on your chosen provider to sign in securely.');
      this.view.setGuestLabel('Continue in prototype mode');
      this.view.say('Accounts are not active yet. You can explore the prototype on this device.', true);
      return;
    }

    try {
      const { data: { session } } = await this.model.getSession();
      if (session?.user) this.enter(session.user.id);
      this.model.onAuthStateChange((event, sessionNow) => {
        if (event === 'PASSWORD_RECOVERY') { this.view.showAuth('recovery'); return; }
        if (sessionNow?.user) this.enter(sessionNow.user.id);
        else if (event === 'SIGNED_OUT') location.reload();
      });
      this.view.hideGuest();
    } catch {
      this.view.showSetup('The account service could not be reached. Try again later or continue on this device.');
    }
  }

  setMode(mode) { this.mode = mode; this.view.mode = mode; this.view.showPhoneEntry(false); this.view.showAuth(mode); this.view.form.dataset.mode = mode; }

  enter(userId) {
    window.daylightUserStoragePrefix = userId === 'guest' ? '' : `user-${userId}-`;
    this.view.showAccount(userId);
    this.view.showApp();
    import('../app-v4.js');
  }

  async submit(event) {
    event.preventDefault();
    if (!this.model.connected) { this.view.say('Email sign-in will work after the secure account service is connected.', true); return; }
    const { email, password, confirmation } = this.view.getCredentials();
    this.view.setLoading(true);
    try {
      if ((this.mode === 'signup' || this.mode === 'recovery') && password !== confirmation) {
        this.view.say('Those passwords do not match. Please check them and try again.', true); return;
      }
      if (this.mode === 'recovery') {
        const { error } = await this.model.updatePassword(password);
        if (error) throw error;
        this.view.say('Your password is updated. Please sign in with the new password.');
        await this.model.signOut();
        return;
      }
      if (this.mode === 'signup') {
        const { data, error } = await this.model.signUp(email, password);
        if (error) throw error;
        if (data.session) this.enter(data.user.id);
        else this.view.say('Check your email for a confirmation link, then come back here to sign in.');
      } else {
        const { data, error } = await this.model.signIn(email, password);
        if (error) throw error;
        this.enter(data.user.id);
      }
    } catch (error) {
      this.view.say(error.message || 'We could not sign you in. Please try again.', true);
    } finally { this.view.setLoading(false); }
  }

  async googleSignIn() {
    if (!this.model.connected) { this.view.say('Google sign-in is ready to connect once the account service and Google provider are configured.', true); return; }
    try {
      const { error } = await this.model.signInWithGoogle();
      if (error) throw error;
    } catch (error) { this.view.say(error.message || 'Google sign-in could not start. Please try again.', true); }
  }

  async sendPhoneCode() {
    const { phone: enteredPhone } = this.view.getPhoneCredentials();
    const phone = toE164(enteredPhone);
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) { this.view.say('Enter a valid number with country code, or your 10-digit Indian mobile number.', true); return; }
    if (!this.model.connected) { this.view.say('Phone sign-in will work after the account service and SMS provider are configured.', true); return; }
    const button = document.querySelector('#phoneSend'); button.disabled = true;
    try {
      const { error } = await this.model.sendPhoneCode(phone);
      if (error) throw error;
      this.view.phoneCodeSent(); this.view.say('Your sign-in code is on its way by text.');
    } catch (error) { this.view.say(error.message || 'We could not send a code. Please try again.', true); }
    finally { button.disabled = false; }
  }

  async verifyPhoneCode() {
    const { phone: enteredPhone, token } = this.view.getPhoneCredentials();
    const phone = toE164(enteredPhone);
    if (!phone) { this.view.say('Enter the same valid phone number you used to request the code.', true); return; }
    if (!/^\d{6,8}$/.test(token)) { this.view.say('Enter the code from your text message.', true); return; }
    try {
      const { data, error } = await this.model.verifyPhoneCode(phone, token);
      if (error) throw error;
      if (data.user) this.enter(data.user.id);
    } catch (error) { this.view.say(error.message || 'That code could not be verified. Request a new one and try again.', true); }
  }

  async resetPassword() {
    const { email } = this.view.getCredentials();
    if (!this.model.connected) { this.view.say('Password reset will be available after the secure account service is connected.', true); return; }
    if (!email) { this.view.say('Enter your email address first, then choose Forgot password.', true); return; }
    const { error } = await this.model.sendPasswordReset(email);
    this.view.say(error ? error.message : 'If an account exists for that email, a reset link is on its way.', Boolean(error));
  }

  async signOut() { if (this.model.connected) await this.model.signOut(); location.reload(); }
}



