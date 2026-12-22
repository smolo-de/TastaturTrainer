'use strict';
/* TastaturTrainer – Español con el teclado latinoamericano (QWERTY).
 * Derivado del curso de España: misma interfaz y mismas lecciones. Cambian la posición de la tecla ´,
 * el orden de ¿ y ¡ y algunas palabras. */
(function (BT) {
  const es = BT.I18N.es;
  const spell = (s) => s.replace(/\bzumo(s?)\b/g, 'jugo$1').replace(/\bZumo(s?)\b/g, 'Jugo$1');

  es.courses.push(BT.deriveCourse(es.courses[0], {
    id: 'esla', layout: 'latam', keyboard: 'Teclado latinoamericano (QWERTY)', locale: 'es-419', spell,
    regions: ['419', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'US'],
    lessons: {
      accents: {
        intro: 'Para las vocales con tilde hacen falta dos pasos. Primero pulsas la tecla <b>´</b> (a la derecha de la P) con el meñique derecho: todavía no aparece nada. Después pulsas la vocal: <b>´</b> y luego A da <b>á</b>. Igual salen <b>é</b>, <b>í</b>, <b>ó</b> y <b>ú</b>.',
      },
      punct: {
        intro: 'En español las exclamaciones y las preguntas llevan un signo al principio y otro al final. <b>¿</b> es la tecla a la izquierda de la tecla de borrar y <b>¡</b> es ⇧ + esa misma tecla. <b>!</b> es ⇧ + 1, <b>?</b> es ⇧ + la tecla a la derecha del 0, y <b>:</b> es ⇧ + punto.',
      },
    },
  }));
})(window.BT);
