import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../auth-config.js';

export class AuthModel {
  constructor() {
    this.client = null;
    this.connectionError = false;
  }

  get connected() { return Boolean(this.client); }
  async initialize() {
    if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return false;
    try {
      const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
      this.client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      return true;
    } catch {
      this.connectionError = true;
      return false;
    }
  }
  getSession() { return this.client.auth.getSession(); }
  onAuthStateChange(callback) { return this.client.auth.onAuthStateChange(callback); }
  signUp(email, password) {
    return this.client.auth.signUp({ email, password, options: { emailRedirectTo: location.origin } });
  }
  signIn(email, password) { return this.client.auth.signInWithPassword({ email, password }); }
  signInWithGoogle() {
    return this.client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin } });
  }
  sendPhoneCode(phone) { return this.client.auth.signInWithOtp({ phone }); }
  verifyPhoneCode(phone, token) { return this.client.auth.verifyOtp({ phone, token, type: 'sms' }); }
  sendPasswordReset(email) {
    return this.client.auth.resetPasswordForEmail(email, { redirectTo: location.origin });
  }
  updatePassword(password) { return this.client.auth.updateUser({ password }); }
  signOut() { return this.client.auth.signOut(); }
}

