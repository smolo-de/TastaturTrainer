# Contributing to TastaturTrainer

Thank you for helping! This guide covers the most common contribution: a new keyboard layout, a new course, or a new language. Bug fixes and other improvements are welcome too; the last two sections apply to every pull request.

## How the pieces fit together

Language, keyboard and course are three separate things:

| Piece | Where | What it holds |
|---|---|---|
| **Language** | `js/locales/<code>.js` | All interface texts, finger names, tips, badges, the guide |
| **Keyboard layout** | `js/layouts.js` | Keys, fingers, AltGr characters, dead keys |
| **Course** | `courses` list of a language | Worlds, lessons, words and sentences for one language on one keyboard |

A language has one or more courses, one per keyboard. German, for example, has a course for the German keyboard and one for the Swiss keyboard. The second course is *derived* from the first, so the interface texts exist only once.

Pick the case that matches what you want to add:

- Your language exists, but your keyboard does not: add a layout, then derive a course.
- Your language does not exist: add a layout if needed, then add a language file with its first course.

## Add a keyboard layout

Layouts live in `BT.LAYOUTS` in [js/layouts.js](js/layouts.js). Copy the one closest to yours and change the keys.

```js
chde: {
  home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: 'ö' },
  dead: '^`~´¨',
  rows: [
    [k('§', '°', 'LP'), k('1', '+', 'LP', { alt: '¦' }), /* … */],
    /* … */
  ],
},
```

- `k(base, shift, finger, options)` describes one key: the character without and with Shift, and the finger that presses it (`LP` `LR` `LM` `LI` for the left little, ring, middle and index finger, `RI` `RM` `RR` `RP` for the right hand).
- `options.alt` is the character with AltGr, `options.altShift` the one with AltGr and Shift. `options.w` sets a key width other than 1.
- `dead` lists the characters that are dead keys on this keyboard, that is, keys that print nothing until the next letter is typed (´ then e gives é). The app works out the combinations itself. If your keyboard needs an accent that is missing from `BT.COMPOSE`, add it there.
- `home` names the character under each finger in the home position.
- Layouts are ISO by default (tall Enter key, extra key left of Z or Y). Set `ansi: true` for the US shape.
- Every row must be 15 key units wide. The checks tell you if one is not.

A character that appears on several keys is taken from the plain or Shift level first, then from AltGr.

## Add a course for another keyboard

If the language already exists, create a small file next to it, for example `js/locales/de-ch.js`:

```js
const de = BT.I18N.de;
de.courses.push(BT.deriveCourse(de.courses[0], {
  id: 'dech', layout: 'chde', keyboard: 'Schweizer Tastatur (QWERTZ)', regions: ['CH', 'LI'], locale: 'de-CH',
  spell: (s) => s.replace(/ß/g, 'ss'),
  lessons: { umlauts: { title: 'Ü und Ä', keys: ['ü', 'ä'], intro: '…' } },
  after: { shift: [{ id: 'caps-umlauts', world: 3, title: '…', keys: ['Ä', 'Ö', 'Ü'], intro: '…', tip: '…' }] },
}));
```

- `id` is the key under which progress is saved. Use 2 to 8 lowercase letters, make it unique, and never change it afterwards.
- `layout` is the id from `js/layouts.js`. `keyboard` is the name shown in the app.
- `regions` are the country codes for which this keyboard is preselected (from the browser language, such as `de-CH`). `locale` sets number and date formats.
- `spell` is optional. It rewrites regional spelling in the course *and* in the interface.
- `lessons` changes a lesson by its id, or removes it with `null`. `after` inserts new lessons behind an existing one.

Go through every lesson text and check that the keys it describes are where the text says they are on your keyboard.

## Add a new language

1. Copy [js/locales/en.js](js/locales/en.js) to `js/locales/<code>.js` and translate it. Keep all keys and all `{placeholders}`.
2. Set `meta`: `code`, `name`, `flag` (a two-letter label), `locale`. Set `keepCase: true` if only names are capitalised (as in English); leave it out if all nouns are (as in German). Set `beta: true` until a native speaker has checked the texts; the app then shows a “Beta” label and a note.
3. Write the course in `courses`. It needs `id`, `layout`, `keyboard` and `regions` as described above, plus:
   - `worlds` and `lessons`. Each lesson has an `id`, a `world`, a `title`, the new `keys`, an `intro` and a `tip`. The first world must teach the home row. Lesson types are `shift` (capitals), `punct`, `numbers`, `sentences` and `review`; without a type, the lesson teaches the characters in `keys`.
   - `words`, `sentences`, `numberSentences` and `interjections`. Use words children know and enjoy.
4. Accented letters need no special handling. List them in `keys` (`['é', 'è']`), and the app shows the right keys, including AltGr and dead keys.
5. If exclamations and questions need a mark in front as well (Spanish `¡Hola!`, `¿Qué?`), set `marks: { excl: ['¡', '!'], quest: ['¿', '?'] }` in the course.
6. Address the child in a way that fits every gender. Many languages mark gender in adjectives and past-tense verbs; rephrase instead (“Well done!” rather than “You were fast”).

## Register new files

Add every new file to two lists, in the same position:

- the `<script>` tags in [index.html](index.html)
- `FILES` in [sw.js](sw.js)

## Run the checks

You need Node.js 22 or newer, and Chrome or Edge for the browser test.

```bash
npm run check   # layouts, translations, courses, generated exercises
npm run e2e     # plays through the app in a headless browser
```

`npm run check` reports missing texts, differing placeholders, words that cannot be typed on the layout, lessons whose new keys never appear in an exercise, and rows with the wrong width. Both commands run on every pull request.

## Test on a real keyboard

The checks cannot tell whether a key sits where the layout says. Please type through a few lessons on a physical keyboard, especially the ones with AltGr or dead keys, and say in the pull request what you tested: operating system, browser and keyboard. Dead keys behave differently across systems, so this note matters.

## Reviewing a beta language

Spanish and Polish are marked as beta because their texts were generated by an AI and no native speaker has read them yet. If one of them is your language, a review is a very welcome contribution: read through `js/locales/es.js` or `js/locales/pl.js`, play a few lessons, and send corrections as a pull request or list them in an issue. Once a language has been reviewed, `beta: true` can be removed.

## Ground rules

- **No dependencies and no network.** The app is plain HTML, CSS and JavaScript, runs from a local file, and sends nothing anywhere. Please keep it that way.
- **No inline scripts or handlers.** The Content Security Policy forbids them.
- **Child-friendly content.** Word lists are for primary-school children. `BLOCK` in [js/gen.js](js/gen.js) filters unsuitable random syllables; add entries for your language.
- **Small pull requests.** One layout or one course per pull request is easier to review than everything at once.
- **Saved progress must survive.** Do not rename course ids or lesson ids.
