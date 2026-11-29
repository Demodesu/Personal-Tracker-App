# Daily Tracker

A personal food, workout, money and body-weight tracker that runs entirely in the browser.

- 🆓 **Completely free.** No ads, no subscriptions, no in-app purchases.
- 🙈 **No data collection.** No accounts, no tracking, no analytics. Nothing you log is ever sent anywhere; it stays in your own browser on your own device.
- ✈️ **Works offline.** After the first visit it opens without internet, and it can be added to the home screen like an app.
- 💾 Save / restore your data as a `.json` file, and export to Excel or CSV.
- 🧮 Body & calorie calculator (BMI, body fat, BMR, daily calories, protein) based on published formulas, with references in the app.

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

## Disclaimer
This app is a personal logging tool, provided as is, without any warranty. Use it at your own risk.

- **Not medical advice.** Calorie, BMI, body-fat, BMR and protein numbers are estimates from published population formulas and can be off by 10–20% or more for an individual. They are not a diagnosis or a treatment plan. Talk to a doctor or registered dietitian before big changes to your diet or exercise, especially if you have a health condition, are pregnant or breastfeeding, are under 18, or have a history of disordered eating.
- **Exercise safely.** Training suggestions and logged weights are your own choices; stop if something hurts and get qualified advice when in doubt. The author is not responsible for injuries.
- **Not financial advice.** The money tracker only adds up what you enter.
- **Your data is your responsibility.** It is stored only on your device; save a copy regularly. The author is not responsible for lost data.

## License
[MIT](LICENSE) © 2026 Demodesu. You're free to use, copy and change it, as long as the copyright notice is kept.

## How it was made
The ideas, features and design direction are my own: what to track, how logging should feel (quick "+" sheets, dated entries,
a Money Manager-style money view), the stats I wanted, offline use without an app store, and the Save / "not saved" warning.

The code was implemented with [Claude Code](https://claude.com/claude-code), Anthropic's AI coding assistant,
working from those ideas and my feedback.
