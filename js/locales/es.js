'use strict';
/* TastaturTrainer – Español: interfaz y curso para el teclado de España (QWERTY). El teclado latinoamericano está en es-419.js.
 * BETA: textos y curso aún no han sido revisados por hablantes nativos. */
(function (BT) {
  const plural = (n, one, many) => (n === 1 ? one : many);

  BT.I18N.es = {
    meta: { code: 'es', name: 'Español', flag: 'ES', locale: 'es-ES', keepCase: true, beta: true },

    ui: {
      app: { title: 'TastaturTrainer – Aventura de mecanografía', mascot: 'Profesor Búho' },
      common: { cancel: 'Cancelar', ok: 'Aceptar', back: 'Atrás', again: '↻ Otra vez', save: 'Guardar' },
      top: {
        home: 'Inicio', stars: 'Estrellas conseguidas', streak: 'Días seguidos practicando',
        level: '{title} – {into} de {need} XP', sound: 'Sonido sí/no', switchProfile: 'Cambiar de perfil',
        reset: 'Reiniciar', resetTitle: 'Borrar resultados (zona para padres)',
      },
      toast: {
        goal: '🥇 <b>¡Meta del día conseguida!</b> ¡Muy bien, sigue así!',
        noStorage: '⚠️ Tu navegador no permite guardar. Tu progreso se perderá al cerrarlo.',
        prevLesson: '🔒 ¡Termina primero la lección anterior!',
        lessonLocked: '🔒 Esta lección todavía está bloqueada.',
        newBadge: '{icon} Nueva insignia: <b>{title}</b>',
        nameSaved: '✓ Nombre guardado',
        pinSet: '🔒 PIN guardado', pinRemoved: 'PIN eliminado',
        unlocked: '🔓 Todas las lecciones y juegos están desbloqueados.',
        backupLoaded: '✓ Copia cargada',
        invalidBackup: '⚠️ Este archivo no es una copia de seguridad válida.',
        fileTooBig: '⚠️ Este archivo es demasiado grande para ser una copia de seguridad.',
        progressReset: 'Progreso reiniciado',
        allCleared: 'Se han borrado todos los resultados.',
      },
      pin: {
        title: '¡Hola, {name}!', enter: 'Escribe tu PIN:', forgot: '¿Has olvidado el PIN? Pide ayuda a una persona adulta.', wait: 'Demasiados intentos. Espera {n} segundos.',
        newTitle: 'Poner PIN', newText: 'Elige 4 cifras que puedas recordar bien.', first: 'PIN', repeat: 'Repite el PIN',
        digits: 'El PIN necesita exactamente 4 cifras.', mismatch: 'Los dos PIN no coinciden.',
      },
      reset: {
        title: 'Reiniciar', text: '¿Qué quieres borrar? No se puede deshacer.',
        fileHint: 'Los resultados están guardados en este archivo: {path}',
        profile: 'Borrar solo el progreso de {name}', all: 'Borrar todo (todos los perfiles y resultados)',
      },
      reward: {
        levelUp: '🎉 ¡<b>Nivel {level}</b> alcanzado: {title}!',
        newAnimals: 'Nuevos animales desbloqueados:',
        choose: 'Elegir ahora',
        newBadges: '¡Nuevas insignias!',
        record: '🏅 ¡Nuevo récord!',
      },
      welcome: {
        locked: 'Protegido con PIN',
        title: '¡Te damos la bienvenida a TastaturTrainer!',
        lead: 'Aprende a escribir con los diez dedos, paso a paso, con juegos, estrellas e insignias.',
        who: '¿Quién practica hoy?',
        profileSub: 'Nivel {level} · ⭐ {stars}',
        newProfile: 'Nuevo perfil',
        newProfileSub: 'Uno para cada niño',
        privacy: 'Todos los datos se quedan en este ordenador. No se envía nada a internet.',
        language: 'Idioma',
        keyboard: 'Teclado',
      },
      profile: {
        title: 'Nuevo perfil', name: '¿Cómo te llamas?', namePh: 'Tu nombre', animal: 'Elige tu animal:',
        more: '¡En los niveles más altos desbloqueas más animales!', go: '¡Vamos!',
      },
      hello: {
        title: '¡Hola, {name}!',
        intro: 'Soy <b>{mascot}</b> y te acompaño en esta aventura con el teclado.',
        guide: 'Antes de empezar: mira un momento cómo se escribe con diez dedos. ¡Solo son dos minutos!',
        skip: 'Empezar ya', toGuide: '📖 Cómo funciona',
      },
      home: {
        greetings: ['Hola', 'Buenas', 'Ey', 'Qué alegría verte'],
        hiNew: '¡Hola, <b>{name}</b>! Qué bien que estés aquí. Mira primero <b>«Cómo funciona»</b> y después empezamos con la lección 1.',
        hiDone: '¡Guau, <b>{name}</b>! Has terminado todas las lecciones. ¡Ahora consigue todas las estrellas o reta a los animales a una carrera!',
        hi: '¡{greeting}, <b>{name}</b>!',
        continue: '▶ Lección {n}: {title}',
        toMap: '🗺️ Al camino de aprendizaje',
        guide: '📖 Cómo funciona',
        goal: 'Meta del día',
        goalOf: '{min} de {goal} minutos',
        streak: (p) => `🔥 <b>${p.n}</b> ${plural(p.n, 'día seguido', 'días seguidos')}`,
        xpTo: '{into} / {need} XP para el nivel {next}',
      },
      tile: {
        map: ['Camino de aprendizaje', 'Todas las lecciones y mundos'],
        games: ['Juegos', 'Tecla Rayo, Lluvia de Palabras, Carrera de Animales'],
        training: ['Práctica', 'Practica tus teclas difíciles'],
        guide: ['Cómo funciona', 'Posición base y consejos'],
        trophies: ['Insignias', '{n} de {total} insignias'],
        stats: ['Estadísticas', '¿Qué rapidez tienes?'],
        settings: ['Ajustes', 'Sonido, pantalla, idioma, padres'],
      },
      map: { title: '🗺️ Camino de aprendizaje', lead: 'Consigue al menos una estrella en cada lección para desbloquear la siguiente.' },
      intro: {
        back: '← Camino de aprendizaje',
        tag: '{world} · Lección {n} de {total}',
        best: 'Tu mejor resultado:',
        try: '⌨️ Pruébalo: ¡pulsa las teclas nuevas en tu teclado!',
        tryNew: '👍 ¡Genial! Eso era {key} – {finger}',
        tryOther: 'Eso era {key} – {finger}',
        spaceKey: 'la barra espaciadora',
        star1: 'desde 80 % de aciertos',
        star2: 'desde 90 %',
        star3: 'desde 96 % y {zpm} pulsaciones/min',
        start: '¡Vamos!',
        shiftLeft: 'izquierda: <b>{finger}</b> – para las letras de la mano derecha (H, J, K, L …)',
        shiftRight: 'derecha: <b>{finger}</b> – para las letras de la mano izquierda (A, S, D, F …)',
        allKeys: '🏆 Todas las letras, signos y mayúsculas',
        shiftCombo: '= ⇧ + {base} – <b>{finger}</b>, ⇧ {withShift}',
      },
      finger: {
        with: 'con el {f}',
        shiftHint: 'mantén ⇧ {ws} y pulsa {key} {wf}',
        altHint: 'mantén {altgr} {wa} y pulsa {key} {wf}',
        altShiftHint: 'mantén {altgr} {wa} y ⇧ {ws}, y pulsa {key} {wf}',
        deadHint: 'primero {first} – todavía no aparece nada – y después {then}',
        deadNow: 'ahora la letra: {then}',
      },
      key: { space: 'Espacio' },
      hands: { left: 'izquierda', right: 'derecha' },
      tv: {
        acc: 'Precisión', zpm: 'Pulsaciones por minuto', zpmUnit: 'puls./min', combo: 'Teclas correctas seguidas',
        caps: '⚠️ ¡El bloqueo de mayúsculas <b>⇪</b> está activado! Púlsalo una vez para quitarlo.',
        blind: '🙈 <b>Modo experto:</b> el teclado en pantalla está oculto; ganas +25 % de XP en las lecciones.',
        kbOff: '🙈 Ocultar teclado', kbOn: '👀 Mostrar teclado',
        kbOffTitle: 'Ocultar el teclado en pantalla (modo experto, +25 % de XP en las lecciones)',
        kbOnTitle: 'Volver a mostrar el teclado en pantalla',
        comboPop: '🔥 ¡{n} seguidas!',
        done: '✅ ¡Hecho!',
      },
      ts: { quit: 'Salir', pause: 'Pausa', foot: '¡Los ojos en la pantalla, no en los dedos!', escPause: '= pausa' },
      pause: { title: 'Pausa', text: '¡Respira hondo y sacude las manos!', resume: '▶ Continuar', restart: '↻ Repetir la ronda', quit: '✕ Salir' },
      round: {
        title: 'Lección {n}: {title}',
        sub: 'Ronda {r} de 3 · {label}',
        done: '¡Ronda {r} terminada!',
        next: 'A la ronda {r}',
        newKeys: 'Teclas nuevas', mix: 'Mezcla de letras', words: 'Palabras', syllables: 'Sílabas', capitals: 'Mayúsculas al principio',
        nouns: 'Nombres y lugares', sentences: 'Frases', punct: 'Signos', exclaim: 'Exclamaciones y preguntas', digitDrill: 'Práctica de números',
        numbers: 'Números', numberSentences: 'Frases con números',
      },
      stat: { correct: 'aciertos', zpm: 'puls./min', errors: 'errores', points: 'puntos', hits: 'aciertos', words: 'palabras', level: 'nivel' },
      hist: { lesson: 'Lección {l} · Ronda {r}', training: 'Práctica: {name}', race: 'Carrera: {name}' },
      result: {
        perfect: '¡Perfecto!', passed: '¡Lección terminada!', failed: '¡Casi lo tienes!',
        fail: 'Para una estrella necesitas al menos un 80 % de pulsaciones correctas. Consejo: escribe un poco más despacio y mira la pantalla. ¡Tú puedes!',
        needSpeed: '¡Muy preciso! Para la tercera estrella te falta un poco de velocidad: {zpm} pulsaciones por minuto.',
        moreAcc: '{praise} Para más estrellas: ¡escribe con aún más precisión!',
        blind: '🙈 Extra a ciegas +25 %', first: '🆕 Terminada por primera vez',
        again: '↻ Otra vez', next: 'Siguiente lección ▶', map: '🗺️ Camino de aprendizaje', retry: '↻ Intentar de nuevo',
        level: 'Nivel {level} · {title} · {into} / {need} XP',
      },
      guide: {
        title: '📖 Cómo funciona', step: 'Paso {n} de {total}', prev: '← Atrás', next: 'Siguiente →',
        toLesson: 'Ir a la lección {n} ▶', toMap: 'Al camino de aprendizaje ▶',
        done: '🎉 <b>¡Genial!</b> Ya conoces la posición base. ¡Ya puedes empezar la lección 1!',
      },
      training: {
        title: '🏋️ Práctica', lead: 'Práctica libre: sin estrellas, pero ganas XP igualmente. Solo aparecen teclas que ya has aprendido.',
        weak: 'Teclas difíciles', words: 'Mezcla de palabras', home: 'Fila base', sentences: 'Frases',
        weakHas: 'Estas teclas todavía te cuestan:',
        weakNone: 'Todavía no hay datos suficientes. Haz primero algunas lecciones y te enseñaré qué teclas practicar.',
        wordsDesc: 'Palabras al azar con todas las letras que ya conoces.',
        homeDesc: 'Vuelta al principio: {home}, y además G y H.',
        sentencesDesc: 'Frases enteras con mayúsculas y signos.',
        errPct: '{n} % de errores', go: 'Practicar', locked: '🔒 Todavía bloqueado',
        screen: 'Práctica: {name}', sub: 'Práctica libre', done: '¡Práctica terminada!',
      },
      trophies: {
        title: '🏆 Insignias', count: '{n} de {total} insignias conseguidas', animal: 'Tu animal',
        animalHelp: 'Haz clic en un animal desbloqueado para elegirlo. En los niveles más altos consigues animales nuevos.',
        chosen: '✓ Elegido', free: 'Desbloqueado', locked: '🔒 Nivel {n}',
      },
      stats: {
        title: '📊 Estadísticas', lead: 'Así vas, {name}.',
        time: 'Tiempo de práctica', keys: 'pulsaciones correctas', best: 'Récord: pulsaciones por minuto', acc: 'Precisión (últimas 10 rondas)',
        stars: 'Estrellas', streak: 'Días seguidos (récord: {n})', min: '{m} min', hm: '{h} h {m} min',
        chartTitle: 'Tu velocidad: las últimas {n} rondas',
        chartLead: 'Pulsaciones por minuto. Pasa el ratón por una barra para ver los detalles.',
        empty: 'Todavía no hay rondas. ¡Empieza y aquí verás cómo mejoras!',
        older: '← anteriores', newer: 'siguientes →', table: 'Mostrar los valores en una tabla',
        colDate: 'Fecha', colEx: 'Ejercicio', colZpm: 'Puls./min', colAcc: 'Aciertos',
        tip: '{date} · {label}<br><b>{zpm} puls./min</b> · {acc} % de aciertos',
        heatTitle: '¿Dónde hay errores?',
        heatLead: 'Cuanto más oscura es una tecla, más veces te has equivocado en ella. Las teclas grises todavía no se han usado lo suficiente.',
        rate: 'Porcentaje de errores:', heat: ['menos de 2 %', '2–5 %', '5–10 %', '10–20 %', 'más de 20 %'], noData: 'sin datos todavía',
        keyTip: '{key}: {rate} % de errores en {n} pulsaciones',
        weak: 'Tus teclas difíciles:', practice: '🎯 Practicar ahora',
        weakNone: 'Cuando hayas practicado un poco más, aquí te enseñaré tus teclas difíciles.',
      },
      settings: {
        title: '⚙️ Ajustes',
        profile: '👤 Perfil', name: 'Nombre', animal: 'Animal', animalDesc: 'En los niveles más altos consigues más animales.', change: 'Cambiar',
        switch: 'Cambiar de perfil', profiles: '👥 Perfiles',
        pin: 'PIN', pinDesc: 'Para abrir este perfil hay que escribir el PIN.', pinSet: 'Poner PIN', pinChange: 'Cambiar', pinRemove: 'Quitar',
        language: '🌍 Idioma y teclado',
        languageDesc: 'Define los textos, las palabras de práctica y la distribución del teclado. El progreso se guarda por separado para cada idioma y teclado.',
        keyboard: 'Teclado',
        betaNote: 'Beta: los textos en este idioma los ha generado una IA y todavía no los han revisado hablantes nativos. ¡Las correcciones y revisiones son bienvenidas!',
        sound: '🔊 Sonido', sounds: 'Efectos de sonido', soundsDesc: 'Sonidos para aciertos, errores y juegos',
        keySound: 'Clic al escribir', keySoundDesc: 'Un clic suave con cada pulsación correcta',
        display: '🖥️ Pantalla', showKeyboard: 'Mostrar el teclado en pantalla', showKeyboardDesc: 'Oculto = modo experto con +25 % de XP',
        showHands: 'Mostrar las manos', showHandsDesc: 'Muestra qué dedo toca',
        showHint: 'Mostrar pista de dedo', showHintDesc: 'Un texto corto que dice qué dedo pulsa la siguiente tecla',
        textSize: 'Tamaño del texto', small: 'Pequeño', normal: 'Normal', large: 'Grande',
        theme: 'Aspecto', light: '☀️ Claro', dark: '🌙 Oscuro',
        goal: '🎯 Meta del día', goalMin: 'Minutos al día', goalDesc: 'Cuenta el tiempo real de escritura en lecciones, práctica y juegos.',
        parents: '👪 Para padres', unlock: 'Desbloquear todas las lecciones', unlockDesc: 'Por ejemplo, si el niño ya tiene algo de experiencia.',
        backup: 'Copia de seguridad', backupDesc: 'Guardar todos los perfiles en un archivo o recuperarlos.',
        export: '⬇️ Exportar', import: '⬆️ Importar', file: 'tastaturtrainer-copia-{date}.json',
        reset: 'Reiniciar el progreso', resetDesc: 'Borra las estrellas, los XP y las estadísticas de este perfil.', resetBtn: 'Reiniciar',
        del: 'Borrar el perfil', delDesc: 'Elimina «{name}» por completo.', delBtn: 'Borrar',
        storage: 'Dónde se guardan los resultados',
        storageFile: 'Archivo: {path} – si borras el archivo (con la aplicación cerrada), se reinicia todo.',
        storageBrowser: 'En el navegador de este ordenador: solo para este usuario de Windows y este navegador.',
        footnote: 'Todos los datos se guardan solo en este navegador; no se envía nada a internet.',
        gateTitle: 'Zona para padres', gateText: 'Resuelve esta operación:',
        importTitle: '¿Cargar la copia?', importText: 'La copia contiene {n} perfil(es). Se sustituirán todos los perfiles actuales de este ordenador.', importOk: 'Sí, cargar',
        resetTitle: '¿Reiniciar el progreso?', resetText: 'Se borrarán todas las estrellas, XP, insignias y estadísticas de «{name}».',
        delTitle: '¿Borrar el perfil?', delText: 'Se borrará el perfil «{name}» con todos sus datos.',
      },
      games: {
        title: '🎮 Juegos', lead: '¡Practica jugando! Los juegos solo usan teclas que ya has aprendido.',
        record: '🏅 Récord: {n} puntos', noRecord: 'Todavía sin récord', raceBeaten: '🏅 {n} de {total} animales vencidos',
        play: '▶ Jugar', lock: '🔒 Termina la lección {n} para desbloquear este juego', back: '← Juegos',
        blitz: ['Tecla Rayo', 'Aparece una tecla: ¡púlsala lo más rápido que puedas! ¿Cuántas consigues en 60 segundos?'],
        rain: ['Lluvia de Palabras', 'Caen palabras del cielo. ¡Escríbelas antes de que toquen el suelo!'],
        race: ['Carrera de Animales', 'Corre contra animales veloces. ¿Quién llega antes a la meta escribiendo?'],
      },
      blitz: {
        intro: 'Pulsa lo más rápido que puedas la tecla que aparece aquí.<br>Si dudas, se ilumina en el teclado para ayudarte.<br><br><b>¿Todo listo? ¡Pulsa la <kbd>barra espaciadora</kbd>!</b>',
        go: '¡Ya!', streak: '🔥 ¡{n} seguidas! +{p} por acierto', keepGoing: '¡Sigue así!', wrong: 'Uy, esa no era la tecla.',
        over: '¡Se acabó el tiempo!',
      },
      rain: {
        text1: '¡Caen palabras del cielo! Escríbelas antes de que toquen el suelo.<br>Empieza por la primera letra y la palabra se marcará.',
        text2: 'Tienes 3 corazones. Cada 8 palabras sube el nivel.',
        keys: '<kbd>Espacio</kbd> empezar · <kbd>Esc</kbd> pausa', resume: '<kbd>Espacio</kbd> seguir jugando',
        level: '¡Nivel {n}! 🚀', over: '¡Fin del juego!',
        sub: (p) => `Has escrito ${p.n} ${plural(p.n, 'palabra', 'palabras')}.`,
      },
      race: {
        back: '← Rivales', lead: '¡Elige a tu rival! Cada animal escribe a una velocidad constante. Vence a un animal para retar al siguiente.',
        speed: '{n} puls./min', beaten: '🏅 Vencido – tu velocidad: {n}', challenge: '⚔️ Retar', locked: '🔒 Vence primero al animal anterior',
        start: '¡Pulsa <kbd>espacio</kbd> para empezar!', go: '¡YA!',
        win: '¡Has ganado!', lose: '¡Por muy poco!', winSub: '¡Has ganado a {name}!',
        loseSub: 'Esta vez ha ganado {name}. ¡Sigue practicando e inténtalo otra vez!',
        you: 'tu velocidad', them: 'velocidad de {icon}', next: 'Siguiente rival: {icon} ▶',
      },
    },

    fingers: {
      LP: { name: 'meñique izquierdo' }, LR: { name: 'anular izquierdo' }, LM: { name: 'dedo corazón izquierdo' },
      LI: { name: 'índice izquierdo' }, LT: { name: 'pulgar izquierdo' }, RT: { name: 'pulgar derecho' },
      RI: { name: 'índice derecho' }, RM: { name: 'dedo corazón derecho' }, RR: { name: 'anular derecho' },
      RP: { name: 'meñique derecho' }, TH: { name: 'pulgar' },
    },
    fingerTypes: { pinky: 'Meñique', ring: 'Anular', middle: 'Corazón', index: 'Índice', thumb: 'Pulgar' },
    keyNames: { ' ': 'espacio', ',': 'coma', '.': 'punto', '-': 'guion', '!': 'cierre de exclamación', '¡': 'apertura de exclamación',
      '?': 'cierre de interrogación', '¿': 'apertura de interrogación', ':': 'dos puntos', ';': 'punto y coma', 'ñ': 'eñe' },

    racers: { snail: 'Carla la Caracola', turtle: 'Tomás la Tortuga', duck: 'Paco el Pato', rabbit: 'Lola la Liebre', horse: 'Curro el Caballo', cheetah: 'Rayo el Guepardo' },

    levelTitles: ['Pollito del Teclado', 'Talento del Teclado', 'Dedos Veloces', 'As de las Teclas', 'Profe de las Letras', 'Ninja del Teclado',
      'Cohete de Palabras', 'Dedos Relámpago', 'Genio del Teclado', 'Estrella de las Teclas', 'Leyenda del Teclado', 'Superestrella', 'Dedos Mágicos',
      'Campeón de las Teclas', 'Leyenda Total'],

    tips: [
      'Mira la pantalla mientras escribes, no las teclas.',
      'Tus índices encuentran los bultitos de la F y la J sin mirar.',
      'Mejor despacio y bien que rápido y mal.',
      'La barra espaciadora se pulsa con el pulgar.',
      'Practicar 10 minutos cada día ayuda más que una hora una vez a la semana.',
      'Después de cada pulsación, los dedos vuelven a la fila base.',
      'Siéntate con la espalda recta y los hombros relajados.',
      'Haz una pausa de vez en cuando y sacude las manos.',
      'Para las mayúsculas, pulsa la tecla ⇧ con la otra mano.',
      'Oculta el teclado cuando ya no lo necesites: ¡ganas XP extra!',
    ],

    praise: [
      { min: 0.99, texts: ['¡Guau, casi perfecto! 🤩', '¡Excelente!', '¡Qué precisión!'] },
      { min: 0.95, texts: ['¡Muy bien!', '¡Genial!', '¡Estupendo, sigue así!'] },
      { min: 0.9, texts: ['¡Bien hecho!', '¡Bien! Cada vez lo haces mejor.'] },
      { min: 0.8, texts: ['¡Lo has conseguido! Si escribes un poco más despacio, tendrás menos errores.', '¡Bien! Fíjate un poco más en la precisión.'] },
      { min: 0, texts: ['¡No te rindas! Escribe un poco más despacio: la precisión importa más que la velocidad.'] },
    ],

    achievements: {
      first: ['Primer paso', 'Termina tu primera lección.'],
      guide: ['Buena preparación', 'Lee «Cómo funciona» hasta el final y prueba la posición base.'],
      world0: ['Isla explorada', 'Termina todas las lecciones del primer mundo.'],
      world1: ['A través del bosque', 'Termina todas las lecciones del segundo mundo.'],
      world2: ['Cristales encontrados', 'Termina todas las lecciones del tercer mundo.'],
      world3: ['Dragón domado', 'Termina todas las lecciones del cuarto mundo.'],
      perfect: ['¡Sin fallos!', 'Termina una ronda sin un solo error.'],
      perfect10: ['En el blanco', 'Termina 10 rondas sin errores.'],
      stars10: ['10 estrellas', 'Consigue 10 estrellas.'],
      stars30: ['Lluvia de estrellas', 'Consigue 30 estrellas.'],
      starsAll: ['Superestrella', 'Consigue todas las estrellas de un curso.'],
      keys1k: ['Mil teclas', 'Escribe 1000 caracteres correctos.'],
      keys10k: ['Cohete de teclas', 'Escribe 10 000 caracteres correctos.'],
      keys50k: ['Universo del teclado', 'Escribe 50 000 caracteres correctos.'],
      speed60: ['Dedos veloces', 'Llega a 60 pulsaciones por minuto en una ronda.'],
      speed100: ['Como un rayo', 'Llega a 100 pulsaciones por minuto en una ronda.'],
      speed150: ['Dedos turbo', 'Llega a 150 pulsaciones por minuto en una ronda.'],
      goal: ['Meta del día', 'Consigue tu meta del día.'],
      streak3: ['Constancia', 'Practica 3 días seguidos.'],
      streak7: ['Una semana entera', 'Practica 7 días seguidos.'],
      blind: ['Sin mirar', 'Termina una lección con el teclado oculto.'],
      blitz: ['Experto del rayo', 'Acierta 50 teclas en Tecla Rayo.'],
      rain: ['Rey de la lluvia', 'Consigue 500 puntos en Lluvia de Palabras.'],
      race1: ['Primera victoria', 'Gana una carrera de animales.'],
      raceAll: ['Guepardo vencido', 'Gana la carrera contra el guepardo.'],
      level5: ['Hacia arriba', 'Llega al nivel 5.'],
      level10: ['Corona', 'Llega al nivel 10.'],
    },

    guide: [
      { title: '¿Qué es escribir a ciegas?', body: `
        <p><b>Escribir a ciegas</b> significa escribir con los diez dedos <b>sin mirar el teclado</b>.</p>
        <p>Cada dedo se ocupa de unas teclas concretas. Al principio resulta raro. Pero con un poco de práctica escribirás mucho más rápido que con dos dedos, y tus ojos se quedan todo el tiempo en la pantalla.</p>
        <div class="compare">
          <div class="cmp bad"><span class="cmp-ic">🐢</span><b>Buscar tecla a tecla</b><span>Los ojos saltan sin parar entre el teclado y la pantalla.</span></div>
          <div class="cmp good"><span class="cmp-ic">🚀</span><b>Escribir a ciegas</b><span>Los dedos encuentran las teclas solos. Los ojos se quedan en el texto.</span></div>
        </div>` },
      { title: 'Siéntate bien', body: `
        <ul class="checklist">
          <li><span>🧍</span><div>Siéntate con la espalda recta y apoyada en la silla.</div></li>
          <li><span>🦶</span><div>Apoya los dos pies en el suelo.</div></li>
          <li><span>💪</span><div>Relaja los hombros y dobla los codos más o menos en ángulo recto.</div></li>
          <li><span>🖐️</span><div>Las muñecas flotan justo por encima del borde de la mesa. Los dedos están un poco curvados, como las patitas de un gato.</div></li>
          <li><span>🖥️</span><div>La pantalla está más o menos a un brazo de distancia.</div></li>
        </ul>` },
      { title: 'La posición base', body: `
        <p>Tus dedos tienen una casa: la <b>fila base</b>, en el centro del teclado.</p>
        <p>A la izquierda los dedos descansan sobre <b>{homeLeft}</b>, a la derecha sobre <b>{homeRight}</b>. Los pulgares descansan sobre la <b>barra espaciadora</b>.</p>
        <p>Después de cada pulsación, el dedo vuelve enseguida a casa.</p>` },
      { title: 'Los bultitos de la F y la J', body: `
        <p>Las teclas <b>F</b> y <b>J</b> tienen unos pequeños <b>bultitos</b>. ¡Búscalos con los índices!</p>
        <p>Así siempre puedes volver a la posición base sin mirar. Si te «pierdes», solo tienes que buscar los bultitos.</p>` },
      { title: 'Cada dedo tiene su color', body: `
        <p>El teclado en pantalla muestra qué dedo pulsa cada tecla. <b>Mismo color = mismo dedo</b>, a la izquierda y a la derecha.</p>
        <div class="legend">{legend}</div>
        <p>Los índices son los que más trabajan: ¡cada uno se ocupa de dos columnas!</p>` },
      { title: 'Consejos de experto', body: `
        <ul class="checklist">
          <li><span>🎯</span><div><b>Primero la precisión:</b> Escribe despacio y bien. La velocidad llega sola.</div></li>
          <li><span>🙈</span><div><b>Sin mirar:</b> Aunque cueste, mira la pantalla. Cuando ya no lo necesites, oculta el teclado.</div></li>
          <li><span>🏠</span><div><b>Vuelta a casa:</b> Después de cada pulsación, el dedo vuelve a la posición base.</div></li>
          <li><span>👍</span><div><b>Barra espaciadora:</b> Se pulsa con el pulgar.</div></li>
          <li><span>⇧</span><div><b>Mayúsculas:</b> La tecla ⇧ la pulsa siempre la otra mano.</div></li>
          <li><span>📅</span><div><b>Un poco cada día:</b> 10 minutos al día ayudan más que una hora el fin de semana.</div></li>
          <li><span>🤲</span><div><b>Pausas:</b> Cuando se te cansen las manos, sacúdelas.</div></li>
        </ul>` },
      { title: 'Así funciona TastaturTrainer', body: `
        <ul class="checklist">
          <li><span>🗺️</span><div><b>Camino de aprendizaje:</b> {lessons} lecciones en {worlds} mundos. Cada lección te enseña teclas nuevas.</div></li>
          <li><span>🔁</span><div><b>3 rondas por lección:</b> Primero las teclas nuevas, luego una mezcla de letras y después palabras de verdad.</div></li>
          <li><span>⭐</span><div><b>Estrellas:</b> Con un 80 % de aciertos consigues una estrella, con un 90 % dos y con un 96 % y suficiente velocidad, tres. Una estrella desbloquea la siguiente lección.</div></li>
          <li><span>✨</span><div><b>XP y niveles:</b> Cada carácter correcto da puntos. Los niveles nuevos desbloquean animales nuevos.</div></li>
          <li><span>🎮</span><div><b>Juegos:</b> Tecla Rayo, Lluvia de Palabras y Carrera de Animales. Solo usan teclas que ya conoces.</div></li>
          <li><span>🔴</span><div><b>¿Te has equivocado?</b> La letra se pone roja. Pulsa la tecla correcta y listo: no hace falta borrar nada.</div></li>
        </ul>` },
      { title: '¡Pruébalo!', body: `
        <p>Coloca los dedos en la posición base y escribe las letras una tras otra. La barra espaciadora se pulsa con el pulgar.</p>` },
    ],

    /* Kurse: einer je Tastatur, der erste ist der Standard. `id` ist der Schlüssel im Speicherstand (nie ändern). */
    courses: [{
      id: 'es', layout: 'es', keyboard: 'Teclado de España (QWERTY)', regions: ['ES'],
      /* Ausrufe und Fragen haben im Spanischen ein Zeichen davor und eines danach */
      marks: { excl: ['¡', '!'], quest: ['¿', '?'] },
      worlds: [
        { id: 0, name: 'Isla de la Fila Base', icon: '🏝️', color: '#18b6a0', desc: 'Aquí viven tus dedos: la fila base.' },
        { id: 1, name: 'Bosque Encantado', icon: '🌳', color: '#3fa34d', desc: 'Los dedos suben.' },
        { id: 2, name: 'Cueva de Cristal', icon: '💎', color: '#5b7cfa', desc: '¡A la fila de abajo!' },
        { id: 3, name: 'Castillo del Dragón', icon: '🏰', color: '#f0643c', desc: 'Tildes, mayúsculas, signos, números y frases enteras.' },
      ],
      lessons: [
        { id: 'fj', world: 0, title: 'F y J', keys: ['f', 'j'],
          intro: 'En las teclas <b>F</b> y <b>J</b> hay unos bultitos. Puedes notarlos con los índices: ¡así siempre encuentras el camino de vuelta sin mirar! El índice izquierdo descansa sobre la F y el derecho sobre la J. Los pulgares descansan sobre la barra espaciadora.',
          tip: 'Toca con cuidado: ¿notas los bultitos de la F y la J?' },
        { id: 'dk', world: 0, title: 'D y K', keys: ['d', 'k'],
          intro: 'Los dedos corazón están justo al lado de los índices: el izquierdo sobre la <b>D</b> y el derecho sobre la <b>K</b>.',
          tip: 'Deja los índices sobre la F y la J mientras escriben los dedos corazón.' },
        { id: 'sl', world: 0, title: 'S y L', keys: ['s', 'l'],
          intro: 'Ahora se unen los anulares: el izquierdo sobre la <b>S</b> y el derecho sobre la <b>L</b>.',
          tip: 'Al principio los anulares son un poco torpes. Es normal: ¡con la práctica se hacen fuertes!' },
        { id: 'a-enye', world: 0, title: 'A y Ñ', keys: ['a', 'ñ'],
          intro: 'Los meñiques están en los extremos: el izquierdo sobre la <b>A</b> y el derecho sobre la <b>Ñ</b>. Ya tienes los ocho dedos en la posición base: <b>A S D F</b> – <b>J K L Ñ</b>.',
          tip: 'Esta es la posición base. Tus dedos siempre vuelven aquí.' },
        { id: 'gh', world: 0, title: 'G y H', keys: ['g', 'h'],
          intro: 'Los índices pueden moverse hacia el centro: el izquierdo pulsa la <b>G</b> y el derecho la <b>H</b>. ¡Después vuelven enseguida a la F y la J!',
          tip: 'Después de la G y la H, siempre de vuelta a los bultitos de la F y la J.' },
        { id: 'ei', world: 1, title: 'E e I', keys: ['e', 'i'],
          intro: 'Los dedos corazón suben: el izquierdo a la <b>E</b> y el derecho a la <b>I</b>. ¡Con la E y la I ya puedes escribir muchas palabras de verdad!',
          tip: 'Solo se mueve el dedo corazón; los demás se quedan en su sitio.' },
        { id: 'ru', world: 1, title: 'R y U', keys: ['r', 'u'],
          intro: 'Los índices se estiran hacia arriba: el izquierdo a la <b>R</b> y el derecho a la <b>U</b>.',
          tip: 'La R está en diagonal encima de la F, y la U en diagonal encima de la J.' },
        { id: 'ty', world: 1, title: 'T e Y', keys: ['t', 'y'],
          intro: 'Los índices suben hacia el centro: el izquierdo a la <b>T</b> y el derecho a la <b>Y</b>.',
          tip: 'La T y la Y están juntas. La T a la izquierda y la Y a la derecha.' },
        { id: 'nm', world: 1, title: 'N y M', keys: ['n', 'm'],
          intro: 'El índice derecho baja: la <b>N</b> está en diagonal a la izquierda debajo de la J y la <b>M</b> justo debajo.',
          tip: 'La N es una de las letras más frecuentes. ¡Qué bien que ya la sabes!' },
        { id: 'wo', world: 1, title: 'W y O', keys: ['w', 'o'],
          intro: 'Los anulares suben: el izquierdo a la <b>W</b> y el derecho a la <b>O</b>.',
          tip: 'La W se usa poco en español, pero la O aparece en casi todas las frases.' },
        { id: 'c-comma', world: 2, title: 'C y coma', keys: ['c', ','],
          intro: 'Los dedos corazón bajan: el izquierdo a la <b>C</b> y el derecho a la <b>coma</b> (,).',
          tip: 'Después de una coma siempre va un espacio.' },
        { id: 'vb', world: 2, title: 'V y B', keys: ['v', 'b'],
          intro: 'El índice izquierdo baja: la <b>V</b> está en diagonal debajo de la F y la <b>B</b> justo a su derecha.',
          tip: 'La B está en el centro: el índice izquierdo se estira un poquito.' },
        { id: 'qp', world: 2, title: 'Q y P', keys: ['q', 'p'],
          intro: 'Los meñiques suben: el izquierdo a la <b>Q</b> y el derecho a la <b>P</b>.',
          tip: 'En español la Q casi siempre va con la U: que, quien, queso.' },
        { id: 'x-dot', world: 2, title: 'X y punto', keys: ['x', '.'],
          intro: 'Los anulares bajan: el izquierdo a la <b>X</b> y el derecho al <b>punto</b> (.).',
          tip: 'Al final de una frase va un punto.' },
        { id: 'z-dash', world: 2, title: 'Z y guion', keys: ['z', '-'],
          intro: 'Los meñiques bajan: el izquierdo a la <b>Z</b> y el derecho al <b>guion</b> (-).',
          tip: 'Cuando escribe el meñique, los demás dedos se quedan en la fila base.' },
        { id: 'accents', world: 3, title: 'Las tildes: á é í ó ú', keys: ['á', 'é', 'í', 'ó', 'ú'],
          intro: 'Para las vocales con tilde hacen falta dos pasos. Primero pulsas la tecla <b>´</b> (a la derecha de la Ñ) con el meñique derecho: todavía no aparece nada. Después pulsas la vocal: <b>´</b> y luego A da <b>á</b>. Igual salen <b>é</b>, <b>í</b>, <b>ó</b> y <b>ú</b>.',
          tip: 'La tecla ´ espera a la siguiente letra y le pone la tilde.' },
        { id: 'shift', world: 3, title: 'Mayúsculas', type: 'shift', keys: [],
          intro: 'Para las mayúsculas mantienes pulsada la tecla <b>⇧</b>, ¡siempre con el meñique de la <b>otra</b> mano! Para una F mayúscula (mano izquierda), el meñique derecho mantiene la tecla ⇧ derecha. Para una J mayúscula (mano derecha), el meñique izquierdo mantiene la tecla ⇧ izquierda.',
          tip: 'En español se escriben con mayúscula el principio de la frase y los nombres propios.' },
        { id: 'punct', world: 3, title: 'Signos', type: 'punct', keys: ['¡', '!', '¿', '?', ':'],
          intro: 'En español las exclamaciones y las preguntas llevan un signo al principio y otro al final. <b>¡</b> es la tecla a la izquierda de la tecla de borrar y <b>¿</b> es ⇧ + esa misma tecla. <b>!</b> es ⇧ + 1, <b>?</b> es ⇧ + la tecla a la derecha del 0, y <b>:</b> es ⇧ + punto.',
          tip: 'Las preguntas empiezan con ¿ y terminan con ?. Las exclamaciones, con ¡ y !.' },
        { id: 'numbers', world: 3, title: 'Números', type: 'numbers', keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
          intro: 'Los números están arriba del todo. Cada dedo se estira mucho hacia arriba. Izquierda: <b>1</b> meñique, <b>2</b> anular, <b>3</b> corazón, <b>4</b> y <b>5</b> índice. Derecha: <b>6</b> y <b>7</b> índice, <b>8</b> corazón, <b>9</b> anular, <b>0</b> meñique.',
          tip: 'Estira solo ese dedo. Los demás se quedan en la posición base.' },
        { id: 'sentences', world: 3, title: 'Experto en frases', type: 'sentences', keys: [],
          intro: '¡Ya conoces todas las teclas importantes! En la última lección escribes frases enteras, como un auténtico experto.',
          tip: 'Mejor con ritmo y sin errores que con prisas.' },
      ],

      /* En minúscula, salvo nombres propios y lugares */
      words: `
a al algo ahora allí alto alta año años aquí así aún ayer bien bueno buena cada casi como con contra cual cuando de del desde
donde dos el ella ellos en entre era es esa ese eso esta este esto fue gran grande hasta hay hoy la las le lo los luego mal
mañana más me menos mi mis mucho mucha muy nada ni no nos nuestro nunca o otra otro para pero poco por porque pronto que quien
se sí si siempre sin sobre solo su sus también tan tanto tarde te tengo ti todo todos tu tus tú un una uno unos ya yo
la las sal ala alas gas hada hadas falda faldas salsa gala saga haga daga dada jalas halas sala salas lasaña añada
abrir andar aprender ayudar bailar bajar beber buscar caer cantar cerrar cocinar comer comprar contar correr cortar crecer
dar decir dibujar dormir empezar encontrar entrar enseñar escribir escuchar esperar estar estudiar ganar gritar guardar
hablar hacer ir jugar lavar leer llamar llegar llevar llorar mirar nadar oír pasear pensar perder pintar poner preguntar
querer reír saber salir saltar ser soñar subir tener tocar tomar trabajar traer usar venir ver viajar vivir volar volver
es son soy eres está están tiene tienen hace hacen va van voy puede quiere juega come vive mira lee salta canta corre
gato perro pez pájaro rana pato caballo vaca cerdo oveja cabra gallina pollo abeja hormiga búho zorro lobo oso león tigre
cebra jirafa mono panda koala conejo ratón serpiente caracol tortuga ballena tiburón delfín foca loro araña mariposa dragón
unicornio robot pirata caballero reina rey príncipe princesa mago bruja hada gigante monstruo
casa cuarto puerta ventana pared techo suelo escalera jardín patio árbol flor hierba hoja hojas roca piedra arena playa mar
lago río monte montaña bosque campo granja camino calle ciudad pueblo parque colegio clase mesa silla cama lámpara libro
lápiz papel dibujo foto mapa reloj teléfono ordenador teclado tecla pantalla juego juguete pelota muñeca cometa bici coche
tren avión barco cohete camión kilo kiwi karate kayak web wifi
sol luna estrella cielo nube lluvia nieve viento tormenta día noche semana mes hora tiempo verano invierno otoño primavera
manzana plátano cereza uva limón naranja pera melón fresa pan queso leche zumo agua té tarta galleta pizza pasta sopa huevo
miel azúcar arroz maíz zanahoria patata tomate chocolate helado
gorro abrigo chaqueta camisa vestido zapato bota guante bufanda bolsa caja taza vaso plato tenedor cuchara olla
mano brazo pierna pie cabeza cara nariz oreja ojo boca diente pelo dedo corazón
amigo amiga familia hermano hermana bebé niño niña madre padre abuelo abuela mamá papá gente
idea palabra letra nombre número línea color música canción fiesta regalo risa suerte cuento
pequeño alto bajo largo corto viejo nuevo joven bonito feo feliz triste gracioso amable simpático frío caliente mojado seco
rápido lento fuerte suave limpio sucio lleno vacío claro oscuro rojo azul verde amarillo rosa marrón negro blanco gris dulce
fresco valiente listo fácil difícil enorme mejor primero último libre seguro
lunes martes miércoles jueves viernes sábado domingo enero febrero marzo abril mayo junio julio agosto septiembre octubre
noviembre diciembre Madrid Barcelona Sevilla Valencia España México Europa África América Ana Luis Lola Pablo Marta Hugo
Lucía Daniel Sara Carlos Elena Mario Carmen Diego Paula`.trim().split(/\s+/),

      sentences: [
        'El perro juega en el jardín.', 'El gato duerme en el sofá.', 'Hoy brilla el sol.', 'Vamos al zoo.',
        'En verano nos bañamos en el lago.', 'El elefante tiene una trompa muy larga.', 'Me gusta leer libros de aventuras.',
        'El domingo vamos a casa de los abuelos.', 'El dragón vuela sobre el castillo.', 'En otoño caen hojas de colores.',
        'El oso polar camina sobre el hielo.', 'Mi hermana pinta un dibujo.', 'La ardilla guarda nueces.',
        'El astronauta vuela a la luna.', 'En invierno hacemos un muñeco de nieve.', 'Los bomberos llegan con luces azules.',
        'Mi bici es roja y muy rápida.', 'El erizo se esconde entre las hojas.', 'Hacemos una tarta muy rica.',
        'El búho canta por la noche.', 'Diez dedos escriben en el teclado.', 'El loro sabe hablar.',
        'El poni come una zanahoria.', 'El arcoíris tiene muchos colores.', 'La abeja hace miel.', 'Me gusta el chocolate caliente.',
        'La ballena es el animal más grande del mar.', 'Los niños juegan al fútbol en el parque.', 'El mago tiene una barba larga.',
        'Mañana vamos en tren a la playa.', 'Los caballeros se reúnen en el castillo.', 'Nuestra profesora nos lee un cuento.',
        'La rana salta al estanque.', 'En el bosque viven el zorro y el conejo.', 'La princesa monta un caballo blanco.',
        'Después del colegio hago los deberes.', 'El bebé se ríe y aplaude.', 'El panadero hace pan fresco.',
        'Vamos al colegio en autobús.', 'El koala sube a un árbol.', 'Una mariposa vuela de flor en flor.',
        'Mi abuela teje una bufanda calentita.', 'Los piratas buscan un tesoro.', 'El robot sabe bailar.',
        'En el circo hay payasos y acróbatas.', 'El caracol lleva su casa a la espalda.', 'En otoño volamos cometas.',
        '¿Cómo se llama tu mejor amigo?', '¿Ya sabes escribir sin mirar?', '¿Qué haces en las vacaciones?', '¿Dónde está mi otro zapato?',
        '¿Has practicado hoy?', '¿Prefieres helado o tarta?', '¿Quién se ha comido la tarta?', '¡Bien, tenemos vacaciones!',
        '¡La práctica hace al maestro!', '¡No mires las teclas!', '¡Cuidado, que viene la pelota!', '¡Lo has hecho genial!',
        'Atención: el perro está suelto.', 'Hola, ¿qué tal estás?', '¡Mira, está nevando!', 'Recuerda: los nombres se escriben con mayúscula.',
      ],

      numberSentences: [
        'Tengo 9 años.', 'Tenemos 2 gatos y 1 perro.', 'El libro tiene 120 páginas.', 'Un año tiene 12 meses.',
        'Una semana tiene 7 días.', 'Un día tiene 24 horas.', 'Una hora tiene 60 minutos.', 'Un equipo de fútbol tiene 11 jugadores.',
        'Sé contar hasta 100.', 'Quedamos a las 3.', 'La araña tiene 8 patas.', 'En mi clase somos 25 niños.',
        'El escarabajo tiene 6 patas.', 'La abuela pronto cumple 70 años.', 'Tengo 10 dedos en las manos y 10 en los pies.', 'El autobús sale a las 8 de la mañana.',
        'En el árbol hay 5 pájaros.', 'Un dado tiene 6 caras.', 'El partido termina 3 a 2.', 'En el año 2030 ya seré mayor.',
      ],

      interjections: {
        excl: ['Hola', 'Bien', 'Bravo', 'Genial', 'Guau', 'Alto', 'Socorro', 'Mira', 'Gracias', 'Ánimo', 'Vamos', 'Cuidado', 'Vale', 'Sí', 'No'],
        quest: ['Quién', 'Cómo', 'Qué', 'Dónde', 'Cuándo', 'Cuál', 'Seguro', 'Ya', 'Sí', 'No', 'Vale'],
        colon: ['Atención', 'Consejo', 'Aviso', 'Recuerda', 'Pregunta', 'Respuesta', 'Nombre', 'Lugar'],
      },
    }],
  };
})(window.BT);
