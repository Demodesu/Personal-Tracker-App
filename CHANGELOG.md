# Changelog

All notable changes to Daily Tracker. The version is also shown at the bottom of the app (tap it for "What's new").

## 1.14.0 · 2026-12-15 · Ignore list
- Exercise list: tap 🚫 next to an exercise to ignore it. It leaves the list right away and the next most-rested exercise takes its place (Undo if it was a mistake).
- Ignore list (link under the exercise list): see everything you have ignored, take exercises off with Remove, or add any exercise, your own or a common one, with the same dropdown as when logging. Ignored exercises keep their logs and PRs, can still be logged any time, and stay ignored when you rename them.

## 1.13.0 · 2026-12-15 · Rep PRs
- More reps is a PR too: a set counts as a personal record if it is heavier than ever, or has more reps than any earlier set at that weight or heavier (e.g. 80 kg × 7 after 80 kg × 5 and 85 kg × 3). For bodyweight exercises like pull-ups, more reps than ever.
- Rep PRs get a 🏆 Rep PR badge on Today, a "New rep PR: 7 reps at 80 kg (+2 reps)!" message when you save, and show up in Recent PRs, PR history ("more reps", "+2 reps"), PR counts and stats.

## 1.12.0 · 2026-12-15 · Exercise list, recommended eats & more foods
- PR table: tap a column title (Exercise, Heaviest, Est. 1RM, Gain) to sort by it, tap again to flip the order. Or use the Sort chips, which add Last done and Sessions. A new Gain column shows how far your heaviest set is above your first.
- Exercise list for today (PRs tab): the 5 exercises you have rested longest, one per body part first. If you have fewer than 5 exercises, it adds common ones you have not done yet for the body parts you have rested longest. Tap one to log it with your last sets, reps and weight; today's done ones get a tick.
- Recommended eats (Today): with calories left, healthy ideas that fit, e.g. "123 kcal are available. If you're hungry, have 1 Cavendish banana (roughly 100–120 g peeled) for 95–114 calories!" Protein-rich ideas come first when you still need protein. "+ Log" adds it as a snack; "Other ideas" shows more; Hide it if you don't want it.
- More foods: the food search now also covers 2,854 UK foods (McCance and Widdowson's CoFID 2021) and 1,587 Australian foods (FSANZ Australian Food Composition Database, Release 3), next to the 5,287 USDA foods: 9,728 in all. Each result shows its source (🇺🇸 USDA, 🇬🇧 UK, 🇦🇺 AUS), and entries and exports remember it.

## 1.11.0 · 2026-12-05 · Food dropdown
- Typing a food name shows a dropdown of matching foods: My foods first, then foods you've logged before (one per name, with how often you've had it and your last calories and protein). Picking one fills them in.
- Words can be in any order and match anywhere in the name ("rice chick" finds Chicken rice).
- Fixed: pressing Escape to close a dropdown also closed the whole sheet.

## 1.10.0 · 2026-12-04 · Exercise dropdown & rename
- Typing an exercise name shows a dropdown: your own exercises first (with your last session), then common exercises. Picking one fills in your last sets, reps and weight.
- Rename an exercise everywhere (from its PR page, or "Rename everywhere" when editing an entry). Renaming to a name you already use merges the two, and Undo puts it back.
- PRs stay PRs: a lighter session (deload, injury) is no longer shown as a drop. Progress is your best compared with your first, and Today only calls out going up.
- Better muscle-group guesses for common exercises (e.g. rear delt fly is Shoulders).

## 1.9.0 · 2026-12-02 · Energy balance since you started
- Energy balance adds a "Since you started" total: your deficit or surplus over every logged day since your first food log, what it adds up to in body weight, and what your scale actually did.
- It says how many days you logged out of all days, since unlogged days are left out of the totals.
- The note under Energy balance now says whether your steps and exercise are added (the "log it" setting) or already covered by your activity level.
- Faster day-by-day totals for long histories.

## 1.8.0 · 2026-12-02 · Goal by target & date
- Calculator goal: a slider for any weekly pace, instead of a few fixed steps.
- Or set a target body fat % (or weight) and a date: the app works out the target weight (keeping your lean mass), the weekly pace you need and your calories.
- If a date would need losing more than about 1% of your weight a week (or gaining more than 0.5%), the target uses the safer pace and tells you when that gets you there.
- Shows when you'd reach your target at a steady 0.5–1% a week, and warns about very low body-fat targets.

## 1.7.0 · 2026-12-01 · Energy balance
- Energy balance on Today: calories out minus eaten, your deficit or surplus for the day and the last 7 days, and roughly what it means in body weight (7,700 kcal ≈ 1 kg).
- A short tip under each page title says what the page is for; hide it with ×, bring them back in Settings.
- Double-tapping no longer zooms the page (pinch-to-zoom still works).
- Save on iPhone makes one file, always called tracker-data.json: save it to the same folder and tap Replace to keep a single up-to-date copy. It no longer creates an extra text file.

## 1.6.0 · 2026-12-01 · PRs tab
- New PRs tab: a table of every exercise with its heaviest set, estimated 1-rep max and progress since you started; search, filter by muscle group and sort (recent, strongest, A–Z).
- Recent PRs at the top, with how much each one improved.
- Tap an exercise for its rep maxes (best weight for 1, 3, 5, 8, 10 and 12 reps), a 1-rep-max chart and its full PR history, then log it again in one tap (last session filled in).

## 1.5.0 · 2026-11-29 · Today: food & exercise together
- New Today tab: calories eaten and burned, meals, steps and exercise on one page (Food and Workout tabs merged; 4 tabs instead of 5).
- The + button opens a quick-add menu: Food, Exercise, Steps, Weight, Money or a saved meal, plus one-tap "add again" for recent foods and exercises.
- "Your usual …" chips on Today add the foods you often eat at this time of day in one tap.
- One search box in Add food finds My foods, recent foods and USDA foods together, ready to type straight away.
- "Add + next" keeps the sheet open to log several foods or exercises in a row.
- Shorter exercise sheet (compact muscle group row) and a "Getting started" checklist for new users.

## 1.4.0 · 2026-11-29 · USDA food search
- Search 5,287 everyday foods from USDA FoodData Central (survey foods, FNDDS 2021–2023) when adding food.
- Pick a portion (1 cup, 1 slice, 1 banana… or grams) and how many; calories and protein are worked out from the USDA values per 100 g.
- Can't find a food? Enter it yourself and tick "Save to My foods"; a USDA food can be saved to My foods too.
- Food entries remember their USDA food and portion; Excel/CSV export adds portion and FDC ID columns.

## 1.3.0 · 2026-11-29 · Full 2024 Compendium
- All 1,111 activities from the 2024 Adult Compendium of Physical Activities, with their Compendium codes and MET values (Herrmann et al., 2024).
- Searchable activity picker with categories, favourites ★, recently used and common activities (replaces the short dropdown).
- Weight training calories estimated automatically: the matching Compendium code (02054, 02052, 02050 or 02056) and time from your sets and rest.
- Settings: rest between sets and an on/off switch for the weight-training estimate. My activities lets you browse and star the whole Compendium.
- Excel/CSV export includes each workout's activity and Compendium code.

## 1.2.1 · 2026-11-29 · New icon
- New app icon: a flexed arm holding cash. The artwork is in `icon.svg`.

## 1.2.0 · 2026-11-29 · Exercise calories, My foods & shortcuts
- Calories burned: log steps (ACSM walking equation) and calories for workouts, from Compendium MET values, your own saved activities (kcal per minute × minutes) or a number you type.
- Food ring shows burned calories. New setting: "Log it (auto-sedentary)" adds each day's exercise to that day's goal (100% or 50%), or keep a fixed activity multiplier.
- My foods: save foods with calories per serving, build recipes from ingredients and portions, then log by servings with calories worked out for you.
- Copy a whole day of food or a workout from any recent day; saved meals and workout routines (routines start from your latest weights).
- Steps and calories-burned card in workout stats; steps, burned calories and servings in Excel/CSV export.
- Calculator shows the steps and activity formulas worked with your numbers, with new APA references.

## 1.1.0 · 2026-11-29 · Calculator, fixes & about
- Body & calorie calculator: BMI, body fat (measured, US Navy tape method or BMI-based), BMR (Mifflin–St Jeor / Katch–McArdle), maintenance calories, daily target and protein.
- "How it's calculated": every formula typeset, then worked through with your own numbers, with APA citations and a full APA reference list (also in the README).
- The calorie target uses your measured maintenance from your own logs when you have enough data.
- Buttons and icons are centred properly on iPhone; the date title stays centred when "Today" shows.
- About section: free, no ads, no data collection, works offline. Disclaimer and MIT license added.
- Version number at the bottom of the app, a "What's new" list, and a notice after updating.
- Safer loading: a bug can never make the app start empty over your saved data.

## 1.0.0 · 2026-11-29 · First public release
- Install from the web: add to home screen on iPhone or Android, works offline.
- Save / Save as with a red "not saved" warning bar and a "Where's my data" screen.
- Excel (.xlsx) and CSV export with data-type and date-range choices.
- Custom money categories with emoji; muscle groups for exercises.
- Stats trends: 7-day averages, spending pace vs last month, strength progress (estimated 1-rep max), consistency heat map, maintenance calories from your logs.
- Undo after deleting, "same as yesterday" meals and "repeat last workout".

## 0.9.0 · 2026-11-29 · Redesign
- Modern look with smooth transitions and dark mode.
- Food with "+" per meal, workouts with sets, reps and weight, Money Manager-style money tab, and a weight tracker with graphs.
- Full stats for every tracker by week, month, year or all time.

## 0.1.0 · 2026-11-29 · First version
- Single offline HTML file to log calories, workouts and money, with simple stats and backups.
