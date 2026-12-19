# Pre-flight before "Submit for Review"

Each item here has caused a rejection, a failed upload or a broken first release.

## Build

- [ ] Device family matches what you support. An iPhone-only app with `TARGETED_DEVICE_FAMILY = 1,2` (some target presets add iPad) fails upload unless it supports all four orientations for iPad multitasking. Check `UIDeviceFamily` in the archived `Info.plist`.
- [ ] Release build uses the store bundle ID, App Group and entitlements. Read them from the signed app: `codesign -d --entitlements - --xml Payload/App.app | plutil -p -`.
- [ ] CloudKit apps: the exported build shows `icloud-container-environment = Production`.
- [ ] Note any SDK deadline warning from the upload (e.g. "must be built with the iOS 27 SDK starting …").
- [ ] The build has finished processing (`VALID`) and is attached to the version.

## Data and privacy

- [ ] App Privacy answers match what the build does. Data stored only in the user's own private iCloud, which the developer can't read, is not "collected".
- [ ] Privacy policy and support URLs return 200 and describe the current build (sync, new features, permissions).
- [ ] Every usage description string (location, photos, temporary precise location…) is true and translated.
- [ ] Listing copy matches the build. A description that says "never uploaded" next to a build that syncs is a mismatch.

## CloudKit

- [ ] Every record type the app writes exists in Development. Types are created on first write, so a type the test device never wrote (for example a photo attachment) is missing. Create it by hand or write one record.
- [ ] Deploy Schema Changes to Production. Without this, sync fails for App Review and for every user.

## Listing

- [ ] Required screenshot slot filled for every platform the build includes (iPhone, Apple Watch, iPad if supported).
- [ ] Assets are in the intended locale. The locale menu remembers the last one used.
- [ ] Promo text, description and keywords present for every locale; no leftover old claims.
- [ ] Review notes explain hidden entry points, background modes, sync and permissions; demo account if login is required.
- [ ] Review contact phone and email filled.
- [ ] Pricing and availability set; regions that need extra paperwork (for example mainland China) are excluded until it exists.
- [ ] Age rating questionnaire answered.

## After submitting

- [ ] Status reads Waiting for Review (`asc versions list --app <id>` or the page).
- [ ] Tell the user what happens next and how long review usually takes.
