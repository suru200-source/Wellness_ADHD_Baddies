# Sign-in methods: email, Google, and phone

The app presents three account options through Supabase Auth: email/password, Google OAuth, and phone verification by SMS. The phone flow requests a one-time SMS code and verifies it; phone numbers should be entered with their country code (E.164 format, e.g. `+15551234567`).

## Required owner setup

1. Create a Supabase project and add its Project URL and **publishable** key to `auth-config.js`. Never put a `secret` or `service_role` key in browser code.
2. In Supabase Authentication → Providers, enable Email, Google, and Phone. Configure an SMS provider (such as Twilio) and its credentials in Supabase for phone codes.
3. For Google, create a Web application OAuth client in Google Auth Platform. Add `https://dark-cake-4f6f.surabhichaudhari100.workers.dev` as an authorized JavaScript origin. Add the exact callback URL shown in Supabase's Google provider settings as an authorized redirect URI. Enter Google client ID and secret in Supabase only.
4. In Supabase Authentication → URL Configuration, set the app URL above as the Site URL and add it to allowed redirect URLs.
5. Publish the static files and test each provider, email confirmation, password reset, and sign-out.

Google's client secret and SMS provider credentials belong only in Supabase settings. Never share them in chat or put them in client code. The planner currently stores user data in local browser storage, namespaced by Supabase user; it does not sync across devices or encrypt data at rest. Guest mode is device-only.

Indian phone entry accepts a local 10-digit mobile number (with or without a leading zero) and converts it to `+91` E.164 format for Supabase. Numbers entered with an international `+` country code are also accepted. Configure the Supabase SMS provider to support India and any required regional delivery settings.

