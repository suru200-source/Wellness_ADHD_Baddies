# Daylight architecture

The app uses ES modules and a feature-based MVC boundary for authentication:

- `models/AuthModel.js` owns Supabase session and provider calls.
- `views/AuthView.js` owns the auth screen DOM, rendering and UI events.
- `controllers/AuthController.js` coordinates form state, validation, session flow and navigation.
- `boot-v4.js` creates the controller and exposes the profile-to-auth navigation hook.

The daily planner is currently a legacy single module in `app.js` (copied as `app-v4.js` for this deployment). It contains its current planner state, rendering and event handlers; it is a candidate for the same MVC extraction in a follow-up. Auth is now separated so the account flow can be maintained without embedding provider logic in page markup.

