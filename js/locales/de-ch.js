'use strict';
/* TastaturTrainer – Deutsch auf der Schweizer Tastatur (QWERTZ, deutsche Belegung)
 * Abgeleitet vom deutschen Kurs: gleiche Oberfläche, gleiche Wörter – aber ss statt ß,
 * und die großen Umlaute Ä Ö Ü entstehen über die Tottaste ¨. */
(function (BT) {
  const de = BT.I18N.de;

  de.courses.push(BT.deriveCourse(de.courses[0], {
    id: 'dech', layout: 'chde', keyboard: 'Schweizer Tastatur (QWERTZ)', regions: ['CH', 'LI'], locale: 'de-CH',
    spell: (s) => s.replace(/ß/g, 'ss'),
    lessons: {
      tz: { intro: 'Die Zeigefinger gehen nach oben zur Mitte: links zum <b>T</b>, rechts zum <b>Z</b>. Auf Schweizer Tastaturen liegt das Z oben in der Mitte!' },
      umlauts: { title: 'Ü und Ä', keys: ['ü', 'ä'],
        intro: 'Der rechte kleine Finger hat viel zu tun: <b>Ü</b> liegt rechts neben P und <b>Ä</b> liegt rechts neben Ö. Ein ß gibt es auf der Schweizer Tastatur nicht – in der Schweiz schreibt man dafür <b>ss</b>.' },
      punct: { intro: 'Ausrufezeichen, Fragezeichen und Doppelpunkt brauchen die Umschalttaste: <b>!</b> ist ⇧ + ¨ (rechts neben Ü), <b>?</b> ist ⇧ + \' (rechts neben der 0) und <b>:</b> ist ⇧ + Punkt.' },
    },
    after: {
      shift: [{ id: 'caps-umlauts', world: 3, title: 'Grosse Umlaute: Ä, Ö, Ü', keys: ['Ä', 'Ö', 'Ü'],
        intro: 'Auf der Schweizer Tastatur brauchen die grossen Umlaute zwei Schritte. Zuerst tippst du die Taste <b>¨</b> (rechts neben Ü) – dabei erscheint noch nichts. Danach tippst du den grossen Buchstaben: <b>¨</b> und dann ⇧ + A ergibt <b>Ä</b>. Genauso entstehen <b>Ö</b> und <b>Ü</b>.',
        tip: 'Die Taste ¨ wartet auf den nächsten Buchstaben und setzt ihm die Pünktchen auf.' }],
    },
  }));
})(window.BT);
