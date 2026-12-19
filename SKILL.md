---
name: shelf-ready
description: Take an iOS app from "build uploaded" to a finished App Store product page — product page header, search results asset, In-App Event media, screenshots for every required device (including iPhone Duo and Apple Watch), app previews, localized copy and the last pre-submission checks. Use when someone is preparing an App Store listing, making App Store screenshots or creative assets, asks for a "continuous" or panoramic screenshot set, wants a looping header video, or is about to submit for review. Also 上架、商店截图、产品页面顶部横幅、搜索结果素材、App 内活动、提交审核.
license: MIT
---

# shelf-ready

Most indie apps ship with the bare minimum: a few raw screenshots and nothing else. The product page now has more surfaces than that, and each one is a chance to be chosen. This skill builds all of them as one set, checks them against Apple's current specs, uploads them to the right slots and leaves the app ready to submit.

Work in this order. Each step has a gate; don't move on until it passes.

1. **Facts** — what the app is, who it's for, its one-line promise, its tone.
2. **Story** — one idea that runs through every asset.
3. **Real screens** — capture the app with believable data.
4. **Assets** — screenshots, header, search results, events, previews.
5. **Copy** — promo text, description, keywords, review notes, in every locale.
6. **Upload** — into the right slot, the right size, the right locale.
7. **Pre-flight** — the checks that get apps rejected or broken after release.

Current sizes and limits are in [references/specs.md](references/specs.md). Read it before making anything; Apple changes these, so when the App Store Connect upload area shows different sizes, trust the page and update the file.

## 1. Facts

Write down, from the app and the user, not from imagination:

- The promise in one sentence a stranger would understand.
- The three to six features that deliver it, in the order a person would meet them.
- The tone: what the app feels like (quiet, playful, technical, warm…). Take colors, type and any character or mascot from the app itself.
- Which devices it ships on (iPhone, iPad, Apple Watch, iPhone Duo appears for all iPhone apps) and which locales the listing has.
- What is true about data and privacy. Copy must match the build being submitted (for example, don't say "stays on your iPhone" if the build syncs to iCloud).

## 2. Story

Pick one visual idea that connects every asset, so the page reads as one piece rather than a pile of images. Good ideas come from the app's own world: a line, a path, a horizon, a page, a character walking through.

- **Continuous set.** For screenshots, design one long canvas (N × screenshot width) and cut it into N frames. Let one element cross every seam — a line, a horizon, a landscape — so swiping feels like moving through one scene. Never put text or a phone across a seam.
- Frame 1 carries the promise, not a feature list. The last frame closes the story.
- Each later frame: one headline (≤ 12 CJK characters or ~6 words), one short supporting line, one real screen.
- Headlines say what the person gets, in their words. Avoid feature names, "best", awards, prices, URLs and other platforms (Apple rejects these).
- Offer the user 2–3 written directions before rendering. Build only the chosen one.

Gate: the user agrees on the direction, or said "you decide" (then pick and say why).

## 3. Real screens

Screenshots must show the app in use. Capture from the simulator at native resolution with data that looks lived in.

- Generate demo data that matches reality: real street routes, real place names, plausible dates and numbers. For maps, routes from `MKDirections` look far better than random walks.
- Add debug-only launch arguments that open each screen directly (`-debugOpen journal`, a camera position…), so captures are repeatable. See [scripts/capture.sh](scripts/capture.sh).
- Set a clean status bar: `xcrun simctl status_bar <id> override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4`.
- Capture the largest required iPhone first, then each other device class you ship (Apple Watch faces with demo data, iPad if supported).
- Look at every capture. Fix overlapping UI, empty states, debug text and anything that says "test".

Gate: one good capture per planned frame, viewed at full size.

## 4. Assets

Render designs as HTML at exact pixel size with a headless browser, then crop. This keeps type sharp and makes every asset reproducible from source.

- Long canvas → frames: [scripts/slice.sh](scripts/slice.sh). Output PNG without alpha.
- Each device class needs its own layout, not a stretch. iPhone Duo is close to 1.4:1 portrait (2007×2853): put headline and text in a left column and the phone on the right.
- Device frames: draw a simple rounded body around the capture. Don't use Apple's device marketing images.
- **Product page header** and **search results** accept video. A slow, seamless 5–30 s loop beats a static image. Rules in [references/motion.md](references/motion.md); renderer in [scripts/render-frames.mjs](scripts/render-frames.mjs).
- Keep every key element inside the art safe area for each placement (in specs.md). Outside it is decoration that may be cropped.
- **Search results**: state what the app is at a glance and show real UI. People here are searching for something specific.
- **Header**: one clear idea for a first-time visitor. Brand and mood are fine here.
- **In-App Events** (if the app has timely moments): a 16:9 card and a 9:16 details page that share colors and type; leave room for the event badge.
- **App previews** (optional): real UI only, under 30 s, strong first seconds.

Gate: view every final file at 100% and as a strip in order; check text size at phone scale.

## 5. Copy

- Promo text (≤ 170 chars) can change without a new build; use it for the current hook.
- Description: open with the promise in plain words, then one short block per feature, matching the screenshot order. Close with the honest privacy line.
- Translate into every listing locale. Keep store limits per locale; check placeholders and counts.
- Review notes: how to reach every feature that needs a permission or a hidden entry point, what background modes do, how sync works, and that no login is needed (or provide a demo account).

## 6. Upload

App Store Connect is per locale and per device slot. Most upload mistakes are silent.

- **Check the locale selector before every upload.** It keeps the last locale you visited; uploading while it shows another language puts assets in that locale only.
- Upload screenshots in story order; confirm the counter (e.g. "7/10") and the order in the strip afterwards.
- Required iPhone slot is whatever "必填 / Required" shows (currently the medium Dynamic Island size); smaller sizes scale down from it. Apple Watch apps also need watch screenshots.
- Header and search assets live under "标题和搜索结果 / Header and Search Results"; videos process for a while before they preview.
- API keys with the Developer role can read but not edit metadata; editing needs App Manager or Admin. A logged-in browser session works as a fallback.
- Re-read everything through the API or the page after saving; don't trust a click.

## 7. Pre-flight

Run [references/preflight.md](references/preflight.md) before pressing submit. It covers the build (device family, orientations, SDK), privacy answers versus actual behavior, live privacy and support URLs, CloudKit schema deployed to production, and copy that matches the build.

## Hand-off

Report: the chosen direction and why; every asset with its file path and where it was uploaded (slot + locale); what was not made and why; anything that still needs the user (account roles, review contact, pricing).
