# MED Library

The home page for all the apps, by Warodom Phaenthong, M.D. It has the same pages as the Google Site and
can be installed as an app (PWA). No build step: the files are published as they are.

Live at <https://warodom-md.github.io/>. Keep this repository's name: offline use of the other apps works only from the
root address, because a service worker covers only the addresses below its own.

- `apps.js`: the site map. Add, rename, move or remove an app here; the menu, home page and offline saving follow.
- `install.js`, `tools/install-pages.js`: the pages of single apps at their own addresses, which icons installed earlier open (single apps are no longer offered for install). For each app in
  `MED.installable` (`apps.js`) the tool writes the page the installed icon opens (`cardio/warfarin.html`, live at `/cardio/warfarin`)
  and its manifest and icons (`install/`). That page shows `index.html` starting with the app, so addresses in `index.html` and `hub.js`
  begin with `/`. Each app, and the library (`/index.html`), claims only its own address: Chrome refuses to install an app inside the
  address range of an installed one. Keep the page of an app that moves to another group: installed icons still open it.
- Donate, feedback, language and dark mode are in the top bar. While an app is open there, `hub.js` hides the app's own buttons
  and presses the last two itself. It finds them by their labels ("Support this ...", "Send feedback ...", "Dark mode", "ไทย" / "EN"), so keep such labels in a new app.
- `tint-install.js`: gives each app's title header the colour of its topic (`MED.tints`) and its icon (`icons.js`). For a new
  app, or a new colour or icon: `node tint-install.js <app.html> app=<slug>`, also in its source shell; add the slug to `LAYOUT` first.
- `library.js`, `library-install.js`: people reach the apps only inside the library. Each app carries this script, which sends its own address
  (`/Warfarin_Guide/warfarin-planner.html`) to its page here. For a new app: `node library-install.js <app.html> path=cardio/warfarin`, also in its source shell.
- `MED.log` in `apps.js` is the version number and update log of the library, shown at the bottom of the home page. Installed apps
  find a new version by the date of the files on the site, not by this number.
- `details.js`: the day each app's content last changed (a dot, "Updated", on the home page for 7 days), the month it was last checked against its sources
  ("Sources checked" under the app's version number, N/A without one) and its size. `node tools/collect.js` writes it from the live apps.
  Each app holds its own dates, in its `<head>` and in its source shell if it has one. Change them there, together with the app's content:
  `<meta name="medlib" content="updated=2026-12-24; checked=2026-12">`. Change `checked` only after a real check. A new app needs this line too.
- `.github/workflows/collect.yml` runs the tool every morning and opens a pull request when something changed.
- `MED.tries` in `apps.js` are the examples under the empty search box. Recent searches are kept on the device only.
- Google Analytics is loaded by `hub.js` only after the visitor taps Allow in the bar at the bottom (`#ask`); the answer is `medlib-count` on the device,
  and the Privacy page has the button to change it.
- Google Analytics gets one name per app (`hub.js`): views, and the events `favorite_add`, `favorite_remove`, `app_install` and
  `app_install_iphone` (the first opening from a Home Screen icon, as iPhone and iPad report no install). Each view and event also says
  “Installed app” or “Browser” (`content_group`, the Content group choice in the Pages report). Nothing typed in an app is sent.
- `drugs.js`: which apps include each drug, for the search. `node tools/collect.js` writes it too; the drug names it looks for are in
  `tools/drug-index.js`.
- `privacy.js`: the words of the Privacy page (`#/privacy`), English and Thai. Update it and its date when the site or an app starts to collect,
  store or send something else, or when the retention period in Google Analytics changes.
- `icons.js`: one line icon per app. An app without one shows its emoji from `apps.js`.
- `hub.css`, `hub.js`: the page itself, in the Bedside UI style of the Adult Bronchodilator Device Guide (English and Thai, light and dark).
- `apps/`: four apps that existed only as code pasted into the Google Site.
- `assets/support-qr.jpg`: the PromptPay QR code, the same image as the Donate button in the other apps.
- `sitemap.xml`: the pages Google is told about, the home page and the library page of each app that is not marked beta (`/cardio/warfarin`, with the top bar). `node tools/install-pages.js` writes it from `apps.js`.
- `google2f7f4fa18b610c17.html`: Google's proof of who owns the site. Keep it, or Search Console loses access.
- `tools/check.js`: the checks GitHub runs on each pull request (`.github/workflows/checks.yml`): the lists in `apps.js`, links, every app opened
  on a phone and a computer without errors or sideways scrolling, and again offline. The pull request shows pass or fail; its Details page lists
  what to fix. By hand: `node tools/check.js`. It does not read the medical content.
- `.github/workflows/app-checks.yml`: the same checks for one app, run by the app's own repository before it is published. That repository has a
  short `.github/workflows/checks.yml` that calls this one, with the command of the app's own tests if it has any.
- `sw.js`: offline support. The network comes first; the saved copy is used when it fails or takes over 5 seconds.

Page addresses match the Google Site: `/chest/bronchodilator` is `#/chest/bronchodilator`.
Genogram Maker (GENETICS) and the DM, DLD and Thyroid guides (ENDOCRINE) have moved to new groups; their old addresses still open them.
