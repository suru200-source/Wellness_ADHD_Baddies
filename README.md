# Daylight — ADHD daily planner
If you or anyone arround you suffers with adhd and battles with planning, scheduling and doing activities try this application
A gentle routines and goals planner with a mobile-first interface, local planner data, and optional Supabase authentication.

## Build

Requires Node.js 20 or newer.

1. Run `npm install`.
2. Run `npm run build` to create the static site in `dist/`.

## Configuration

The browser uses a Supabase project URL and publishable key in `auth-config.js`. Publishable keys are intended for browser apps; never put a Supabase secret or service_role key, Google OAuth client secret, or SMS provider credentials in this repository. Configure private provider credentials in Supabase.

Planner entries are currently stored in browser local storage and do not sync between devices.

## Files

The repository contains the Daylight app source, authentication modules, PWA shell, setup notes, and Capacitor configuration. Generated deployment snapshots and intermediate version copies are omitted.
