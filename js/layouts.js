'use strict';
/* TastaturTrainer – Tastatur-Layouts und Finger
 *
 * Ein Layout beschreibt nur die Tastatur – unabhängig von Sprache und Kurs (die stehen in js/locales/*.js):
 *   home  – Grundstellung (Finger -> Zeichen)
 *   dead  – Zeichen, die auf diesem Layout Tottasten sind (erst Akzent, dann Buchstabe: ´ + e = é)
 *   rows  – Tasten: k(normal, mit Umschalt, Finger, { w: Breite, alt: mit AltGr, altShift: mit AltGr+Umschalt })
 * Beschrieben sind PC-Tastaturen (Windows, Linux). Auf dem Mac liegen die AltGr-Zeichen teils woanders (@ = ⌥ + L);
 * getippt werden können sie trotzdem, nur der Hinweis zeigt dann die PC-Taste.
 * Neues Layout: siehe CONTRIBUTING.md */
(function (BT) {
  /* Fingernamen werden von der Sprachdatei ergänzt (name, dat) */
  BT.FINGERS = {
    LP: { type: 'pinky', hand: 'L' }, LR: { type: 'ring', hand: 'L' }, LM: { type: 'middle', hand: 'L' },
    LI: { type: 'index', hand: 'L' }, LT: { type: 'thumb', hand: 'L' }, RT: { type: 'thumb', hand: 'R' },
    RI: { type: 'index', hand: 'R' }, RM: { type: 'middle', hand: 'R' }, RR: { type: 'ring', hand: 'R' },
    RP: { type: 'pinky', hand: 'R' }, TH: { type: 'thumb', hand: 'B' },
  };

  const k = (base, shift, finger, x) => Object.assign({ base, shift, finger }, typeof x === 'number' ? { w: x } : x);
  const s = (code, label, w, finger) => ({ code, label, w, finger: finger || null, special: true });
  const enter1 = () => Object.assign(s('Enter', '↵', 1.5, 'RP'), { seg1: true });
  const enter2 = () => Object.assign(s('Enter', '', 1.25, 'RP'), { seg2: true });
  const bottom = (ctrl, altGr) => [s('CtrlLeft', ctrl, 1.5), s('MetaLeft', '⊞', 1.25), s('AltLeft', 'Alt', 1.25), s('Space', '', 6.5, 'TH'),
    s('AltRight', altGr, 1.25, 'RT'), s('Menu', '☰', 1.25), s('CtrlRight', ctrl, 2)];

  /* Tottaste + Buchstabe = zusammengesetztes Zeichen */
  BT.COMPOSE = {};
  Object.entries({
    '´': 'aá eé ií oó uú yý AÁ EÉ IÍ OÓ UÚ YÝ',
    '`': 'aà eè iì oò uù AÀ EÈ IÌ OÒ UÙ',
    '^': 'aâ eê iî oô uû AÂ EÊ IÎ OÔ UÛ',
    '¨': 'aä eë iï oö uü yÿ AÄ EË IÏ OÖ UÜ',
    '~': 'aã nñ oõ AÃ NÑ OÕ',
  }).forEach(([d, list]) => { BT.COMPOSE[d] = {}; list.split(' ').forEach((p) => { BT.COMPOSE[d][p[0]] = p[1]; }); });

  /* Weitere XKB-Tottasten der Schweizer französischen Belegung.
   * Ohne eigenes Abstandszeichen dient der kombinierende Akzent als Beschriftung. */
  const chfrAccents = {
    '˛': '\u0328', '˚': '\u030a', '¯': '\u0304', '˝': '\u030b', 'ˇ': '\u030c', '˘': '\u0306',
    '˙': '\u0307', '\u0309': '\u0309', '\u031b': '\u031b', '\u0323': '\u0323',
  };
  Object.entries(chfrAccents).forEach(([d, mark]) => {
    const table = BT.COMPOSE[d] = {};
    for (const c of 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ') {
      const composed = (c + mark).normalize('NFC');
      if (composed.length === 1) table[c] = composed;
    }
  });

  BT.LAYOUTS = {
    /* Deutschland, Österreich (ISO) */
    qwertz: {
      home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: 'ö' },
      dead: '^´`',
      rows: [
        [k('^', '°', 'LP'), k('1', '!', 'LP'), k('2', '"', 'LR', { alt: '²' }), k('3', '§', 'LM', { alt: '³' }), k('4', '$', 'LI'), k('5', '%', 'LI'), k('6', '&', 'RI'), k('7', '/', 'RI', { alt: '{' }), k('8', '(', 'RM', { alt: '[' }), k('9', ')', 'RR', { alt: ']' }), k('0', '=', 'RP', { alt: '}' }), k('ß', '?', 'RP', { alt: '\\' }), k('´', '`', 'RP'), s('Backspace', '⌫', 2, 'RP')],
        [s('Tab', 'Tab', 1.5, 'LP'), k('q', 'Q', 'LP', { alt: '@' }), k('w', 'W', 'LR'), k('e', 'E', 'LM', { alt: '€' }), k('r', 'R', 'LI'), k('t', 'T', 'LI'), k('z', 'Z', 'RI'), k('u', 'U', 'RI'), k('i', 'I', 'RM'), k('o', 'O', 'RR'), k('p', 'P', 'RP'), k('ü', 'Ü', 'RP'), k('+', '*', 'RP', { alt: '~' }), enter1()],
        [s('CapsLock', '⇪', 1.75, 'LP'), k('a', 'A', 'LP'), k('s', 'S', 'LR'), k('d', 'D', 'LM'), k('f', 'F', 'LI'), k('g', 'G', 'LI'), k('h', 'H', 'RI'), k('j', 'J', 'RI'), k('k', 'K', 'RM'), k('l', 'L', 'RR'), k('ö', 'Ö', 'RP'), k('ä', 'Ä', 'RP'), k('#', "'", 'RP'), enter2()],
        [s('ShiftLeft', '⇧', 1.25, 'LP'), k('<', '>', 'LP', { alt: '|' }), k('y', 'Y', 'LP'), k('x', 'X', 'LR'), k('c', 'C', 'LM'), k('v', 'V', 'LI'), k('b', 'B', 'LI'), k('n', 'N', 'RI'), k('m', 'M', 'RI', { alt: 'µ' }), k(',', ';', 'RM'), k('.', ':', 'RR'), k('-', '_', 'RP'), s('ShiftRight', '⇧', 2.75, 'RP')],
        bottom('Strg', 'Alt Gr'),
      ],
    },
    /* Schweiz, deutsche Belegung (ISO): ü ö ä direkt, große Umlaute über die Tottaste ¨ */
    chde: {
      home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: 'ö' },
      dead: '^`~´¨',
      rows: [
        [k('§', '°', 'LP'), k('1', '+', 'LP', { alt: '¦' }), k('2', '"', 'LR', { alt: '@' }), k('3', '*', 'LM', { alt: '#' }), k('4', 'ç', 'LI'), k('5', '%', 'LI'), k('6', '&', 'RI', { alt: '¬' }), k('7', '/', 'RI', { alt: '|' }), k('8', '(', 'RM', { alt: '¢' }), k('9', ')', 'RR'), k('0', '=', 'RP'), k("'", '?', 'RP', { alt: '´' }), k('^', '`', 'RP', { alt: '~' }), s('Backspace', '⌫', 2, 'RP')],
        [s('Tab', 'Tab', 1.5, 'LP'), k('q', 'Q', 'LP'), k('w', 'W', 'LR'), k('e', 'E', 'LM', { alt: '€' }), k('r', 'R', 'LI'), k('t', 'T', 'LI'), k('z', 'Z', 'RI'), k('u', 'U', 'RI'), k('i', 'I', 'RM'), k('o', 'O', 'RR'), k('p', 'P', 'RP'), k('ü', 'è', 'RP', { alt: '[' }), k('¨', '!', 'RP', { alt: ']' }), enter1()],
        [s('CapsLock', '⇪', 1.75, 'LP'), k('a', 'A', 'LP'), k('s', 'S', 'LR'), k('d', 'D', 'LM'), k('f', 'F', 'LI'), k('g', 'G', 'LI'), k('h', 'H', 'RI'), k('j', 'J', 'RI'), k('k', 'K', 'RM'), k('l', 'L', 'RR'), k('ö', 'é', 'RP'), k('ä', 'à', 'RP', { alt: '{' }), k('$', '£', 'RP', { alt: '}' }), enter2()],
        [s('ShiftLeft', '⇧', 1.25, 'LP'), k('<', '>', 'LP', { alt: '\\' }), k('y', 'Y', 'LP'), k('x', 'X', 'LR'), k('c', 'C', 'LM'), k('v', 'V', 'LI'), k('b', 'B', 'LI'), k('n', 'N', 'RI'), k('m', 'M', 'RI'), k(',', ';', 'RM'), k('.', ':', 'RR'), k('-', '_', 'RP'), s('ShiftRight', '⇧', 2.75, 'RP')],
        bottom('Ctrl', 'Alt Gr'),
      ],
    },
    /* Schweiz, französische Belegung (ISO): wie chde, aber è é à direkt;
     * AltGr und Umschalt+AltGr nach XKB ch(fr). */
    chfr: {
      home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: 'é' },
      dead: '^`~´¨' + Object.keys(chfrAccents).join(''),
      rows: [
        [
          k('§', '°', 'LP', { alt: '¬', altShift: '¬' }), k('1', '+', 'LP', { alt: '|', altShift: '¡' }),
          k('2', '"', 'LR', { alt: '@', altShift: '⅛' }), k('3', '*', 'LM', { alt: '#', altShift: '£' }),
          k('4', 'ç', 'LI', { alt: '¼', altShift: '$' }), k('5', '%', 'LI', { alt: '½', altShift: '⅜' }),
          k('6', '&', 'RI', { alt: '¬', altShift: '⅝' }), k('7', '/', 'RI', { alt: '|', altShift: '⅞' }),
          k('8', '(', 'RM', { alt: '¢', altShift: '™' }), k('9', ')', 'RR', { alt: ']', altShift: '±' }),
          k('0', '=', 'RP', { alt: '}', altShift: '°' }), k("'", '?', 'RP', { alt: '´', altShift: '¿' }),
          k('^', '`', 'RP', { alt: '~', altShift: '˛' }), s('Backspace', '⌫', 2, 'RP'),
        ],
        [
          s('Tab', 'Tab', 1.5, 'LP'), k('q', 'Q', 'LP', { alt: '@', altShift: 'Ω' }),
          k('w', 'W', 'LR', { alt: 'ſ', altShift: '§' }), k('e', 'E', 'LM', { alt: '€', altShift: 'E' }),
          k('r', 'R', 'LI', { alt: '¶', altShift: '®' }), k('t', 'T', 'LI', { alt: 'ŧ', altShift: 'Ŧ' }),
          k('z', 'Z', 'RI', { alt: '←', altShift: '¥' }), k('u', 'U', 'RI', { alt: '↓', altShift: '↑' }),
          k('i', 'I', 'RM', { alt: '→', altShift: 'ı' }), k('o', 'O', 'RR', { alt: 'œ', altShift: 'Œ' }),
          k('p', 'P', 'RP', { alt: 'þ', altShift: 'Þ' }), k('è', 'ü', 'RP', { alt: '[', altShift: '˚' }),
          k('¨', '!', 'RP', { alt: ']', altShift: '¯' }), enter1(),
        ],
        [
          s('CapsLock', '⇪', 1.75, 'LP'), k('a', 'A', 'LP', { alt: 'æ', altShift: 'Æ' }),
          k('s', 'S', 'LR', { alt: 'ß', altShift: 'ẞ' }), k('d', 'D', 'LM', { alt: 'ð', altShift: 'Ð' }),
          k('f', 'F', 'LI', { alt: 'đ', altShift: 'ª' }), k('g', 'G', 'LI', { alt: 'ŋ', altShift: 'Ŋ' }),
          k('h', 'H', 'RI', { alt: 'ħ', altShift: 'Ħ' }), k('j', 'J', 'RI', { alt: '\u0309', altShift: '\u031b' }),
          k('k', 'K', 'RM', { alt: 'ĸ', altShift: '&' }), k('l', 'L', 'RR', { alt: 'ł', altShift: 'Ł' }),
          k('é', 'ö', 'RP', { alt: '´', altShift: '˝' }), k('à', 'ä', 'RP', { alt: '{', altShift: 'ˇ' }),
          k('$', '£', 'RP', { alt: '}', altShift: '˘' }), enter2(),
        ],
        [
          s('ShiftLeft', '⇧', 1.25, 'LP'), k('<', '>', 'LP', { alt: '\\', altShift: '¦' }),
          k('y', 'Y', 'LP', { alt: '«', altShift: '<' }), k('x', 'X', 'LR', { alt: '»', altShift: '>' }),
          k('c', 'C', 'LM', { alt: '¢', altShift: '©' }), k('v', 'V', 'LI', { alt: '„', altShift: '‚' }),
          k('b', 'B', 'LI', { alt: '“', altShift: '‘' }), k('n', 'N', 'RI', { alt: '”', altShift: '’' }),
          k('m', 'M', 'RI', { alt: 'µ', altShift: 'º' }), k(',', ';', 'RM', { alt: '•', altShift: '×' }),
          k('.', ':', 'RR', { alt: '·', altShift: '÷' }), k('-', '_', 'RP', { alt: '\u0323', altShift: '˙' }),
          s('ShiftRight', '⇧', 2.75, 'RP'),
        ],
        bottom('Ctrl', 'Alt Gr'),
      ],
    },
    /* USA (ANSI) */
    us: {
      ansi: true,
      home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: ';' },
      rows: [
        [k('`', '~', 'LP'), k('1', '!', 'LP'), k('2', '@', 'LR'), k('3', '#', 'LM'), k('4', '$', 'LI'), k('5', '%', 'LI'), k('6', '^', 'RI'), k('7', '&', 'RI'), k('8', '*', 'RM'), k('9', '(', 'RR'), k('0', ')', 'RP'), k('-', '_', 'RP'), k('=', '+', 'RP'), s('Backspace', '⌫', 2, 'RP')],
        [s('Tab', 'Tab', 1.5, 'LP'), k('q', 'Q', 'LP'), k('w', 'W', 'LR'), k('e', 'E', 'LM'), k('r', 'R', 'LI'), k('t', 'T', 'LI'), k('y', 'Y', 'RI'), k('u', 'U', 'RI'), k('i', 'I', 'RM'), k('o', 'O', 'RR'), k('p', 'P', 'RP'), k('[', '{', 'RP'), k(']', '}', 'RP'), k('\\', '|', 'RP', 1.5)],
        [s('CapsLock', '⇪', 1.75, 'LP'), k('a', 'A', 'LP'), k('s', 'S', 'LR'), k('d', 'D', 'LM'), k('f', 'F', 'LI'), k('g', 'G', 'LI'), k('h', 'H', 'RI'), k('j', 'J', 'RI'), k('k', 'K', 'RM'), k('l', 'L', 'RR'), k(';', ':', 'RP'), k("'", '"', 'RP'), s('Enter', '↵', 2.25, 'RP')],
        [s('ShiftLeft', '⇧', 2.25, 'LP'), k('z', 'Z', 'LP'), k('x', 'X', 'LR'), k('c', 'C', 'LM'), k('v', 'V', 'LI'), k('b', 'B', 'LI'), k('n', 'N', 'RI'), k('m', 'M', 'RI'), k(',', '<', 'RM'), k('.', '>', 'RR'), k('/', '?', 'RP'), s('ShiftRight', '⇧', 2.75, 'RP')],
        bottom('Ctrl', 'Alt'),
      ],
    },
    /* Spanien (ISO): ñ direkt, Akzente über die Tottaste ´ (á é í ó ú), ü über ¨ */
    es: {
      home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: 'ñ' },
      dead: '`^´¨',
      rows: [
        [k('º', 'ª', 'LP', { alt: '\\' }), k('1', '!', 'LP', { alt: '|' }), k('2', '"', 'LR', { alt: '@' }), k('3', '·', 'LM', { alt: '#' }), k('4', '$', 'LI', { alt: '~' }), k('5', '%', 'LI'), k('6', '&', 'RI', { alt: '¬' }), k('7', '/', 'RI'), k('8', '(', 'RM'), k('9', ')', 'RR'), k('0', '=', 'RP'), k("'", '?', 'RP'), k('¡', '¿', 'RP'), s('Backspace', '⌫', 2, 'RP')],
        [s('Tab', 'Tab', 1.5, 'LP'), k('q', 'Q', 'LP'), k('w', 'W', 'LR'), k('e', 'E', 'LM', { alt: '€' }), k('r', 'R', 'LI'), k('t', 'T', 'LI'), k('y', 'Y', 'RI'), k('u', 'U', 'RI'), k('i', 'I', 'RM'), k('o', 'O', 'RR'), k('p', 'P', 'RP'), k('`', '^', 'RP', { alt: '[' }), k('+', '*', 'RP', { alt: ']' }), enter1()],
        [s('CapsLock', '⇪', 1.75, 'LP'), k('a', 'A', 'LP'), k('s', 'S', 'LR'), k('d', 'D', 'LM'), k('f', 'F', 'LI'), k('g', 'G', 'LI'), k('h', 'H', 'RI'), k('j', 'J', 'RI'), k('k', 'K', 'RM'), k('l', 'L', 'RR'), k('ñ', 'Ñ', 'RP'), k('´', '¨', 'RP', { alt: '{' }), k('ç', 'Ç', 'RP', { alt: '}' }), enter2()],
        [s('ShiftLeft', '⇧', 1.25, 'LP'), k('<', '>', 'LP'), k('z', 'Z', 'LP'), k('x', 'X', 'LR'), k('c', 'C', 'LM'), k('v', 'V', 'LI'), k('b', 'B', 'LI'), k('n', 'N', 'RI'), k('m', 'M', 'RI'), k(',', ';', 'RM'), k('.', ':', 'RR'), k('-', '_', 'RP'), s('ShiftRight', '⇧', 2.75, 'RP')],
        bottom('Ctrl', 'Alt Gr'),
      ],
    },
    /* Lateinamerika (ISO): wie Spanien mit ñ, aber ´ ¨ rechts neben P, ¿ ¡ vertauscht, @ auf AltGr+Q, { } neben Ñ */
    latam: {
      home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: 'ñ' },
      dead: '`^´¨',
      rows: [
        [k('|', '°', 'LP', { alt: '¬' }), k('1', '!', 'LP'), k('2', '"', 'LR'), k('3', '#', 'LM'), k('4', '$', 'LI'), k('5', '%', 'LI'), k('6', '&', 'RI'), k('7', '/', 'RI'), k('8', '(', 'RM'), k('9', ')', 'RR'), k('0', '=', 'RP'), k("'", '?', 'RP', { alt: '\\' }), k('¿', '¡', 'RP'), s('Backspace', '⌫', 2, 'RP')],
        [s('Tab', 'Tab', 1.5, 'LP'), k('q', 'Q', 'LP', { alt: '@' }), k('w', 'W', 'LR'), k('e', 'E', 'LM'), k('r', 'R', 'LI'), k('t', 'T', 'LI'), k('y', 'Y', 'RI'), k('u', 'U', 'RI'), k('i', 'I', 'RM'), k('o', 'O', 'RR'), k('p', 'P', 'RP'), k('´', '¨', 'RP'), k('+', '*', 'RP', { alt: '~' }), enter1()],
        [s('CapsLock', '⇪', 1.75, 'LP'), k('a', 'A', 'LP'), k('s', 'S', 'LR'), k('d', 'D', 'LM'), k('f', 'F', 'LI'), k('g', 'G', 'LI'), k('h', 'H', 'RI'), k('j', 'J', 'RI'), k('k', 'K', 'RM'), k('l', 'L', 'RR'), k('ñ', 'Ñ', 'RP'), k('{', '[', 'RP', { alt: '^' }), k('}', ']', 'RP', { alt: '`' }), enter2()],
        [s('ShiftLeft', '⇧', 1.25, 'LP'), k('<', '>', 'LP'), k('z', 'Z', 'LP'), k('x', 'X', 'LR'), k('c', 'C', 'LM'), k('v', 'V', 'LI'), k('b', 'B', 'LI'), k('n', 'N', 'RI'), k('m', 'M', 'RI'), k(',', ';', 'RM'), k('.', ':', 'RR'), k('-', '_', 'RP'), s('ShiftRight', '⇧', 2.75, 'RP')],
        bottom('Ctrl', 'Alt Gr'),
      ],
    },
    /* Polen („Programmierer“-Belegung, ANSI): wie USA, polnische Buchstaben mit AltGr (ą ć ę ł ń ó ś ź ż) */
    pl: {
      ansi: true,
      home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: ';' },
      rows: [
        [k('`', '~', 'LP'), k('1', '!', 'LP'), k('2', '@', 'LR'), k('3', '#', 'LM'), k('4', '$', 'LI'), k('5', '%', 'LI'), k('6', '^', 'RI'), k('7', '&', 'RI'), k('8', '*', 'RM'), k('9', '(', 'RR'), k('0', ')', 'RP'), k('-', '_', 'RP'), k('=', '+', 'RP'), s('Backspace', '⌫', 2, 'RP')],
        [s('Tab', 'Tab', 1.5, 'LP'), k('q', 'Q', 'LP'), k('w', 'W', 'LR'), k('e', 'E', 'LM', { alt: 'ę', altShift: 'Ę' }), k('r', 'R', 'LI'), k('t', 'T', 'LI'), k('y', 'Y', 'RI'), k('u', 'U', 'RI', { alt: '€' }), k('i', 'I', 'RM'), k('o', 'O', 'RR', { alt: 'ó', altShift: 'Ó' }), k('p', 'P', 'RP'), k('[', '{', 'RP'), k(']', '}', 'RP'), k('\\', '|', 'RP', 1.5)],
        [s('CapsLock', '⇪', 1.75, 'LP'), k('a', 'A', 'LP', { alt: 'ą', altShift: 'Ą' }), k('s', 'S', 'LR', { alt: 'ś', altShift: 'Ś' }), k('d', 'D', 'LM'), k('f', 'F', 'LI'), k('g', 'G', 'LI'), k('h', 'H', 'RI'), k('j', 'J', 'RI'), k('k', 'K', 'RM'), k('l', 'L', 'RR', { alt: 'ł', altShift: 'Ł' }), k(';', ':', 'RP'), k("'", '"', 'RP'), s('Enter', '↵', 2.25, 'RP')],
        [s('ShiftLeft', '⇧', 2.25, 'LP'), k('z', 'Z', 'LP', { alt: 'ż', altShift: 'Ż' }), k('x', 'X', 'LR', { alt: 'ź', altShift: 'Ź' }), k('c', 'C', 'LM', { alt: 'ć', altShift: 'Ć' }), k('v', 'V', 'LI'), k('b', 'B', 'LI'), k('n', 'N', 'RI', { alt: 'ń', altShift: 'Ń' }), k('m', 'M', 'RI'), k(',', '<', 'RM'), k('.', '>', 'RR'), k('/', '?', 'RP'), s('ShiftRight', '⇧', 2.75, 'RP')],
        bottom('Ctrl', 'Alt Gr'),
      ],
    },
    /* Vereinigtes Königreich (ISO) */
    uk: {
      home: { LP: 'a', LR: 's', LM: 'd', LI: 'f', RI: 'j', RM: 'k', RR: 'l', RP: ';' },
      rows: [
        [k('`', '¬', 'LP', { alt: '¦' }), k('1', '!', 'LP'), k('2', '"', 'LR'), k('3', '£', 'LM'), k('4', '$', 'LI', { alt: '€' }), k('5', '%', 'LI'), k('6', '^', 'RI'), k('7', '&', 'RI'), k('8', '*', 'RM'), k('9', '(', 'RR'), k('0', ')', 'RP'), k('-', '_', 'RP'), k('=', '+', 'RP'), s('Backspace', '⌫', 2, 'RP')],
        [s('Tab', 'Tab', 1.5, 'LP'), k('q', 'Q', 'LP'), k('w', 'W', 'LR'), k('e', 'E', 'LM', { alt: 'é', altShift: 'É' }), k('r', 'R', 'LI'), k('t', 'T', 'LI'), k('y', 'Y', 'RI'), k('u', 'U', 'RI', { alt: 'ú', altShift: 'Ú' }), k('i', 'I', 'RM', { alt: 'í', altShift: 'Í' }), k('o', 'O', 'RR', { alt: 'ó', altShift: 'Ó' }), k('p', 'P', 'RP'), k('[', '{', 'RP'), k(']', '}', 'RP'), enter1()],
        [s('CapsLock', '⇪', 1.75, 'LP'), k('a', 'A', 'LP', { alt: 'á', altShift: 'Á' }), k('s', 'S', 'LR'), k('d', 'D', 'LM'), k('f', 'F', 'LI'), k('g', 'G', 'LI'), k('h', 'H', 'RI'), k('j', 'J', 'RI'), k('k', 'K', 'RM'), k('l', 'L', 'RR'), k(';', ':', 'RP'), k("'", '@', 'RP'), k('#', '~', 'RP'), enter2()],
        [s('ShiftLeft', '⇧', 1.25, 'LP'), k('\\', '|', 'LP'), k('z', 'Z', 'LP'), k('x', 'X', 'LR'), k('c', 'C', 'LM'), k('v', 'V', 'LI'), k('b', 'B', 'LI'), k('n', 'N', 'RI'), k('m', 'M', 'RI'), k(',', '<', 'RM'), k('.', '>', 'RR'), k('/', '?', 'RP'), s('ShiftRight', '⇧', 2.75, 'RP')],
        bottom('Ctrl', 'Alt Gr'),
      ],
    },
  };

  /* Physische Tasten (KeyboardEvent.code) je Reihe – damit erkennt die App, welche Tottaste gedrückt wurde */
  const D = ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal'];
  const Q = ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight'];
  const A = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote'];
  const Z = ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash'];
  const physRows = (ansi) => (ansi ? [D, Q.concat('Backslash'), A, Z] : [D, Q, A.concat('Backslash'), ['IntlBackslash'].concat(Z)]);

  /* Aktives Layout setzen: KEYBOARD, CHAR_MAP, DEAD_KEYS und HOME werden neu aufgebaut.
   * CHAR_MAP[zeichen] = { key, shift, alt }            – eine Taste (ggf. mit Umschalt und/oder AltGr)
   *                   = { key, shift, alt, dead, from } – erst die Tottaste `dead`, dann das Zeichen `from` */
  BT.useLayout = (id) => {
    const L = BT.LAYOUTS[id] || BT.LAYOUTS.qwertz;
    BT.LAYOUT_ID = BT.LAYOUTS[id] ? id : 'qwertz';
    BT.KEYBOARD = L.rows;
    BT.HOME = L.home;
    const map = BT.CHAR_MAP = {};
    const dead = BT.DEAD_KEYS = {};
    const isDead = (ch) => (L.dead || '').includes(ch);
    const phys = physRows(L.ansi);
    let space = null;
    const levels = [];
    L.rows.forEach((row, r) => {
      let n = 0;
      row.forEach((key, c) => {
        key.id = key.code || ('K' + r + '_' + c);
        if (key.id === 'Space') space = key;
        if (key.special) return;
        key.phys = (phys[r] || [])[n++] || null;
        levels.push([key.base, key, false, false], [key.shift, key, true, false]);
        if (key.alt) levels.push([key.alt, key, false, true]);
        if (key.altShift) levels.push([key.altShift, key, true, true]);
      });
    });
    /* einfache Ebenen (normal, Umschalt) haben Vorrang vor AltGr */
    levels.sort((a, b) => a[3] - b[3]).forEach(([ch, key, shift, alt]) => {
      if (isDead(ch)) { if (!dead[ch]) dead[ch] = { key, shift, alt, ch }; return; }
      if (!map[ch]) map[ch] = { key, shift, alt };
    });
    map[' '] = { key: space, shift: false, alt: false };
    Object.values(dead).forEach((d) => {
      Object.entries(BT.COMPOSE[d.ch] || {}).forEach(([from, to]) => {
        const m = map[from];
        if (m && !m.dead && !map[to]) map[to] = { key: m.key, shift: m.shift, alt: m.alt, dead: d, from };
      });
    });
    /* der Akzent allein: Tottaste, dann Leertaste */
    Object.values(dead).forEach((d) => { if (!map[d.ch]) map[d.ch] = { key: space, shift: false, alt: false, dead: d, from: ' ' }; });
  };

  /* Welche Ebenen einer Taste gibt es? (für die Bildschirmtastatur) */
  BT.keyChars = (key) => [key.base, key.shift, key.alt, key.altShift].filter(Boolean);

  /* Umschalttaste immer mit der anderen Hand */
  BT.shiftFor = (key) => (BT.FINGERS[key.finger].hand === 'L'
    ? { id: 'ShiftRight', finger: 'RP' }
    : { id: 'ShiftLeft', finger: 'LP' });

  /* Tastendrücke für ein Zeichen, in der Reihenfolge des Tippens: meist einer, mit Tottaste zwei */
  BT.stepsFor = (ch) => {
    const m = BT.CHAR_MAP[ch];
    if (!m) return [];
    return m.dead ? [m.dead, m] : [m];
  };
  /* IDs der Tasten, die bei einem Tastendruck gleichzeitig gedrückt werden */
  BT.stepKeyIds = (st) => {
    const ids = [st.key.id];
    if (st.shift) ids.push(BT.shiftFor(st.key).id);
    if (st.alt) ids.push('AltRight');
    return ids;
  };
  BT.stepFingers = (st) => {
    const f = st.key.finger;
    const list = f === 'TH' ? ['LT', 'RT'] : [f];
    if (st.shift) list.push(BT.shiftFor(st.key).finger);
    if (st.alt) list.push('RT');
    return list;
  };
  /* Alle Finger, die für ein Zeichen gebraucht werden */
  BT.fingersFor = (ch) => [...new Set(BT.stepsFor(ch).flatMap(BT.stepFingers))];

  BT.useLayout('qwertz');
})(window.BT);
