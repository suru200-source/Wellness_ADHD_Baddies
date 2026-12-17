# Daylight iOS starter

This workspace contains the Daylight planner web app and a Capacitor iOS project setup. It keeps the existing static site files as the source; `npm run build` creates the bundled web files in `dist/` for the iOS app.

## Build on a Mac

Current Capacitor requires Node.js 22+ and iOS builds require macOS with Xcode and its command line tools. This workspace currently has Node 12 and runs on Windows, so do the iOS build steps on a Mac.

1. Copy this project folder to your Mac (AirDrop, iCloud Drive, or a private Git repository).
2. Install Node.js 22+, then run `npm install` in this folder.
3. Run `npm run build`.
4. Run `npm run ios:add` once to generate the Xcode project.
5. Run `npm run ios:sync`, then `npm run ios:open`.
6. In Xcode, choose your Apple Developer team under **Signing & Capabilities**, set the bundle ID if needed, then run on your iPhone.
7. When ready, create an App Store Connect app record, archive in Xcode, upload the archive, and submit it for review.

After changing web files, run `npm run ios:sync` before opening the project in Xcode.

## App Store readiness work still needed

This starter packages the current app UI and offline web behavior. It is not a finished App Store submission yet. Before review, build and validate native value such as scheduled iOS notifications with permission controls, and a clear subscription flow only if paid features are implemented. Add a real support URL, privacy policy, screenshots, app icon assets, and accurate App Privacy disclosures. The mood and cycle information is sensitive personal data: keep collection minimal, explain storage and deletion clearly, and do not send it to analytics or advertising services without a well-considered consent design. The existing records are stored in browser local storage on the device; this starter does not sync them across devices.

For monetization, start with a free tier and a plainly described optional subscription (for example, additional routines, richer analytics, or backup/sync). Digital features sold inside the iOS app generally need Apple in-app purchase. Do not show a paywall until the purchase and restore flow is implemented and tested.


