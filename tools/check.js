#!/usr/bin/env node
/* TastaturTrainer – statische Prüfungen ohne Browser (läuft lokal und in der CI)
 *
 *   node tools/check.js
 *
 * 1. Syntax aller JS-Dateien
 * 2. Übersetzungen: gleiche Schlüssel, Platzhalter und Strukturen in allen Sprachen
 * 3. Alle im Code verwendeten t('…')-Schlüssel existieren
 * 4. Tastaturen: Aufbau, AltGr, Tottasten, Eingabe; Sprache und Tastatur raten
 * 5. Kurse (jede Sprache auf jeder ihrer Tastaturen): jedes Wort/jeder Satz ist tippbar, jede Runde nutzt nur gelernte Tasten
 * 6. Sicherheit: Speicherstände/Importe werden bereinigt (XSS-Versuche, Riesenzahlen, unbekannte Felder)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const JS = path.join(ROOT, 'js');
let failures = 0;
let checks = 0;
const fail = (msg) => { failures++; console.error('  ✗ ' + msg); };
const ok = (cond, msg) => { checks++; if (!cond) fail(msg); return cond; };
const section = (name) => console.log('\n▶ ' + name);

/* Ladereihenfolge aus index.html lesen (so testen wir genau das, was der Browser lädt) */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);

section('Syntax');
const allJs = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.js')) allJs.push(p);
  }
})(JS);
for (const f of allJs) {
  try { new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f }); checks++; }
  catch (e) { fail(`${path.relative(ROOT, f)}: ${e.message}`); }
}
ok(!/<script>(?!\s*<\/script>)/.test(html) && !/\son[a-z]+\s*=/.test(html), 'index.html enthält keine Inline-Skripte/Handler (CSP)');
ok(/Content-Security-Policy/.test(html), 'index.html setzt eine Content-Security-Policy');
console.log(`  ${allJs.length} Dateien geprüft`);

section('Web-App: Manifest und Service Worker');
const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
try { new vm.Script(swSrc, { filename: 'sw.js' }); checks++; } catch (e) { fail('sw.js: ' + e.message); }
const swList = vm.runInNewContext((swSrc.match(/const FILES = (\[[\s\S]*?\]);/) || [])[1] || '[]');
const needed = ['index.html', 'manifest.webmanifest', 'icon.ico', 'icons/icon-192.png', 'icons/icon-512.png', 'css/style.css', ...scripts];
needed.forEach((f) => ok(swList.includes(f), 'sw.js speichert ' + f + ' nicht für offline'));
swList.filter((f) => f !== './').forEach((f) => ok(fs.existsSync(path.join(ROOT, f)), 'sw.js nennt fehlende Datei ' + f));
let manifest = null;
try { manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8')); } catch (e) { fail('manifest.webmanifest: ' + e.message); }
if (manifest) {
  ok(manifest.name && manifest.start_url && manifest.display === 'standalone', 'Manifest: Name/Start/Display');
  (manifest.icons || []).forEach((i) => ok(fs.existsSync(path.join(ROOT, i.src)), 'Manifest-Icon fehlt: ' + i.src));
  ok((manifest.icons || []).some((i) => i.sizes === '512x512') && (manifest.icons || []).some((i) => i.sizes === '192x192'), 'Manifest braucht Icons 192 und 512');
}
ok(/worker-src 'self'/.test(html) && /manifest-src 'self'/.test(html), 'CSP erlaubt nur eigene Worker/Manifeste');

/* ---------- App im VM-Kontext laden (ohne main.js) ---------- */
const store = {};
const ctx = {
  console: { log() {}, warn: (...a) => warnings.push(a.join(' ')), error: (...a) => warnings.push(a.join(' ')) },
  performance: { now: () => Date.now() },
  localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
  navigator: { language: 'de-DE' },
  setTimeout: () => 0, clearTimeout() {},
};
const warnings = [];
ctx.window = ctx;
vm.createContext(ctx);
for (const s of scripts) {
  if (s.endsWith('main.js')) continue;
  vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s });
}
const BT = ctx.BT;
const langs = Object.keys(BT.I18N);

section('Übersetzungen (' + langs.join(', ') + ')');
const placeholders = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
function compare(a, b, where) {
  const ta = Array.isArray(a) ? 'array' : typeof a;
  const tb = Array.isArray(b) ? 'array' : typeof b;
  if (!ok(ta === tb, `${where}: Typ ${ta} ≠ ${tb}`)) return;
  if (ta === 'object' && a) {
    const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
    ka.filter((k) => !kb.includes(k)).forEach((k) => fail(`${where}.${k} fehlt in der zweiten Sprache`));
    kb.filter((k) => !ka.includes(k)).forEach((k) => fail(`${where}.${k} fehlt in der ersten Sprache`));
    ka.filter((k) => kb.includes(k)).forEach((k) => compare(a[k], b[k], `${where}.${k}`));
  } else if (ta === 'array' && where.includes('ui.')) {
    if (ok(a.length === b.length, `${where}: Länge ${a.length} ≠ ${b.length}`)) a.forEach((x, i) => compare(x, b[i], `${where}[${i}]`));
  } else if (ta === 'string') {
    ok(placeholders(a) === placeholders(b), `${where}: Platzhalter {${placeholders(a)}} ≠ {${placeholders(b)}}`);
    ok(a.trim().length > 0 && b.trim().length > 0, `${where}: leerer Text`);
  }
}
const [base, ...others] = langs;
for (const other of others) {
  const A = BT.I18N[base], B = BT.I18N[other];
  compare(A.ui, B.ui, 'ui');
  /* Fingernamen: 'dat' (Dativ) ist optional und fällt auf 'name' zurück */
  Object.keys(A.fingers).forEach((f) => ok(B.fingers[f] && typeof B.fingers[f].name === 'string', `fingers.${f}.name fehlt in ${other}`));
  compare(A.fingerTypes, B.fingerTypes, 'fingerTypes');
  compare(A.racers, B.racers, 'racers');
  compare(A.achievements, B.achievements, 'achievements');
  ok(A.guide.length === B.guide.length, `guide: ${A.guide.length} ≠ ${B.guide.length} Seiten`);
  A.guide.forEach((g, i) => ok(placeholders(g.body) === placeholders(B.guide[i].body), `guide[${i}]: Platzhalter unterschiedlich`));
}
for (const l of langs) {
  const P = BT.I18N[l];
  ok(Array.isArray(P.courses) && P.courses.length >= 1, `${l}: mindestens ein Kurs`);
  (P.courses || []).forEach((c) => {
    ok(BT.LAYOUTS[c.layout], `${l}: Kurs ${c.id} nennt unbekanntes Layout ${c.layout}`);
    ok(/^[a-z]{2,8}$/.test(c.id), `${l}: Kurs-ID '${c.id}' muss aus 2–8 Kleinbuchstaben bestehen (Schlüssel im Speicherstand)`);
    ok(typeof c.keyboard === 'string' && c.keyboard.trim(), `${l}: Kurs ${c.id} braucht einen Tastatur-Namen`);
    ok(P.courses.filter((x) => x.layout === c.layout).length === 1, `${l}: zwei Kurse für das Layout ${c.layout}`);
  });
  BT.ACHIEVEMENTS.forEach((a) => ok(P.achievements[a.id], `${l}: Abzeichen-Text für ${a.id} fehlt`));
  BT.RACERS.forEach((r) => ok(P.racers[r.id], `${l}: Name für ${r.id} fehlt`));
  BT.GAMES.forEach((g) => ok(Array.isArray(P.ui.games[g.id]), `${l}: Spieltext für ${g.id} fehlt`));
  Object.keys(BT.FINGERS).forEach((f) => ok(P.fingers[f], `${l}: Fingername ${f} fehlt`));
  ok(P.levelTitles.length >= 10 && P.tips.length >= 5 && P.praise.length >= 3, `${l}: Titel/Tipps/Lob unvollständig`);
  ok(P.guide.length === 8, `${l}: Anleitung muss 8 Seiten haben (passend zu screens.js)`);
}

section('Verwendete Text-Schlüssel');
const used = new Set();
for (const f of allJs.filter((f) => !f.includes(path.sep + 'locales' + path.sep))) {
  const src = fs.readFileSync(f, 'utf8');
  /* nur vollständige Schlüssel mit Namensraum; 't('round.' + k)' u. Ä. werden unten als „dynamisch“ geprüft */
  for (const m of src.matchAll(/\bt\(\s*'([a-zA-Z0-9_]+\.[a-zA-Z0-9_.]*[a-zA-Z0-9_])'\s*[,)]/g)) used.add(m[1]);
}
const get = (o, key) => key.split('.').reduce((x, k) => (x != null ? x[k] : undefined), o);
for (const key of used) for (const l of langs) ok(get(BT.I18N[l].ui, key) !== undefined, `${l}: Schlüssel '${key}' fehlt`);
/* dynamisch zusammengesetzte Schlüssel */
const dyn = ['training.weak', 'training.words', 'training.home', 'training.sentences',
  ...['newKeys', 'mix', 'words', 'syllables', 'capitals', 'nouns', 'sentences', 'punct', 'exclaim', 'digitDrill', 'numbers', 'numberSentences'].map((k) => 'round.' + k),
  ...['map', 'games', 'training', 'guide', 'trophies', 'stats', 'settings'].map((k) => 'tile.' + k)];
for (const key of dyn) for (const l of langs) ok(get(BT.I18N[l].ui, key) !== undefined, `${l}: Schlüssel '${key}' fehlt`);
console.log(`  ${used.size + dyn.length} Schlüssel geprüft`);

const allCourses = langs.flatMap((l) => BT.I18N[l].courses.map((c) => ({ l, c })));
ok(new Set(allCourses.map((x) => x.c.id)).size === allCourses.length, 'Kurs-IDs sind über alle Sprachen eindeutig');
ok(BT.I18N.de.courses[0].id === 'qwertz' && BT.I18N.en.courses[0].id === 'us', 'Bestehende Kurs-IDs bleiben (sonst geht Fortschritt verloren)');

section('Tastaturen: Aufbau, AltGr, Tottasten');
BT.setLang('de');
for (const id of Object.keys(BT.LAYOUTS)) {
  BT.useLayout(id);
  const keys = BT.KEYBOARD.flat();
  BT.KEYBOARD.forEach((row, r) => {
    const w = row.reduce((n, k) => n + (k.w || 1), 0);
    ok(Math.abs(w - 15) < 1e-9, `${id}: Reihe ${r + 1} ist ${w} statt 15 Tasten breit`);
  });
  const chars = keys.filter((k) => !k.special);
  chars.forEach((k) => {
    ok(BT.FINGERS[k.finger], `${id}: Taste '${k.base}' hat keinen gültigen Finger`);
    ok(k.phys, `${id}: Taste '${k.base}' hat keine physische Position`);
    ok(k.base && k.shift, `${id}: Taste '${k.base}' braucht ein Zeichen für normal und Umschalt`);
  });
  ok(new Set(chars.map((k) => k.phys)).size === chars.length, `${id}: physische Positionen doppelt`);
  ok(new Set(keys.map((k) => k.id)).size === keys.filter((k) => k.id !== 'Enter').length + (keys.some((k) => k.id === 'Enter') ? 1 : 0), `${id}: Tasten-IDs doppelt`);
  Object.entries(BT.HOME).forEach(([f, ch]) => ok(BT.CHAR_MAP[ch] && BT.CHAR_MAP[ch].key.finger === f && !BT.CHAR_MAP[ch].shift, `${id}: Grundstellung ${f} = '${ch}' passt nicht`));
  ok(BT.CHAR_MAP.f && BT.CHAR_MAP.j, `${id}: F und J fehlen`);
  [...(BT.LAYOUTS[id].dead || '')].forEach((d) => {
    ok(BT.DEAD_KEYS[d], `${id}: Tottaste '${d}' liegt auf keiner Taste`);
    ok(BT.COMPOSE[d], `${id}: für die Tottaste '${d}' gibt es keine Zeichentabelle`);
    ok(BT.stepsFor(d).length === 2 && BT.stepsFor(d)[1].key.id === 'Space', `${id}: '${d}' allein = Tottaste + Leertaste`);
  });
  Object.entries(BT.CHAR_MAP).forEach(([ch, m]) => {
    ok([...ch].length === 1, `${id}: '${ch}' ist nicht genau ein Zeichen`);
    ok(BT.fingersFor(ch).every((f) => BT.FINGERS[f]), `${id}: Finger für '${ch}'`);
    ok(typeof BT.fingerText(ch) === 'string' && BT.hintHtml(ch).length > 0, `${id}: Hinweis für '${ch}'`);
  });
}
const lv = (ch) => { const m = BT.CHAR_MAP[ch]; return m ? `${m.dead ? m.dead.ch + '+' : ''}${m.alt ? 'AltGr+' : ''}${m.shift ? 'Shift+' : ''}${m.key.base}` : null; };
BT.useLayout('qwertz');
ok(lv('@') === 'AltGr+q' && lv('€') === 'AltGr+e' && lv('{') === 'AltGr+7' && lv('\\') === 'AltGr+ß', 'QWERTZ: AltGr-Zeichen @ € { \\');
ok(lv('é') === '´+e' && lv('È') === '`+Shift+e' && lv('â') === '^+a', 'QWERTZ: Akzente über Tottasten');
ok(lv('Ä') === 'Shift+ä' && lv('ß') === 'ß', 'QWERTZ: Umlaute und ß direkt');
ok(BT.stepKeyIds(BT.CHAR_MAP['@']).includes('AltRight') && BT.fingersFor('@').includes('RT'), 'QWERTZ: @ zeigt AltGr und den rechten Daumen');
BT.useLayout('chde');
ok(lv('ü') === 'ü' && lv('è') === 'Shift+ü' && lv('é') === 'Shift+ö' && lv('à') === 'Shift+ä', 'Schweiz: ü/è, ö/é, ä/à');
ok(lv('Ä') === '¨+Shift+a' && lv('Ö') === '¨+Shift+o' && lv('Ü') === '¨+Shift+u', 'Schweiz: große Umlaute über die Tottaste ¨');
ok(!BT.CHAR_MAP['ß'] && lv('@') === 'AltGr+2' && lv('!') === 'Shift+¨' && lv('?') === "Shift+'", 'Schweiz: kein ß, @ ! ?');
BT.useLayout('chfr');
for (const [phys, base, shift, alt] of [
  ['BracketLeft', 'è', 'ü', '['], ['Semicolon', 'é', 'ö', '´'], ['Quote', 'à', 'ä', '{'],
]) {
  const key = BT.KEYBOARD.flat().find((k) => k.phys === phys);
  ok(BT.CHAR_MAP[base].key === key && lv(base) === base && lv(shift) === 'Shift+' + base
    && key.alt === alt && !key.altShift, `chfr: ${phys} = ${base} / ${shift} / ${alt}`);
}
ok(BT.HOME.RP === 'é' && lv('ç') === 'Shift+4', 'chfr: Grundstellung und Cédille');
const chfrAlt = BT.KEYBOARD.flat().flatMap((key) => [key.alt, key.altShift]).filter(Boolean);
ok([...new Set(chfrAlt)].sort().join('') === [...'@#€[]{}\\|¬¢œŒ«»´~'].sort().join('')
  && lv('Œ') === 'AltGr+Shift+o', 'chfr: reduzierte AltGr-Belegung');
ok(Object.keys(BT.DEAD_KEYS).sort().join('') === [...'^`~´¨'].sort().join(''), 'chfr: fünf Tottasten');
ok(lv('ê') === '^+e' && lv('ï') === '¨+i' && lv('ù') === '`+u'
  && lv('É') === '´+Shift+e' && lv('È') === '`+Shift+e' && lv('À') === '`+Shift+a', 'chfr: Tottasten des Kurses');
BT.useLayout('uk');
ok(lv('"') === 'Shift+2' && lv('@') === "Shift+'" && lv('£') === 'Shift+3' && lv('€') === 'AltGr+4' && lv('#') === '#', 'UK: " @ £ € #');
BT.useLayout('es');
ok(lv('ñ') === 'ñ' && lv('Ñ') === 'Shift+ñ' && lv('á') === '´+a' && lv('Ú') === '´+Shift+u' && lv('ü') === '¨+u', 'Spanien: ñ direkt, Tilden und ü über Tottasten');
ok(lv('¡') === '¡' && lv('¿') === 'Shift+¡' && lv('?') === "Shift+'" && lv('!') === 'Shift+1' && lv('@') === 'AltGr+2', 'Spanien: ¡ ¿ ? ! @');
BT.useLayout('latam');
ok(lv('ñ') === 'ñ' && lv('á') === '´+a' && lv('Ú') === '´+Shift+u' && lv('ü') === '¨+u' && BT.DEAD_KEYS['´'].key.phys === 'BracketLeft', 'Lateinamerika: ñ direkt, Tottaste ´ rechts neben P');
ok(lv('¿') === '¿' && lv('¡') === 'Shift+¿' && lv('?') === "Shift+'" && lv('!') === 'Shift+1' && lv('@') === 'AltGr+q' && lv('{') === '{', 'Lateinamerika: ¿ ¡ ? ! @ {');
BT.useLayout('pl');
ok(lv('ą') === 'AltGr+a' && lv('ł') === 'AltGr+l' && lv('ź') === 'AltGr+x' && lv('ż') === 'AltGr+z' && lv('Ł') === 'AltGr+Shift+l', 'Polen: Buchstaben mit AltGr');
ok(BT.stepKeyIds(BT.CHAR_MAP['Ś']).length === 3 && Object.keys(BT.DEAD_KEYS).length === 0, 'Polen: Ś = AltGr + Umschalt + S, keine Tottasten');
BT.useLayout('us');
ok(lv('@') === 'Shift+2' && lv('"') === "Shift+'" && Object.keys(BT.DEAD_KEYS).length === 0, 'US: @ " und keine Tottasten');

section('Eingabe: AltGr und Tottasten');
const ev = (key, o = {}) => Object.assign({ key, code: '', shiftKey: false, ctrlKey: false, altKey: false, metaKey: false,
  getModifierState: (m) => m === 'AltGraph' && !!o.altGraph }, o);
const type = (...events) => { BT.clearDead(); return events.map((e) => BT.keyChar(e)); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
BT.useLayout('qwertz');
ok(same(type(ev('a'), ev('A', { shiftKey: true })), ['a', 'A']), 'Buchstaben');
ok(same(type(ev('s', { ctrlKey: true }), ev('f', { altKey: true }), ev('v', { metaKey: true })), [null, null, null]), 'Strg-, Alt- und Befehls-Kürzel werden ignoriert');
ok(same(type(ev('@', { ctrlKey: true, altKey: true })), ['@']), 'AltGr unter Windows (Strg+Alt)');
ok(same(type(ev('@', { altGraph: true })), ['@']), 'AltGr unter Linux (AltGraph)');
ok(same(type(ev('Dead', { code: 'Equal' }), ev('é')), [null, 'é']), 'Tottaste: Browser liefert das fertige Zeichen');
ok(same(type(ev('Dead', { code: 'Equal' }), ev('e')), [null, 'é']), 'Tottaste: Browser liefert nur den Buchstaben');
ok(same(type(ev('Dead', { code: 'Equal', shiftKey: true }), ev('Shift', { shiftKey: true }), ev('A', { shiftKey: true })), [null, null, 'À']), 'Tottaste mit Umschalt, Umschalt dazwischen');
ok(same(type(ev('Dead', { code: 'Backquote' }), ev(' ')), [null, '^']), 'Tottaste + Leertaste = Akzent');
ok(same(type(ev('Dead', { code: 'Backquote' }), ev('x'), ev('x')), [null, 'x', 'x']), 'Tottaste + unpassender Buchstabe');
ok(same(type(ev('´'), ev('e')), [null, 'é']), 'System ohne Tottasten: Akzent als eigenes Zeichen wird trotzdem zusammengesetzt');
ok(same(type(ev('Dead', { code: 'Nirgendwo' }), ev('ô')), [null, 'ô']), 'Unbekannte Tottaste: das Zeichen des Browsers gilt');
BT.useLayout('chde');
ok(same(type(ev('Dead', { code: 'BracketRight' }), ev('A', { shiftKey: true })), [null, 'Ä']), 'Schweiz: ¨ + A = Ä');
ok(same(type(ev('Dead', { code: 'Minus', altGraph: true }), ev('e')), [null, 'é']), 'Schweiz: Tottaste auf der AltGr-Ebene (´)');
BT.useLayout('chfr');
ok(same(type(ev('é'), ev('ö', { shiftKey: true }), ev('œ', { ctrlKey: true, altKey: true })), ['é', 'ö', 'œ']), 'chfr: direkt, Umschalt und AltGr');
for (const code of ['Minus', 'Semicolon']) {
  ok(same(type(ev('Dead', { code, altGraph: true }), ev('E', { shiftKey: true })), [null, 'É']), `chfr: AltGr+${code}, Umschalt+E = É`);
}
ok(same(type(ev('Dead', { code: 'Equal', shiftKey: true }), ev('u')), [null, 'ù'])
  && same(type(ev('Dead', { code: 'BracketRight' }), ev('ï')), [null, 'ï'])
  && same(type(ev('Dead', { code: 'Equal', altGraph: true }), ev('n')), [null, 'ñ']), 'chfr: Tottasten mit Umschalt, Browser-Komposition und AltGr');
const originalNavigator = ctx.navigator;
ctx.navigator = { ...originalNavigator, platform: 'MacIntel' };
for (const key of ['E', 'É']) {
  ok(same(type(ev('Dead', { code: 'Equal', altKey: true }), ev(key, { shiftKey: true })), [null, 'É']),
    'chfr macOS: Wahltaste + ^, Umschalt + E = É');
}
ok(BT.hintHtml('É', false).includes('Option') && BT.hintHtml('É', false).includes('>^<'),
  'chfr macOS: Hinweis zeigt Wahltaste + ^');
ctx.navigator = originalNavigator;
BT.useLayout('es');
ok(same(type(ev('Dead', { code: 'Quote' }), ev('o')), [null, 'ó']) && same(type(ev('Dead', { code: 'Quote', shiftKey: true }), ev('u')), [null, 'ü']), 'Spanien: ´ + o = ó, ¨ + u = ü');
BT.useLayout('latam');
ok(same(type(ev('Dead', { code: 'BracketLeft' }), ev('o')), [null, 'ó']) && same(type(ev('Dead', { code: 'BracketLeft', shiftKey: true }), ev('u')), [null, 'ü']), 'Lateinamerika: ´ + o = ó, ¨ + u = ü');
BT.useLayout('pl');
ok(same(type(ev('ł', { ctrlKey: true, altKey: true }), ev('Ż', { altGraph: true, shiftKey: true })), ['ł', 'Ż']), 'Polen: AltGr-Buchstaben (Windows und Linux)');
BT.useLayout('us');
ok(same(type(ev('`'), ev('^', { shiftKey: true }), ev('e')), ['`', '^', 'e']), 'US: Akzent-Zeichen sind normale Tasten');
BT.clearDead();

section('Sprache und Tastatur raten');
const guess = (langList) => { ctx.navigator = { languages: langList, language: langList[0] }; const l = BT.guessLang(); return l + '/' + BT.guessLayout(l); };
ok(guess(['de-DE']) === 'de/qwertz' && guess(['de-AT', 'de']) === 'de/qwertz' && guess(['de']) === 'de/qwertz', 'Deutsch -> deutsche Tastatur');
ok(guess(['de-CH', 'de']) === 'de/chde' && guess(['de-LI']) === 'de/chde', 'Deutsch (Schweiz) -> Schweizer Tastatur');
ok(guess(['en-US']) === 'en/us' && guess(['en-AU']) === 'en/us' && guess(['en']) === 'en/us', 'Englisch -> US-Tastatur');
ok(guess(['en-GB', 'en']) === 'en/uk' && guess(['en-IE']) === 'en/uk', 'Englisch (UK) -> UK-Tastatur');
ok(guess(['fr-CH', 'de-CH']) === 'fr/chfr' && guess(['de-CH', 'fr-CH']) === 'de/chde', 'Französisch (Schweiz) -> chfr, Deutsch (Schweiz) bleibt chde');
ok(guess(['ja-JP', 'en-GB']) === 'en/uk', 'Unbekannte erste Sprache: die nächste bekannte zählt');
ok(guess(['es-ES']) === 'es/es' && guess(['pl-PL']) === 'pl/pl' && guess(['pl']) === 'pl/pl', 'Spanisch und Polnisch');
ok(guess(['xx']) === 'de/qwertz' && guess([]) === 'de/qwertz', 'Nichts Bekanntes: Standard');
ctx.navigator = { language: 'de-DE' };

section('Kurse und Übungstexte');
const LETTER = /^\p{Ll}$/u;
for (const { l, c } of allCourses) {
  BT.setLang(l, c.layout);
  const label = `${l}/${BT.COURSE_ID}`;
  ok(BT.course === c && BT.LAYOUT_ID === c.layout, `${label}: setLang wählt den Kurs zur Tastatur`);
  const lessons = BT.LESSONS;
  const ids = new Set();
  lessons.forEach((L, i) => {
    ok(/^[a-z0-9-]{1,20}$/.test(L.id) && !ids.has(L.id), `${label}: Lektion ${i + 1} hat ungültige/doppelte ID '${L.id}'`);
    ids.add(L.id);
    ok(BT.WORLDS[L.world], `${label}: Lektion ${i + 1} gehört zu keiner Welt`);
    ok(L.title && L.intro && L.tip, `${label}: Lektion ${i + 1} braucht Titel, Einführung und Tipp`);
    L.keys.forEach((k) => ok(BT.CHAR_MAP[k], `${label}: Taste '${k}' aus Lektion ${i + 1} gibt es auf dem Layout nicht`));
  });
  ok(lessons.length && lessons[0].world === 0 && BT.Gen.homeIdx() >= 1, `${label}: Die erste Welt ist die Grundreihe`);
  Object.values(BT.HOME).forEach((ch) => ok(BT.Gen.allowed(BT.Gen.homeIdx()).set.has(ch), `${label}: Grundstellungs-Taste '${ch}' wird in der ersten Welt nicht gelernt`));
  const all = BT.Gen.allowed(lessons.length - 1);
  for (const ch of 'abcdefghijklmnopqrstuvwxyz') ok(all.set.has(ch), `${label}: Buchstabe '${ch}' wird nie gelernt`);
  [...BT.WORDS, ...BT.SENTENCES, ...BT.NUMBER_SENTENCES, ...Object.values(BT.INTERJECTIONS).flat()].forEach((s) => {
    for (const c2 of s) if (!BT.CHAR_MAP[c2]) { fail(`${label}: '${s}' enthält '${c2}', das es auf dem Layout nicht gibt`); break; }
  });
  BT.SENTENCES.forEach((s) => ok(BT.Gen.canType(s, all), `${label}: Satz nach allen Lektionen nicht tippbar: ${s}`));
  BT.WORDS.forEach((w) => ok(BT.Gen.canType(w, all), `${label}: Wort nach allen Lektionen nicht tippbar: ${w}`));
  let rounds = 0;
  for (let i = 0; i < lessons.length; i++) {
    const al = BT.Gen.allowed(i);
    const seen = new Set();
    for (let rep = 0; rep < 25; rep++) {
      BT.Gen.lessonTexts(i).forEach((tx, r) => {
        rounds++;
        for (const ch of tx.text) seen.add(ch);
        if (!BT.Gen.canType(tx.text, al)) fail(`${label} L${i + 1} R${r + 1}: ungelernte Taste in "${tx.text}"`);
        if (tx.text.length < 20) fail(`${label} L${i + 1} R${r + 1}: Text zu kurz "${tx.text}"`);
        if (/^ | $| {2}/.test(tx.text)) fail(`${label} L${i + 1} R${r + 1}: Leerzeichenfehler "${tx.text}"`);
        if (!tx.label || tx.label.includes('.')) fail(`${label} L${i + 1} R${r + 1}: Rundenname fehlt`);
      });
    }
    lessons[i].keys.forEach((k) => ok(seen.has(k), `${label} L${i + 1}: neue Taste '${k}' kommt in den Übungen nie vor`));
  }
  const words4 = BT.Gen.wordsFor(BT.Gen.allowed(BT.Gen.homeIdx())).length;
  ok(words4 >= 10, `${label}: nach der Grundreihe gibt es nur ${words4} echte Wörter`);
  ok(BT.Gen.rainPool(BT.Gen.allowed(BT.Gen.homeIdx())).every((w) => /^\p{Ll}+$/u.test(w)), `${label}: Wort-Regen enthält Sonderzeichen`);
  ok(BT.Gen.blitzPool(BT.Gen.allowed(0)).every((ch) => LETTER.test(ch) || /\d/.test(ch)), `${label}: Tasten-Blitz-Pool ungültig`);
  console.log(`  ${label}: ${lessons.length} Lektionen, ${BT.WORDS.length} Wörter, ${BT.SENTENCES.length} Sätze, ${rounds} Runden erzeugt`);
}

section('Abgeleitete Kurse und regionale Schreibweise');
BT.setLang('fr');
ok(BT.COURSE_ID === 'frch' && BT.LAYOUT_ID === 'chfr' && BT.LESSONS.length === 25, 'chfr: Schweizer französischer Kurs mit 25 Lektionen');
const frAt = (id) => BT.LESSONS.findIndex((l) => l.id === id);
for (const [id, sample] of [['a-e', 'é'], ['accents', 'è à'], ['numbers', '4 ç'],
  ['circonflexe', 'forêt'], ['trema', 'Noël maïs'], ['ugrave', 'où'], ['acc-maj', 'É È À'], ['altgr', '@ 2 €']]) {
  const i = frAt(id);
  ok(i >= 0 && !BT.Gen.canType(sample, BT.Gen.allowed(i - 1)) && BT.Gen.canType(sample, BT.Gen.allowed(i)),
    `chfr: '${sample}' wird erst mit '${id}' tippbar`);
}
ok(BT.NUMBER_SENTENCES.every((s) => BT.Gen.canType(s, BT.Gen.allowed(frAt('numbers'))))
  && BT.NUMBER_SENTENCES.some((s) => s.includes('ç')), 'chfr: Zahlensätze sind mit den erlernten Tasten tippbar und üben ç');
BT.setLang('de', 'chde');
const texts = (o) => { const out = []; (function walk(x) { if (typeof x === 'string') out.push(x); else if (typeof x === 'function') { try { walk(x({ n: 2, name: 'x' })); } catch (e) { /* braucht andere Parameter */ } } else if (x && typeof x === 'object') Object.values(x).forEach(walk); })(o); return out; };
const chTexts = [...texts(BT.locale.ui), ...texts(BT.locale.guide), ...texts(BT.locale.achievements), ...texts(BT.TIPS), ...texts(BT.PRAISE), ...texts(BT.LEVEL_TITLES),
  ...texts(BT.locale.fingers), ...texts(BT.locale.racers), ...BT.WORDS, ...BT.SENTENCES, ...BT.NUMBER_SENTENCES, ...BT.LESSONS.flatMap((L) => [L.title, L.id === 'umlauts' ? '' : L.intro, L.tip])]; // die Umlaut-Lektion erklärt, dass es kein ß gibt
const withSz = chTexts.filter((s) => s.includes('ß'));
ok(chTexts.length > 500 && !withSz.length, 'Schweiz: nirgends ein ß (Oberfläche, Anleitung, Kurs): ' + withSz.slice(0, 3).join(' | ').slice(0, 300));
ok(BT.WORDS.includes('Strasse') && BT.WORDS.includes('gross') && new Set(BT.WORDS).size === BT.WORDS.length, 'Schweiz: ss-Schreibweise ohne doppelte Wörter');
ok(BT.LESSONS.some((L) => L.id === 'caps-umlauts') && BT.LESSONS.length === BT.I18N.de.courses[0].lessons.length + 1, 'Schweiz: zusätzliche Lektion für große Umlaute');
ok(BT.I18N.de.ui.welcome.title === BT.locale.ui.welcome.title && texts(BT.I18N.de.ui).some((s) => s.includes('ß')), 'Das deutsche Sprachpaket selbst bleibt unverändert');
BT.setLang('de');
ok(BT.COURSE_ID === 'qwertz' && BT.WORDS.includes('Straße') && BT.locale === BT.I18N.de, 'Deutsch ohne Tastatur-Angabe: Standardkurs mit ß');
BT.setLang('en', 'uk');
ok(BT.t('guide.title') !== undefined && texts(BT.locale.guide).some((s) => s.includes('colour')) && !texts(BT.locale.guide).some((s) => /\bcolor\b/.test(s)), 'UK: colour statt color');
ok(BT.WORDS.includes('grey') && !BT.WORDS.includes('gray') && BT.KEY_NAMES['.'] === 'full stop', 'UK: grey, full stop');
ok(BT.fmt.int(1234567) === (1234567).toLocaleString('en-GB'), 'Zahlenformat folgt der Region des Kurses');
BT.setLang('es');
const esAll = BT.Gen.allowed(BT.LESSONS.length - 1);
ok(BT.Gen.canType('África', esAll) && BT.Gen.canType('¿Dónde está Ángel?', esAll), 'Spanisch: Großbuchstaben mit Tilde sind tippbar, sobald die Tilden gelernt sind');
const esPunct = Array.from({ length: 40 }, () => BT.Gen.punctWords(60)).join(' ');
ok(/¡[^ ]+!/.test(esPunct) && /¿[^ ]+\?/.test(esPunct) && !/(^| )[^¡¿ :]+[!?]/.test(esPunct), 'Spanisch: Ausrufe und Fragen mit Zeichen davor und danach');
const esDrill = Array.from({ length: 40 }, () => BT.Gen.punctDrill(esAll, ['¡', '¿', '!', '?'], 60)).join(' ').split(' ');
ok(esDrill.every((w) => !/[¡¿]$/.test(w) && !/^[!?]/.test(w)), 'Spanisch: ¡ ¿ stehen vor dem Wort, ! ? dahinter');
ok(BT.I18N.es.meta.beta === true && BT.I18N.pl.meta.beta === true && !BT.I18N.de.meta.beta && !BT.I18N.en.meta.beta, 'Spanisch und Polnisch sind als Beta gekennzeichnet');
ok(guess(['es-MX', 'en']) === 'es/latam' && guess(['es-419']) === 'es/latam' && guess(['es-AR', 'es']) === 'es/latam' && guess(['es']) === 'es/es', 'Spanisch (Lateinamerika) -> lateinamerikanische Tastatur');
BT.setLang('es', 'latam');
const laAll = BT.Gen.allowed(BT.LESSONS.length - 1);
ok(BT.COURSE_ID === 'esla' && BT.LAYOUT_ID === 'latam' && BT.LESSONS.length === BT.I18N.es.courses[0].lessons.length, 'Lateinamerika: eigener Kurs mit denselben Lektionen');
ok(BT.WORDS.includes('jugo') && !BT.WORDS.includes('zumo') && BT.Gen.canType('¿Dónde está Ángel?', laAll), 'Lateinamerika: jugo statt zumo, Tilden tippbar');
ok(BT.LESSONS.find((l) => l.id === 'accents').intro.includes('derecha de la P') && BT.LESSONS.find((l) => l.id === 'punct').intro.indexOf('¿') < BT.LESSONS.find((l) => l.id === 'punct').intro.indexOf('¡</b> es ⇧'), 'Lateinamerika: Erklärungen passen zur Tastatur');
BT.setLang('pl');
ok(BT.t('home.streak', { n: 1 }).includes('dzień') && BT.t('home.streak', { n: 3 }).includes('dni') && BT.t('finger.with', { f: BT.FINGERS.LI.dat }) === 'lewym palcem wskazującym', 'Polnisch: Mehrzahl und Fingername im Instrumental');
BT.setLang('en', 'gibtsnicht');
ok(BT.COURSE_ID === 'us', 'Unbekannte Tastatur: Standardkurs der Sprache');

section('Sicherheit: Bereinigung von Speicherstand und Import');
BT.setLang('de');
const evil = {
  activeId: 'pevil1234',
  lang: '<script>',
  profiles: {
    x: {
      id: 'pevil1234', name: '<img src=x onerror=alert(1)>Mia\u0000', avatar: '<img src=x onerror=alert(1)>',
      xp: 1e308, created: 'gestern',
      lessons: { 0: { stars: 99, bestZpm: '<b>' }, '__proto__': { stars: 3 }, 'qwertz:fj': { stars: 2 }, 'bad key!': { stars: 3 } },
      keyStats: { a: { h: 5, e: 1 }, abc: { h: 1, e: 1 } },
      totals: { keys: '<script>', bestZpm: 1e9, polluted: 1 },
      days: { '2026-01-01': { sec: 99999999, keys: -5 }, 'x': { sec: 1 } },
      games: { blitz: '9<img>', race: { cheetah: '<svg onload=alert(1)>', hacker: 5 } },
      achievements: { first: 123, fake: 1 },
      history: [{ t: 1, kind: '<x>', zpm: '1e9', acc: 7, label: '<img src=x onerror=alert(1)>' }],
      settings: { theme: 'red;}</style>', textSize: 'xxl', dailyGoal: '<', lang: 'xx', layout: '<img src=x>', sound: 'yes' },
      flags: { guideDone: 'true' },
      extra: { evil: true },
    },
  },
};
const clean = BT.Store.sanitizeData(JSON.parse(JSON.stringify(evil)));
const cp = clean.profiles.pevil1234;
ok(cp, 'Profil mit gültiger ID bleibt erhalten');
if (cp) {
  ok(cp.avatar === '🐱', 'Avatar mit HTML wird ersetzt');
  ok(!/[\u0000-\u001f]/.test(cp.name) && cp.name.length <= 16, 'Name wird gekürzt und von Steuerzeichen befreit');
  ok(cp.xp === 10000000, 'XP werden begrenzt (keine Endlosschleife bei der Level-Berechnung)');
  ok(Object.keys(cp.lessons).every((k) => /^[a-z]{2,8}:[a-z0-9-]{1,20}$/.test(k)), 'Nur gültige Lektions-Schlüssel');
  ok(cp.lessons['qwertz:fj'] && cp.lessons['qwertz:fj'].stars === 3, 'Alter Index-Schlüssel 0 wird zu qwertz:fj migriert, Sterne begrenzt');
  ok(!('abc' in cp.keyStats), 'keyStats nur für einzelne Zeichen');
  ok(typeof cp.totals.keys === 'number' && !('polluted' in cp.totals), 'totals nur bekannte Zahlenfelder');
  ok(cp.days['2026-01-01'].sec === 86400 && cp.days['2026-01-01'].keys === 0 && !cp.days.x, 'Tageswerte begrenzt');
  ok(cp.games.blitz === 0 && !('hacker' in cp.games.race) && !cp.games.race.cheetah, 'Spielwerte nur als Zahlen');
  ok(cp.achievements.first === 123 && !('fake' in cp.achievements), 'Nur bekannte Abzeichen');
  ok(cp.history[0].kind === 'lesson' && cp.history[0].zpm <= 3000 && cp.history[0].acc === 1, 'Verlauf wird bereinigt');
  ok(['light', 'dark'].includes(cp.settings.theme) && ['s', 'm', 'l'].includes(cp.settings.textSize) && cp.settings.dailyGoal === 10, 'Einstellungen nur erlaubte Werte');
  ok(cp.settings.lang === 'de' && cp.settings.layout === null && cp.settings.sound === true && cp.flags.guideDone === false, 'Sprache/Tastatur/Schalter nur gültige Werte');
  ok(!('extra' in cp), 'Unbekannte Felder werden verworfen');
}
ok(clean.lang === null && clean.layout === null, 'Ungültige globale Sprache wird verworfen');
const withLayout = (lang, layout) => BT.Store.sanitizeData({ lang, layout, profiles: { a: { id: 'playout12', name: 'L', settings: { lang, layout } } } });
ok(withLayout('de', 'chde').profiles.playout12.settings.layout === 'chde' && withLayout('de', 'chde').layout === 'chde', 'Tastatur der Sprache bleibt erhalten');
ok(withLayout('de', 'uk').profiles.playout12.settings.layout === null && withLayout('en', 'chde').layout === null, 'Tastatur einer anderen Sprache wird verworfen');
const realmProto = vm.runInContext('Object.prototype', ctx);
ok(cp && Object.getPrototypeOf(cp.lessons) === realmProto && !Object.prototype.hasOwnProperty.call(cp.lessons, '__proto__')
  && vm.runInContext('({}).stars === undefined && ({}).polluted === undefined', ctx), 'Kein Prototype-Pollution');
const many = { profiles: {} };
for (let i = 0; i < 500; i++) many.profiles['k' + i] = { name: 'n' + i };
ok(Object.keys(BT.Store.sanitizeData(many).profiles).length <= 50, 'Anzahl der Profile wird begrenzt');
ok(Object.keys(BT.Store.sanitizeData(null).profiles).length === 0 && Object.keys(BT.Store.sanitizeData('x').profiles).length === 0, 'Ungültige Daten ergeben leeren Stand');
ok(BT.Progress.levelFromXp(1e308) <= 1000, 'Level-Berechnung terminiert bei Riesenwerten');
ok(BT.esc('<a href="x">\'&') === '&lt;a href=&quot;x&quot;&gt;&#39;&amp;', 'HTML-Escaping');

section('Umbenennung: alter Speicherstand (BlindTrainer) wird übernommen');
store['blindtrainer.v1'] = JSON.stringify({ activeId: 'pold12345', profiles: { a: { id: 'pold12345', name: 'Alt', avatar: '🐶', xp: 120, lessons: { 0: { stars: 2 } } } } });
BT.Store.load();
ok(BT.Store.profile && BT.Store.profile.name === 'Alt' && BT.Store.profile.lessons['qwertz:fj'].stars === 2, 'Profil aus altem Schlüssel geladen');
BT.Store.save();
ok('tastaturtrainer.v1' in store, 'Speichern unter neuem Schlüssel');
store['tastaturtrainer.v1'] = JSON.stringify({ profiles: {} });
BT.Store.load();
ok(!BT.Store.profile, 'Neuer Schlüssel hat Vorrang vor dem alten');

section('Tastatur pro Profil');
ctx.navigator = { languages: ['de-CH'], language: 'de-CH' };
store['tastaturtrainer.v1'] = JSON.stringify({ activeId: 'pold12345', lang: 'de', profiles: { a: { id: 'pold12345', name: 'Alt', settings: { lang: 'de' }, lessons: { 'qwertz:fj': { stars: 3 } } } } });
BT.Store.load();
ok(BT.Store.currentLayout() === 'qwertz', 'Bestehendes Profil ohne Tastatur behält den Standardkurs – auch in der Schweiz');
BT.Store.setLang('de', 'chde');
BT.setLang(BT.Store.currentLang(), BT.Store.currentLayout());
ok(BT.Store.profile.settings.layout === 'chde' && BT.COURSE_ID === 'dech' && BT.Progress.stars(BT.Store.profile, 0) === 0, 'Tastatur gewechselt: eigener Kurs, eigener Fortschritt');
BT.Store.setLang('de', 'qwertz');
BT.setLang(BT.Store.currentLang(), BT.Store.currentLayout());
ok(BT.Progress.stars(BT.Store.profile, 0) === 3, 'Zurückgewechselt: der alte Fortschritt ist noch da');
BT.Store.setLang('en');
ok(BT.Store.profile.settings.lang === 'en' && BT.Store.profile.settings.layout === 'us', 'Sprachwechsel ohne Tastatur: Standard der Sprache');
store['tastaturtrainer.v1'] = JSON.stringify({ profiles: {} });
BT.Store.load();
ok(BT.Store.currentLang() === 'de' && BT.Store.currentLayout() === 'chde', 'Ohne Profil: Tastatur nach Browser-Region');
const fresh = BT.Store.create('Neu', '🐱');
ok(fresh.settings.lang === 'de' && fresh.settings.layout === BT.LAYOUT_ID, 'Neues Profil übernimmt die angezeigte Tastatur');
BT.Store.remove(fresh.id);

section('PIN für den Profilwechsel');
const pinP = BT.Store.create('Pia', '🐱');
ok(!BT.Store.hasPin(pinP.id) && BT.Store.checkPin(pinP.id, '') && !BT.Store.lock(), 'Ohne PIN: frei zugänglich, kein Abmelden');
ok(!BT.Store.setPin(pinP.id, '123') && !BT.Store.setPin(pinP.id, '12345') && !BT.Store.setPin(pinP.id, 'abcd') && !BT.Store.hasPin(pinP.id), 'PIN braucht genau 4 Ziffern');
ok(BT.Store.setPin(pinP.id, '0420') && BT.Store.hasPin(pinP.id) && /^[a-z0-9]{8}:[0-9a-f]{16}$/.test(pinP.pin) && !pinP.pin.includes('0420'), 'PIN wird nur als Prüfwert gespeichert');
ok(BT.Store.checkPin(pinP.id, '0420') && !BT.Store.checkPin(pinP.id, '0421') && !BT.Store.checkPin(pinP.id, '') && !BT.Store.checkPin(pinP.id, '420'), 'Nur die richtige PIN öffnet das Profil');
const pinOld = pinP.pin;
BT.Store.setPin(pinP.id, '0420');
ok(pinP.pin !== pinOld && BT.Store.checkPin(pinP.id, '0420'), 'Gleiche PIN, neues Salz: anderer Prüfwert');
ok(BT.Store.lock() && BT.Store.profile === null && !!BT.Store.data.profiles[pinP.id], 'Profil mit PIN wird beim Verlassen abgemeldet');
BT.Store.load();
ok(BT.Store.hasPin(pinP.id) && BT.Store.checkPin(pinP.id, '0420'), 'PIN übersteht Speichern und Laden');
const pinClean = BT.Store.sanitizeData({ profiles: { a: { id: 'pabcd1234', name: 'A', pin: '<script>' }, b: { id: 'pabcd5678', name: 'B', pin: BT.Store.data.profiles[pinP.id].pin } } });
ok(pinClean.profiles.pabcd1234.pin === null && pinClean.profiles.pabcd5678.pin === BT.Store.data.profiles[pinP.id].pin, 'Import: ungültige PIN-Werte werden verworfen, gültige bleiben');
BT.Store.activate(pinP.id);
BT.Store.resetProgress(pinP.id);
ok(BT.Store.hasPin(pinP.id), 'Fortschritt zurücksetzen behält die PIN');
BT.Store.clearPin(pinP.id);
ok(!BT.Store.hasPin(pinP.id) && BT.Store.checkPin(pinP.id, '9999'), 'PIN entfernt');
BT.Store.remove(pinP.id);
ctx.navigator = { language: 'de-DE' };
BT.setLang('de');

const i18nWarnings = warnings.filter((w) => w.includes('i18n'));
ok(!i18nWarnings.length, 'Keine fehlenden Übersetzungen zur Laufzeit: ' + i18nWarnings.slice(0, 5).join(' | '));

console.log(`\n${failures ? '✗' : '✓'} ${checks} Prüfungen, ${failures} Fehler`);
process.exit(failures ? 1 : 0);
