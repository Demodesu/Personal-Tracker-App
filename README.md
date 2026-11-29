# Daily Tracker

A personal food, workout, money and body-weight tracker that runs entirely in the browser.

- Works offline once opened; can be added to the home screen like an app.
- No account, no server: everything you log stays in your own browser on your own device.
- Save / restore your data as a `.json` file, and export to Excel or CSV.

## Install on iPhone
1. Open the GitHub Pages link in **Safari**.
2. Tap **Share → Add to Home Screen**.
3. Always open it from the home-screen icon (data saved there isn't cleared by Safari's cleanup of unused sites).

## Install on Android
Open the link in **Chrome** → menu (⋮) → **Add to Home screen** / **Install app**.

## Files
- `index.html`: the whole app
- `manifest.webmanifest`, icons: home-screen name and icon
- `sw.js`: offline cache (does not contain your data)

## How it was made
The ideas, features and design direction are my own: what to track, how logging should feel (quick "+" sheets, dated entries,
a Money Manager-style money view), the stats I wanted, offline use without an app store, and the Save / "not saved" warning.

The code was implemented with [Claude Code](https://claude.com/claude-code), Anthropic's AI coding assistant,
working from those ideas and my feedback.
