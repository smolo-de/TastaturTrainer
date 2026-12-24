# ⌨️ TastaturTrainer – the touch typing adventure

🇩🇪 [Deutsche Fassung](README.md)

## ▶ [Start now in the browser: smolo-de.github.io/TastaturTrainer](https://smolo-de.github.io/TastaturTrainer/)

| Way | How to start | Where are the results stored? |
|---|---|---|
| 🌐 **In the browser**<br>the easiest way, for example for schools | Open **[smolo-de.github.io/TastaturTrainer](https://smolo-de.github.io/TastaturTrainer/)** and you are done. Optionally, in Edge or Chrome choose ⋯ → *Apps* → *Install this site as an app*: the app then gets its own window and also runs offline. No admin rights are needed. | in the browser of the Windows user |
| 🖥️ **Desktop app** | **[⬇ Download TastaturTrainer.exe](https://github.com/smolo-de/TastaturTrainer/releases/latest/download/TastaturTrainer.exe)** and double-click it. A single file, no installation, no admin rights. | in `TastaturTrainer-Daten.json` right next to the EXE (if the folder is read-only: `%APPDATA%\TastaturTrainer\`) |
| 📄 **HTML version** | Unpack the **[⬇ ZIP from the latest release](https://github.com/smolo-de/TastaturTrainer/releases/latest)** and open `index.html`. Works without internet, also from a network drive. | in the browser of the Windows user |

**↺ Reset:** There is a button at the top of the app, protected by a small sum for parents and teachers. It deletes the progress of one profile or everything. With the EXE you can also delete `TastaturTrainer-Daten.json` while the app is closed.

---

A learning game for children: it teaches **touch typing with all ten fingers**, step by step, with explanations, rounds, stars, levels, badges and mini games. The app runs entirely **locally**. Nothing has to be installed, no admin rights are needed, and no data is sent to the internet.

> [!WARNING]
> **Disclaimer:** TastaturTrainer is a **“vibe coding” app** that was built with the help of **Claude** (AI assistant by Anthropic). It is provided **as is, without any warranty or guarantee** of correctness, functionality, fitness for a particular purpose or security. Use it at your own risk. Licensed under the [MIT License](LICENSE).

## For schools: which way is best?

- **Easiest:** share the link, for example in the school portal, in a learning platform or as a bookmark. It needs no installation, no rights and no IT approval, and it works on every PC, Chromebook or tablet with a keyboard.
- **Privacy:** The app sends nothing. There are no cookies, no tracking and no external fonts or services. When the page loads, GitHub (USA) sees the IP address for technical reasons, as with any website. To avoid that, put the content of `dist/site` (or of the ZIP) on your **own school server**. These are only static files; no server logic is needed.
- **EXE on school PCs:** Some schools block programs from user folders (AppLocker, SmartScreen). IT then has to approve the EXE, most easily by its checksum (`TastaturTrainer.exe.sha256`) or, once the EXE is signed, by its publisher. See [SIGNING.md](SIGNING.md).
- **Shared computers:** Each child creates their own profile in the app. If user profiles are deleted at sign-out, browser results are lost. In that case use the EXE on a network drive or USB stick (the results are in the file next to it) or *Settings → For parents → Backup*.

## Your own home server (Docker, Unraid)

To store the profiles centrally, so that every device in the home network sees the same children and the same progress, start TastaturTrainer as a container:

```bash
docker build -t tastaturtrainer .
docker run -d -p 8080:8080 -v tastaturtrainer-data:/data tastaturtrainer
```

The profiles are then stored in `/data/profiles.json`. There is a template with an install script for Unraid. Everything else is in [unraid/README.md](unraid/README.md) (in German).

## Languages and keyboards

| Language | Keyboard | Course |
|---|---|---|
| German | German keyboard (QWERTZ) | F J · D K · S L · A Ö · G H · E I · R U · T Z · N M · W O · C , · V B · Q P · X . · Y - · Ü Ä ß · capitals · ! ? : · numbers · sentences |
| German | Swiss keyboard (QWERTZ) | as above, but Ü Ä without ß (Swiss spelling uses “ss”) and one extra lesson for the capital umlauts Ä Ö Ü, typed with the dead key ¨ |
| English | US keyboard (QWERTY) | F J · D K · S L · A ; · G H · E I · R U · T Y · N M · W O · C , · V B · Q P · X . · Z ' · all letters · capitals · ! ? : · numbers · sentences |
| English | UK keyboard (QWERTY) | as above, with British spelling and words |
| Spanish **(beta)** | Spain keyboard · Latin American keyboard (QWERTY) | F J · D K · S L · A Ñ · G H · E I · R U · T Y · N M · W O · C , · V B · Q P · X . · Z - · á é í ó ú · capitals · ¡ ! ¿ ? : · numbers · sentences |
| Polish **(beta)** | Polish keyboard (programmer layout) | F J · D K · S L · A ; · G H · E I · R U · T Y · N M · W O · C , · V B · Q P · X . · Z · ą ę ó · ł ń ś · ć ż ź · capitals · ! ? : · numbers · sentences |

Language and keyboard are chosen separately and saved per profile. The language sets the texts, practice words and sentences; the keyboard sets the layout of the on-screen keyboard. On first start the app suggests both from the browser language (for example `en-GB` → UK keyboard). Learning progress is kept separately per course (language + keyboard); XP, levels, badges and game records count for all courses.

The on-screen keyboard also shows characters that need **AltGr** (such as @ and € on the German keyboard) and guides through both steps of a **dead key** (first ¨, then A gives Ä). The Swiss and the UK keyboard have not yet been tried on physical keyboards – feedback is welcome.

**Beta languages:** Spanish and Polish are new. The interface, words and sentences are **AI-generated**; nobody with that mother tongue has checked them yet, and the keyboards have not been tried on physical hardware; the app therefore marks both languages as “Beta”. In Spanish the accents are typed with the dead key ´, in Polish the letters ą ć ę ł ń ó ś ź ż with AltGr. For Spanish there are the keyboard from Spain and the Latin American one, where the dead key ´ and the characters ¿ ¡ @ sit in different places. Reviews are explicitly welcome: if you find a mistake or would like to check a language, please open an [issue](https://github.com/smolo-de/TastaturTrainer/issues) (see [CONTRIBUTING](CONTRIBUTING.md#reviewing-a-beta-language)).

More languages and keyboards: see [CONTRIBUTING.md](CONTRIBUTING.md).

## What is inside

- **Learning path:** 20 lessons in 4 worlds (island, enchanted forest, crystal cave, dragon castle); 21 on the Swiss keyboard, 22 in the Polish course.
  - Each lesson starts with an explanation: which keys are new and which finger presses them. Keyboard and hands show it in colour, and the new keys can be tried right away.
  - Then come **3 rounds**: new keys → letter mix → real words or sentences.
  - Only keys that have already been learned appear.
- **Stars:** ⭐ from 80 % correct, ⭐⭐ from 90 %, ⭐⭐⭐ from 96 % and a minimum speed. One star unlocks the next lesson.
- **Motivation:** XP and levels with titles, 18 animals as avatars, 27 badges, a daily goal and a streak. In **pro mode** (keyboard hidden) there is +25 % XP.
- **Games:** Key Flash, Word Rain and Animal Race (from snail to cheetah)
- **How it works:** sitting posture, home position, the bumps on F and J, finger colours and an exercise to try out
- **Practice and statistics:** practise weak keys, see how your speed develops, and view an error map of the keyboard
- **Several profiles**, for example one per child

## For parents

In **Settings → For parents** (protected by a small sum):
- unlock all lessons
- export and import a backup of all profiles
- reset progress or delete a profile

**PIN for a profile:** In *Settings → Profile* you can set a four-digit PIN. Anyone who then wants to open the profile (when switching profiles and after starting the app) has to enter it. If the PIN is forgotten, “Forgot your PIN?” helps: after the sum for parents the PIN is removed. The PIN keeps siblings or classmates out of each other's profiles; it does not protect the stored data.

Caps Lock (⇪) should be off; the app warns when it is on. Recommendation: 10–15 minutes every day is better than a long session now and then.

Notes on privacy and security: see [SECURITY.md](SECURITY.md) (in German).

## Development

Plain HTML, CSS and JavaScript, without dependencies. The tools need Node.js 22 or newer.

```bash
npm run check   # syntax, translations, keyboards, course content, security tests of the data validation
npm run e2e     # browser test with headless Chrome/Edge (all languages, Swiss keyboard, CSP, XSS)
npm run test:server  # home server: API, served files, data, storage redirect
npm run serve        # start the home server locally: http://127.0.0.1:8080, data in ./data
npm run build      # dist/TastaturTrainer-<version>.zip + SHA-256 and dist/site (GitHub Pages)
npm run build:exe  # dist/TastaturTrainer.exe (Windows, .NET SDK 8 or newer)
npm run test:exe   # build the EXE and test it on its own in an empty folder
```

| File | Content |
|---|---|
| `index.html` | entry point and Content Security Policy |
| `js/i18n.js` | brings language, keyboard and course together; derives courses |
| `js/locales/de.js`, `en.js`, `es.js`, `pl.js` | interface texts and default course per language |
| `js/locales/de-ch.js`, `js/locales/en-gb.js`, `js/locales/es-419.js` | derived courses for further keyboards |
| `js/layouts.js` | keyboard layouts (Germany, Switzerland, US, UK, Spain, Latin America, Poland) with AltGr and dead keys |
| `js/gen.js` | generates the practice texts |
| `js/typing.js`, `js/keyboard.js` | typing engine, on-screen keyboard and hands |
| `js/progress.js`, `js/store.js` | stars, XP, badges; storage with schema validation |
| `js/app.js`, `js/screens.js`, `js/games.js` | screens and games |
| `desktop/` | desktop app: WinForms + WebView2, embeds the web app, saves to a JSON file |
| `manifest.webmanifest`, `sw.js` | installable web app that works offline |
| `server/`, `Dockerfile`, `unraid/` | home server: serves the web app and stores the profiles centrally |
| `tools/` | check, test and build scripts, icon generator |
| `.github/workflows/ci.yml` | build pipeline |

**Adding a language, keyboard or course:** the guide is in [CONTRIBUTING.md](CONTRIBUTING.md).

**Build pipeline** (GitHub Actions): On every push and pull request, `check`, `test:server` and `e2e` run on Linux. Then the ZIP and the web app are built, and on Windows the EXE is built and tests itself. A push to `main` publishes the web app to GitHub Pages. A tag `v*` (for example `git tag v1.4.0 && git push --tags`) creates a GitHub release with ZIP, EXE and checksums.
