'use strict';
/* TastaturTrainer – Internationalisierung
 *
 * Sprache, Tastatur und Kurs sind getrennt:
 *   Sprache  – js/locales/<code>.js: meta (Name, Kürzel, Locale), ui (alle Oberflächen-Texte, Strings mit
 *              {platzhaltern} oder Funktionen), Finger-Namen, Tipps, Lob, Level-Titel, Tiernamen, Abzeichen, Anleitung
 *   Tastatur – js/layouts.js (Tasten, Finger, AltGr, Tottasten)
 *   Kurs     – gehört zu genau einer Sprache und einer Tastatur: Welten, Lektionen, Wörter, Sätze.
 *              Eine Sprache hat einen oder mehrere Kurse (pack.courses, der erste ist der Standard), z. B.
 *              Deutsch auf der deutschen und auf der Schweizer Tastatur. Weitere Kurse können aus einem
 *              vorhandenen abgeleitet werden (BT.deriveCourse) – die Oberflächen-Texte werden nicht kopiert.
 * Anleitung für neue Sprachen, Tastaturen und Kurse: CONTRIBUTING.md
 */
(function (BT) {
  BT.I18N = BT.I18N || {};
  BT.DEFAULT_LANG = 'de';
  const warned = new Set();

  const lookup = (pack, key) => key.split('.').reduce((o, k) => (o != null && o[k] !== undefined ? o[k] : undefined), pack && pack.ui);

  BT.t = (key, params) => {
    let v = lookup(BT.locale, key);
    if (v === undefined) {
      if (!warned.has(BT.lang + ':' + key)) { warned.add(BT.lang + ':' + key); console.warn('i18n: fehlender Text', BT.lang, key); }
      v = lookup(BT.I18N[BT.DEFAULT_LANG], key);
    }
    if (v === undefined) return key;
    if (typeof v === 'function') return v(params || {});
    if (typeof v !== 'string' || !params) return v;
    return BT.tpl(v, params);
  };

  /* {platzhalter} ersetzen – Werte werden NICHT escaped (Aufrufer escapen Nutzerdaten selbst) */
  BT.tpl = (s, params) => String(s).replace(/\{(\w+)\}/g, (_, k) => (params && params[k] !== undefined ? params[k] : ''));

  BT.langs = () => Object.keys(BT.I18N);
  BT.coursesOf = (lang) => (BT.I18N[lang] ? BT.I18N[lang].courses : []);
  /* Kurs einer Sprache für eine Tastatur (ohne Angabe oder unbekannt: der Standardkurs) */
  BT.courseFor = (lang, layout) => { const cs = BT.coursesOf(lang); return cs.find((c) => c.layout === layout) || cs[0]; };

  /* Browsersprachen als [{ lang: 'de', region: 'CH' }, …] */
  const browserTags = () => {
    const nav = typeof navigator !== 'undefined' ? navigator : {};
    const list = Array.isArray(nav.languages) && nav.languages.length ? nav.languages : [nav.language || ''];
    return list.map((tag) => {
      const parts = String(tag).split('-');
      const region = parts.slice(1).find((p) => /^([A-Za-z]{2}|\d{3})$/.test(p));   /* auch es-419 (Lateinamerika) */
      return { lang: parts[0].toLowerCase(), region: region ? region.toUpperCase() : null };
    });
  };

  BT.guessLang = () => {
    const hit = browserTags().find((t) => BT.I18N[t.lang]);
    return hit ? hit.lang : BT.DEFAULT_LANG;
  };

  /* Tastatur zur Sprache raten: Die Region der Browsersprache entscheidet (de-CH -> Schweizer Tastatur) */
  BT.guessLayout = (lang) => {
    const regions = browserTags().filter((t) => t.lang === lang && t.region).map((t) => t.region);
    const cs = BT.coursesOf(lang);
    for (const r of regions) {
      const c = cs.find((x) => (x.regions || []).includes(r));
      if (c) return c.layout;
    }
    return cs.length ? cs[0].layout : null;
  };

  /* Einen Kurs aus einem vorhandenen ableiten (gleiche Sprache, andere Tastatur oder Region).
   *   o.spell(text)  – regionale Schreibweise; wird auf alle Kurstexte und (über setLang) auf die Oberfläche angewendet
   *   o.lessons      – { id: { …Änderungen } | null }   Lektion anpassen oder weglassen
   *   o.after        – { id: [ …neue Lektionen ] }      Lektionen hinter einer vorhandenen einfügen
   *   alles andere (id, layout, keyboard, regions, locale, words …) ersetzt den Wert des Basiskurses */
  BT.deriveCourse = (base, o) => {
    const sp = o.spell || ((x) => x);
    const uniq = (a) => [...new Set(a)];
    const lessons = [];
    base.lessons.forEach((L) => {
      const patch = (o.lessons || {})[L.id];
      if (patch !== null) {
        const n = Object.assign({}, L, { title: sp(L.title), intro: sp(L.intro), tip: sp(L.tip) }, patch || {});
        lessons.push(n);
      }
      ((o.after || {})[L.id] || []).forEach((x) => lessons.push(x));
    });
    const rest = Object.assign({}, o);
    ['lessons', 'after'].forEach((k) => delete rest[k]);
    return Object.assign({}, base, {
      worlds: base.worlds.map((w) => Object.assign({}, w, { name: sp(w.name), desc: sp(w.desc) })),
      words: uniq(base.words.map(sp)),
      sentences: uniq(base.sentences.map(sp)),
      numberSentences: uniq(base.numberSentences.map(sp)),
      interjections: Object.fromEntries(Object.entries(base.interjections).map(([k, v]) => [k, uniq(v.map(sp))])),
    }, rest, { lessons });
  };

  /* Sprachpaket in regionaler Schreibweise (z. B. Schweiz: ss statt ß) – einmal erzeugt, dann wiederverwendet */
  const spelled = new Map();
  function spellPack(pack, course) {
    if (!course.spell) return pack;
    if (spelled.has(course)) return spelled.get(course);
    const sp = course.spell;
    const map = (x) => {
      if (typeof x === 'string') return sp(x);
      if (typeof x === 'function') return (...a) => map(x(...a));
      if (Array.isArray(x)) return x.map(map);
      if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, map(v)]));
      return x;
    };
    const out = Object.assign({}, pack);
    ['ui', 'fingers', 'fingerTypes', 'keyNames', 'levelTitles', 'racers', 'tips', 'praise', 'achievements', 'guide'].forEach((k) => { out[k] = map(pack[k]); });
    spelled.set(course, out);
    return out;
  }

  /* Sprache und Tastatur setzen. Ohne (oder mit unbekannter) Tastatur gilt der Standardkurs der Sprache. */
  BT.setLang = (code, layout) => {
    if (!BT.I18N[code]) code = BT.DEFAULT_LANG;
    const c = BT.courseFor(code, layout);
    const pack = spellPack(BT.I18N[code], c);
    BT.lang = code;
    BT.locale = pack;
    BT.course = c;
    BT.useLayout(c.layout);
    BT.COURSE_ID = c.id;
    BT.WORLDS = c.worlds;
    BT.LESSONS = c.lessons;
    BT.WORDS = c.words;
    BT.SENTENCES = c.sentences;
    BT.NUMBER_SENTENCES = c.numberSentences;
    BT.INTERJECTIONS = c.interjections;
    BT.TIPS = pack.tips;
    BT.PRAISE = pack.praise;
    BT.LEVEL_TITLES = pack.levelTitles;
    BT.KEY_NAMES = pack.keyNames;
    BT.FINGER_TYPES = pack.fingerTypes;
    Object.entries(pack.fingers).forEach(([id, f]) => {
      BT.FINGERS[id].name = f.name;
      BT.FINGERS[id].dat = f.dat || f.name;
    });
    if (typeof document !== 'undefined') {
      document.documentElement.lang = c.locale || code;
      document.title = BT.t('app.title');
    }
  };

  BT.fmt = {
    int: (n) => Math.round(Number(n) || 0).toLocaleString(BT.course.locale || BT.locale.meta.locale),
    date: (ts, opts) => new Date(ts).toLocaleDateString(BT.course.locale || BT.locale.meta.locale, opts),
  };
})(window.BT);
