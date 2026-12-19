'use strict';
/* TastaturTrainer – English on the UK keyboard (QWERTY)
 * Derived from the US course: same interface, same lessons – with British spelling and words. */
(function (BT) {
  const en = BT.I18N.en;
  const WORDS = { color: 'colour', gray: 'grey', practiced: 'practised', practicing: 'practising', period: 'full stop',
    soccer: 'football', truck: 'lorry', cookie: 'biscuit', toward: 'towards' };
  const keepCase = (from, to) => (from[0] === from[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to);
  const spell = (s) => s
    .replace(/\bfire truck\b/g, 'fire engine')
    .replace(/\bIn the fall\b/g, 'In autumn')
    .replace(/\b(P|p)ractice (your|now|while|on)\b/g, '$1ractise $2')
    .replace(/\bto practice\b/g, 'to practise')
    .replace(/\b(color|gray|practiced|practicing|period|soccer|truck|cookie|toward)(?![a-z])/gi, (w) => keepCase(w, WORDS[w.toLowerCase()]));

  en.courses.push(BT.deriveCourse(en.courses[0], {
    id: 'enuk', layout: 'uk', keyboard: 'UK keyboard (QWERTY)', regions: ['GB', 'IE'], locale: 'en-GB', spell,
  }));
})(window.BT);
