'use strict';
/* TastaturTrainer – interface en français et cours pour le clavier suisse romand (QWERTZ). */
(function (BT) {
  const plural = (n, one, many) => (n === 1 ? one : many);

  BT.I18N.fr = {
    meta: { code: 'fr', name: 'Français (Suisse)', flag: 'CH', locale: 'fr-CH', keepCase: true },

    ui: {
      app: { title: 'TastaturTrainer – L’aventure des dix doigts', mascot: 'Professeur Hibou' },
      common: { cancel: 'Annuler', ok: 'OK', back: 'Retour', again: '↻ Encore', save: 'Enregistrer' },
      top: {
        home: 'Accueil', stars: 'Étoiles récoltées', streak: 'Jours d’entraînement d’affilée',
        level: '{title} – {into} sur {need} XP', sound: 'Son activé ou coupé', switchProfile: 'Changer de profil',
        reset: 'Effacer', resetTitle: 'Effacer les résultats (espace parents)',
      },
      toast: {
        goal: '🥇 <b>Objectif du jour atteint !</b> Bravo, continue !',
        noStorage: '⚠️ Ton navigateur ne peut pas enregistrer. La progression sera perdue à la fermeture.',
        prevLesson: '🔒 Termine d’abord la leçon d’avant !',
        lessonLocked: '🔒 Cette leçon est encore fermée.',
        newBadge: '{icon} Nouveau badge : <b>{title}</b>',
        nameSaved: '✓ Nom enregistré',
        pinSet: '🔒 Code PIN enregistré', pinRemoved: 'Code PIN supprimé',
        unlocked: '🔓 Toutes les leçons et tous les jeux sont ouverts.',
        backupLoaded: '✓ Sauvegarde chargée',
        invalidBackup: '⚠️ Ce fichier n’est pas une sauvegarde valable.',
        fileTooBig: '⚠️ Ce fichier est trop gros pour une sauvegarde.',
        progressReset: 'Progression effacée',
        allCleared: 'Tous les résultats ont été effacés.',
      },
      pin: {
        title: 'Bonjour {name} !', enter: 'Saisis ton code PIN :', forgot: 'Code PIN oublié ? Demande à un adulte.', wait: 'Trop de tentatives. Attends {n} secondes.',
        newTitle: 'Créer un code PIN', newText: 'Choisis 4 chiffres faciles à retenir.', first: 'Code PIN', repeat: 'Répète le code PIN',
        digits: 'Le code PIN doit contenir exactement 4 chiffres.', mismatch: 'Les deux codes ne sont pas identiques.',
      },
      reset: {
        title: 'Effacer', text: 'Que veux-tu effacer ? On ne peut pas revenir en arrière.',
        fileHint: 'Les résultats sont dans ce fichier : {path}',
        profile: 'Effacer seulement la progression de {name}', all: 'Tout effacer (tous les profils et tous les résultats)',
      },
      reward: {
        levelUp: '🎉 <b>Niveau {level}</b> atteint : {title} !',
        newAnimals: 'Nouveaux animaux débloqués :',
        choose: 'Choisir maintenant',
        newBadges: 'Nouveaux badges !',
        record: '🏅 Nouveau record !',
      },
      welcome: {
        locked: 'Protégé par un code PIN',
        title: 'Bienvenue dans TastaturTrainer !',
        lead: 'Apprends à taper avec les dix doigts, pas à pas, avec des jeux, des étoiles et des badges.',
        who: 'Qui s’entraîne aujourd’hui ?',
        profileSub: 'Niveau {level} · ⭐ {stars}',
        newProfile: 'Nouveau profil',
        newProfileSub: 'Un pour chaque enfant',
        privacy: 'Toutes les données restent sur cet ordinateur. Rien n’est envoyé sur Internet.',
        language: 'Langue', keyboard: 'Clavier',
      },
      profile: {
        title: 'Nouveau profil', name: 'Comment t’appelles-tu ?', namePh: 'Ton prénom', animal: 'Choisis ton animal :',
        more: 'Tu débloques d’autres animaux en montant de niveau !', go: 'C’est parti !',
      },
      hello: {
        title: 'Bonjour {name} !',
        intro: 'Je suis <b>{mascot}</b> et je t’accompagne dans ton aventure.',
        guide: 'Avant de commencer, regarde comment taper avec les dix doigts. Cela prend deux minutes !',
        skip: 'Commencer tout de suite', toGuide: '📖 Mode d’emploi',
      },
      home: {
        greetings: ['Bonjour', 'Salut', 'Coucou', 'Content de te voir'],
        hiNew: 'Bonjour <b>{name}</b> ! Regarde d’abord le <b>mode d’emploi</b>, puis on commence la leçon 1 !',
        hiDone: 'Bravo, <b>{name}</b> ! Tu as fini toutes les leçons. Récolte toutes les étoiles, ou défie les animaux à la course !',
        hi: '{greeting}, <b>{name}</b> !',
        continue: '▶ Leçon {n} : {title}',
        toMap: '🗺️ Vers le parcours',
        guide: '📖 Mode d’emploi',
        goal: 'Objectif du jour',
        goalOf: '{min} sur {goal} minutes',
        streak: (p) => `🔥 <b>${p.n}</b> ${plural(p.n, 'jour', 'jours')} d’affilée`,
        xpTo: '{into} / {need} XP avant le niveau {next}',
      },
      tile: {
        map: ['Parcours', 'Toutes les leçons et tous les mondes'],
        games: ['Jeux', 'Éclair, pluie de mots, course'],
        training: ['Entraînement', 'Revoir les touches difficiles'],
        guide: ['Mode d’emploi', 'Position de base et astuces'],
        trophies: ['Succès', '{n} badges sur {total}'],
        stats: ['Statistiques', 'À quelle vitesse tapes-tu ?'],
        settings: ['Réglages', 'Son, affichage, langue, parents'],
      },
      map: { title: '🗺️ Parcours', lead: 'Une étoile suffit pour ouvrir la leçon suivante. Tu peux avancer à ton rythme.' },
      intro: {
        back: '← Parcours',
        tag: '{world} · Leçon {n} sur {total}',
        best: 'Meilleur résultat :',
        try: '⌨️ Essaie : appuie sur les nouvelles touches de ton clavier !',
        tryNew: '👍 Bravo ! C’était {key} – {finger}',
        tryOther: 'C’était {key} – {finger}',
        spaceKey: 'la barre d’espace',
        star1: 'dès 80 % de frappes justes',
        star2: 'dès 90 %',
        star3: 'dès 96 % et {zpm} caractères/min',
        start: 'C’est parti !',
        shiftLeft: 'à gauche : <b>{finger}</b> – pour les lettres de la main droite (H, J, K, L…)',
        shiftRight: 'à droite : <b>{finger}</b> – pour les lettres de la main gauche (A, S, D, F…)',
        allKeys: '🏆 Toutes les lettres, la ponctuation et les majuscules',
        shiftCombo: '= ⇧ + {base} – <b>{finger}</b>, ⇧ {withShift}',
      },
      finger: {
        with: 'avec {f}',
        shiftHint: 'tiens ⇧ {ws}, appuie sur {key} {wf}',
        altHint: 'tiens {altgr} {wa}, appuie sur {key} {wf}',
        altShiftHint: 'tiens {altgr} {wa} et ⇧ {ws}, appuie sur {key} {wf}',
        deadHint: 'd’abord {first} (rien ne s’affiche), puis {then}',
        deadNow: 'maintenant, la lettre : {then}',
      },
      key: { space: 'espace' },
      hands: { left: 'gauche', right: 'droite' },
      tv: {
        acc: 'Précision', zpm: 'Caractères par minute', zpmUnit: 'caractères/min', combo: 'Touches justes d’affilée',
        caps: '⚠️ Le verrouillage des majuscules <b>⇪</b> est allumé ! Appuie une fois dessus pour l’éteindre.',
        blind: '🙈 <b>Mode pro :</b> le clavier à l’écran est caché. Dans les leçons, cela donne +25 % d’XP.',
        kbOff: '🙈 Cacher le clavier', kbOn: '👀 Montrer le clavier',
        kbOffTitle: 'Cacher le clavier à l’écran (mode pro, +25 % d’XP dans les leçons)',
        kbOnTitle: 'Réafficher le clavier à l’écran',
        comboPop: '🔥 {n} d’affilée !',
        done: '✅ Terminé !',
      },
      ts: { quit: 'Quitter', pause: 'Pause', foot: 'Les yeux sur l’écran, pas sur les doigts !', escPause: '= pause' },
      pause: { title: 'Pause', text: 'Respire un coup et secoue tes mains !', resume: '▶ Continuer', restart: '↻ Recommencer la manche', quit: '✕ Quitter' },
      round: {
        title: 'Leçon {n} : {title}',
        sub: 'Manche {r} sur 3 · {label}',
        done: 'Manche {r} réussie !',
        next: 'Vers la manche {r}',
        newKeys: 'Nouvelles touches', mix: 'Mélange de lettres', words: 'Mots', syllables: 'Syllabes', capitals: 'Majuscules',
        nouns: 'Prénoms', sentences: 'Phrases', punct: 'Ponctuation', exclaim: 'Exclamations et questions', digitDrill: 'Chiffres',
        numbers: 'Nombres', numberSentences: 'Phrases avec des nombres',
      },
      stat: { correct: 'justes', zpm: 'caractères/min', errors: 'erreurs', points: 'points', hits: 'réussites', words: 'mots', level: 'niveau' },
      hist: { lesson: 'Leçon {l} · manche {r}', training: 'Entraînement : {name}', race: 'Course : {name}' },
      result: {
        perfect: 'Parfait !', passed: 'Leçon réussie !', failed: 'Presque !',
        fail: 'Il faut au moins 80 % de frappes justes pour gagner une étoile. Tape un peu plus lentement et garde les yeux sur l’écran.',
        needSpeed: 'Quelle précision ! Pour la troisième étoile, il faut aussi {zpm} caractères par minute.',
        moreAcc: '{praise} Pour plus d’étoiles, tape encore plus juste !',
        blind: '🙈 Bonus sans regarder +25 %', first: '🆕 Réussi pour la première fois',
        again: '↻ Encore', next: 'Leçon suivante ▶', map: '🗺️ Parcours', retry: '↻ Réessayer',
        level: 'Niveau {level} · {title} · {into} / {need} XP',
      },
      guide: {
        title: '📖 Mode d’emploi', step: 'Étape {n} sur {total}', prev: '← Retour', next: 'Suite →',
        toLesson: 'Vers la leçon {n} ▶', toMap: 'Vers le parcours ▶',
        done: '🎉 <b>Bravo !</b> Tu connais la position de base. Tu peux passer à la leçon 1 !',
      },
      training: {
        title: '🏋️ Entraînement', lead: 'Entraînement libre : pas d’étoiles, mais des XP. Seulement des touches déjà apprises.',
        weak: 'Touches difficiles', words: 'Mélange de mots', home: 'Rangée de base', sentences: 'Phrases',
        weakHas: 'Ces touches te donnent encore du fil à retordre :',
        weakNone: 'Pas encore assez de données. Fais d’abord quelques leçons : je te montrerai quoi revoir.',
        wordsDesc: 'Des mots au hasard, avec les lettres que tu connais déjà.',
        homeDesc: 'Retour aux sources : {home}, plus G et H.',
        sentencesDesc: 'Des phrases entières, avec majuscules et ponctuation.',
        errPct: '{n} % d’erreurs', go: 'S’entraîner', locked: '🔒 Encore fermé',
        screen: 'Entraînement : {name}', sub: 'Entraînement libre', done: 'Entraînement terminé !',
      },
      trophies: {
        title: '🏆 Succès', count: '{n} badges sur {total}', animal: 'Ton animal',
        animalHelp: 'Clique sur un animal débloqué pour le choisir. Les nouveaux animaux arrivent avec les niveaux.',
        chosen: '✓ Choisi', free: 'Libre', locked: '🔒 Niveau {n}',
      },
      stats: {
        title: '📊 Statistiques', lead: 'Voici tes progrès, {name}.',
        time: 'Temps d’entraînement', keys: 'frappes justes', best: 'Record : caractères par minute', acc: 'Précision (10 dernières manches)',
        stars: 'Étoiles', streak: 'Jours d’affilée (record : {n})', min: '{m} min', hm: '{h} h {m} min',
        chartTitle: 'Ta vitesse – les {n} dernières manches',
        chartLead: 'Caractères par minute. Passe la souris sur une barre pour les détails.',
        empty: 'Pas encore de manche. Lance-toi, et tu verras ici ta vitesse augmenter !',
        older: '← plus ancien', newer: 'plus récent →', table: 'Afficher le tableau',
        colDate: 'Date', colEx: 'Exercice', colZpm: 'Caractères/min', colAcc: 'Justesse',
        tip: '{date} · {label}<br><b>{zpm} caractères/min</b> · {acc} % de justes',
        heatTitle: 'Où sont les erreurs ?',
        heatLead: 'Plus une touche est foncée, plus tu t’y trompes. Les touches grises n’ont pas encore assez servi.',
        rate: 'Taux d’erreurs :', heat: ['moins de 2 %', '2–5 %', '5–10 %', '10–20 %', 'plus de 20 %'], noData: 'pas encore de données',
        keyTip: '{key} : {rate} % d’erreurs sur {n} frappes',
        weak: 'Tes touches à revoir :', practice: '🎯 S’entraîner',
        weakNone: 'Quand tu auras un peu plus pratiqué, tes touches difficiles s’afficheront ici.',
      },
      settings: {
        title: '⚙️ Réglages',
        profile: '👤 Profil', name: 'Prénom', animal: 'Animal', animalDesc: 'D’autres animaux arrivent avec les niveaux.', change: 'Changer',
        switch: 'Changer de profil', profiles: '👥 Profils',
        pin: 'Code PIN', pinDesc: 'Il faut saisir le code PIN pour ouvrir ce profil.', pinSet: 'Créer un code PIN', pinChange: 'Modifier', pinRemove: 'Supprimer',
        language: '🌍 Langue et clavier',
        languageDesc: 'Ce réglage change les textes, les exercices et la disposition du clavier. La progression est enregistrée séparément pour chaque langue et chaque clavier.',
        keyboard: 'Clavier',
        betaNote: 'Bêta : les textes de cette version ont été rédigés par une IA et n’ont pas encore été relus par une personne de langue maternelle. Tes corrections sont les bienvenues !',
        sound: '🔊 Son', sounds: 'Bruitages', soundsDesc: 'Sons pour les réussites, les erreurs et les jeux',
        keySound: 'Bruit de frappe', keySoundDesc: 'Un petit clic à chaque touche juste',
        display: '🖥️ Affichage', showKeyboard: 'Montrer le clavier à l’écran', showKeyboardDesc: 'Caché = mode pro, avec +25 % d’XP',
        showHands: 'Montrer les mains', showHandsDesc: 'Indique quel doigt doit appuyer',
        showHint: 'Montrer l’indice du doigt', showHintDesc: 'Une courte phrase dit quel doigt appuie sur la prochaine touche',
        textSize: 'Taille du texte', small: 'Petite', normal: 'Normale', large: 'Grande',
        theme: 'Apparence', light: '☀️ Clair', dark: '🌙 Sombre',
        goal: '🎯 Objectif du jour', goalMin: 'Minutes par jour', goalDesc: 'On compte seulement le temps de frappe, dans les leçons, l’entraînement et les jeux.',
        parents: '👪 Pour les parents', unlock: 'Ouvrir toutes les leçons', unlockDesc: 'Par exemple si l’enfant a déjà des bases.',
        backup: 'Sauvegarde', backupDesc: 'Enregistrer tous les profils dans un fichier, ou les restaurer.',
        export: '⬇️ Exporter', import: '⬆️ Importer', file: 'tastaturtrainer-sauvegarde-{date}.json',
        reset: 'Effacer la progression', resetDesc: 'Efface les étoiles, les XP et les statistiques de ce profil.', resetBtn: 'Effacer',
        del: 'Supprimer le profil', delDesc: 'Enlève « {name} » complètement.', delBtn: 'Supprimer',
        storage: 'Où sont les résultats',
        storageFile: 'Fichier : {path}. Effacer ce fichier pendant que l’application est fermée remet tout à zéro.',
        storageBrowser: 'Dans le navigateur de cet ordinateur, pour cet utilisateur et ce navigateur.',
        footnote: 'Toutes les données restent dans ce navigateur. Rien ne part sur Internet.',
        gateTitle: 'Espace parents', gateText: 'Résous ce petit calcul :',
        importTitle: 'Charger la sauvegarde ?', importText: 'La sauvegarde contient {n} profil(s). Elle remplace tous les profils actuellement sur cet ordinateur.', importOk: 'Oui, charger',
        resetTitle: 'Effacer la progression ?', resetText: 'Les étoiles, les XP, les badges et les statistiques de « {name} » seront effacés.',
        delTitle: 'Supprimer le profil ?', delText: 'Le profil « {name} » sera supprimé avec toutes ses données.',
      },
      games: {
        title: '🎮 Jeux', lead: 'On s’entraîne en jouant ! Les jeux n’utilisent que les touches déjà apprises.',
        record: '🏅 Record : {n} points', noRecord: 'Pas encore de record', raceBeaten: '🏅 {n} animaux battus sur {total}',
        play: '▶ Jouer', lock: '🔒 Termine la leçon {n} pour ouvrir ce jeu', back: '← Jeux',
        blitz: ['Éclair de touches', 'Une touche apparaît : appuie dessus le plus vite possible ! Combien en 60 secondes ?'],
        rain: ['Pluie de mots', 'Des mots tombent du ciel. Tape-les avant qu’ils touchent le sol !'],
        race: ['Course des animaux', 'Affronte des animaux rapides. Qui tape le plus vite jusqu’à l’arrivée ?'],
      },
      blitz: {
        intro: 'Appuie le plus vite possible sur la touche qui s’affiche.<br>Si tu hésites, elle s’allume sur le clavier pour t’aider.<br><br><b>On y va ? Appuie sur la <kbd>barre d’espace</kbd> !</b>',
        go: 'Partez !', streak: '🔥 {n} d’affilée ! +{p} par réussite', keepGoing: 'Continue !', wrong: 'Oups, ce n’était pas la bonne touche.',
        over: 'Le temps est écoulé !',
      },
      rain: {
        text1: 'Des mots tombent du ciel ! Tape-les avant qu’ils touchent le sol.<br>Commence par la première lettre : le mot se marque alors.',
        text2: 'Tu as 3 cœurs. Tous les 8 mots, le niveau augmente.',
        keys: '<kbd>Espace</kbd> départ · <kbd>Échap</kbd> pause', resume: '<kbd>Espace</kbd> pour continuer',
        level: 'Niveau {n} ! 🚀', over: 'Partie terminée !',
        sub: (p) => `Tu as réussi ${p.n} ${plural(p.n, 'mot', 'mots')}.`,
      },
      race: {
        back: '← Adversaires', lead: 'Choisis ton adversaire ! Chaque animal tape à une vitesse régulière. Bats-en un pour défier le suivant.',
        speed: '{n} caractères/min', beaten: '🏅 Battu – ta vitesse : {n}', challenge: '⚔️ Défier', locked: '🔒 Bats d’abord l’animal d’avant',
        start: 'Appuie sur la <kbd>barre d’espace</kbd> pour partir !', go: 'PARTEZ !',
        win: 'Gagné !', lose: 'Perdu de peu !', winSub: 'Tu as été plus rapide que {name} !',
        loseSub: '{name} a été plus rapide cette fois. Entraîne-toi et réessaie !',
        you: 'ta vitesse', them: 'vitesse {icon}', next: 'Adversaire suivant : {icon} ▶',
      },
    },

    fingers: {
      LP: { name: 'auriculaire gauche', dat: 'l’auriculaire gauche' },
      LR: { name: 'annulaire gauche', dat: 'l’annulaire gauche' },
      LM: { name: 'majeur gauche', dat: 'le majeur gauche' },
      LI: { name: 'index gauche', dat: 'l’index gauche' },
      LT: { name: 'pouce gauche', dat: 'le pouce gauche' },
      RT: { name: 'pouce droit', dat: 'le pouce droit' },
      RI: { name: 'index droit', dat: 'l’index droit' },
      RM: { name: 'majeur droit', dat: 'le majeur droit' },
      RR: { name: 'annulaire droit', dat: 'l’annulaire droit' },
      RP: { name: 'auriculaire droit', dat: 'l’auriculaire droit' },
      TH: { name: 'pouce', dat: 'le pouce' },
    },
    fingerTypes: { pinky: 'Auriculaire', ring: 'Annulaire', middle: 'Majeur', index: 'Index', thumb: 'Pouce' },
    keyNames: {
      ' ': 'espace', ',': 'virgule', '.': 'point', '-': 'trait d’union',
      '!': 'point d’exclamation', '?': 'point d’interrogation', ':': 'deux-points',
      'ß': 'eszett', ';': 'point-virgule', "'": 'apostrophe', '/': 'barre oblique',
      'é': 'e accent aigu', 'è': 'e accent grave', 'à': 'a accent grave', 'ç': 'c cédille',
    },

    racers: { snail: 'Suzie l’escargot', turtle: 'Théo la tortue', duck: 'Emma le canard', rabbit: 'Hop le lièvre', horse: 'Paula le cheval', cheetah: 'Flash le guépard' },

    levelTitles: ['Poussin des touches', 'Talent de la frappe', 'Doigts agiles', 'As du clavier', 'Pro des lettres', 'Ninja de la frappe',
      'Fusée des mots', 'Doigts éclair', 'Génie de la frappe', 'Star du clavier', 'Légende du clavier', 'Superstar', 'Merveille des doigts',
      'Champion des touches', 'Légende de la frappe'],

    tips: [
      'Regarde l’écran pendant que tu tapes, pas les touches.',
      'Tes index trouvent les repères sur F et J, sans regarder.',
      'Mieux vaut lent et juste que rapide et faux.',
      'La barre d’espace se tape avec le pouce.',
      'Dix minutes chaque jour valent mieux qu’une heure une fois par semaine.',
      'Après chaque touche, les doigts reviennent à leur place.',
      'Garde le dos droit et les épaules détendues.',
      'Fais une pause de temps en temps et secoue tes mains.',
      'Pour une majuscule, la touche Maj est tenue par l’autre main.',
      'Cache le clavier quand tu te sens à l’aise : cela donne des XP en plus !',
    ],

    praise: [
      { min: 0.99, texts: ['Waouh, presque sans faute ! 🤩', 'Excellent !', 'D’une précision incroyable !'] },
      { min: 0.95, texts: ['Super !', 'Bravo !', 'Très bien, continue !'] },
      { min: 0.9, texts: ['Bien joué !', 'Joli ! Tu progresses.'] },
      { min: 0.8, texts: ['C’est fait ! Un peu plus lentement, et les fautes diminuent.', 'Bien ! Surveille encore un peu la précision.'] },
      { min: 0, texts: ['N’abandonne pas ! Tape un peu plus lentement : la précision compte plus que la vitesse.'] },
    ],

    achievements: {
      first: ['Premier pas', 'Réussis ta première leçon.'],
      guide: ['Sur la bonne voie', 'Lis le mode d’emploi jusqu’au bout et essaie la position de base.'],
      world0: ['Île explorée', 'Réussis toutes les leçons du premier monde.'],
      world1: ['Forêt traversée', 'Réussis toutes les leçons du deuxième monde.'],
      world2: ['Cristaux trouvés', 'Réussis toutes les leçons du troisième monde.'],
      world3: ['Dragon apprivoisé', 'Réussis toutes les leçons du quatrième monde.'],
      perfect: ['Sans faute !', 'Réussis une manche entièrement sans erreur.'],
      perfect10: ['Dans le mille', 'Réussis 10 manches sans erreur.'],
      stars10: ['10 étoiles', 'Récolte 10 étoiles.'],
      stars30: ['Pluie d’étoiles', 'Récolte 30 étoiles.'],
      starsAll: ['Superstar', 'Récolte toutes les étoiles d’un cours.'],
      keys1k: ['Mille touches', 'Tape 1 000 caractères justes.'],
      keys10k: ['Fusée du clavier', 'Tape 10 000 caractères justes.'],
      keys50k: ['Univers de la frappe', 'Tape 50 000 caractères justes.'],
      speed60: ['Doigts agiles', 'Atteins 60 caractères par minute dans une manche.'],
      speed100: ['Rapide comme l’éclair', 'Atteins 100 caractères par minute dans une manche.'],
      speed150: ['Doigts turbo', 'Atteins 150 caractères par minute dans une manche.'],
      goal: ['Objectif du jour', 'Atteins ton objectif du jour.'],
      streak3: ['Tu as tenu', 'Entraîne-toi 3 jours de suite.'],
      streak7: ['Une semaine entière', 'Entraîne-toi 7 jours de suite.'],
      blind: ['Sans regarder', 'Réussis une leçon avec le clavier caché.'],
      blitz: ['Pro de l’éclair', 'Réussis 50 touches dans Éclair de touches.'],
      rain: ['Magie de la pluie', 'Atteins 500 points dans Pluie de mots.'],
      race1: ['Première victoire', 'Gagne une course contre un animal.'],
      raceAll: ['Guépard battu', 'Gagne la course contre le guépard.'],
      level5: ['En progression', 'Atteins le niveau 5.'],
      level10: ['Couronné', 'Atteins le niveau 10.'],
    },

    guide: [
      { title: 'Taper sans regarder, c’est quoi ?', body: `
        <p>La <b>dactylographie</b>, ou <b>frappe à dix doigts</b>, c’est taper avec tous les doigts, <b>sans regarder le clavier</b>.</p>
        <p>Chaque doigt s’occupe de quelques touches. Au début, c’est inhabituel. Avec un peu d’entraînement, tu tapes bien plus vite qu’avec deux doigts, et tes yeux restent sur l’écran.</p>
        <div class="compare">
          <div class="cmp bad"><span class="cmp-ic">🐢</span><b>Chercher avec deux doigts</b><span>Les yeux sautent sans arrêt du clavier à l’écran.</span></div>
          <div class="cmp good"><span class="cmp-ic">🚀</span><b>Dix doigts</b><span>Les doigts trouvent les touches tout seuls. Les yeux restent sur le texte.</span></div>
        </div>` },
      { title: 'Bien s’asseoir', body: `
        <ul class="checklist">
          <li><span>🧍</span><div>Garde le dos droit, appuyé contre le dossier.</div></li>
          <li><span>🦶</span><div>Les deux pieds sont à plat sur le sol.</div></li>
          <li><span>💪</span><div>Les épaules sont détendues, les coudes à peu près à angle droit.</div></li>
          <li><span>🖐️</span><div>Les poignets flottent un peu au-dessus du bord de la table. Les doigts sont légèrement arrondis, comme les pattes d’un petit chat.</div></li>
          <li><span>🖥️</span><div>L’écran est à peu près à une longueur de bras.</div></li>
        </ul>` },
      { title: 'La position de base', body: `
        <p>Tes doigts ont une maison : la <b>rangée du milieu</b> du clavier.</p>
        <p>À gauche, les doigts reposent sur <b>{homeLeft}</b>, à droite sur <b>{homeRight}</b>. Les pouces reposent sur la <b>barre d’espace</b>.</p>
        <p>Après chaque touche, le doigt rentre tout de suite à la maison.</p>` },
      { title: 'Les repères F et J', body: `
        <p>Les touches <b>F</b> et <b>J</b> ont un petit <b>repère</b> en relief. Cherche-le avec tes index !</p>
        <p>Tu retrouves ainsi la position de base sans regarder. Si tes doigts ont quitté leur place, cherche les repères.</p>` },
      { title: 'Chaque doigt a sa couleur', body: `
        <p>Sur le clavier à l’écran, la couleur dit quel doigt appuie. <b>Même couleur = même doigt</b>, à gauche et à droite.</p>
        <div class="legend">{legend}</div>
        <p>Les index ont le plus de travail : chacun s’occupe de deux colonnes !</p>` },
      { title: 'Astuces de pro', body: `
        <ul class="checklist">
          <li><span>🎯</span><div><b>Juste avant rapide :</b> tape plutôt lentement et correctement. La vitesse vient toute seule.</div></li>
          <li><span>🙈</span><div><b>Ne pas regarder :</b> même si c’est difficile, garde les yeux sur l’écran. Quand tu te sens à l’aise, cache le clavier.</div></li>
          <li><span>🏠</span><div><b>Retour à la maison :</b> après chaque touche, le doigt revient à sa place.</div></li>
          <li><span>👍</span><div><b>Barre d’espace :</b> tu l’actionnes avec le pouce.</div></li>
          <li><span>⇧</span><div><b>Majuscules :</b> la touche Maj est toujours tenue par l’autre main.</div></li>
          <li><span>📅</span><div><b>Un peu chaque jour :</b> 10 minutes par jour valent mieux qu’une heure le week-end.</div></li>
          <li><span>🤲</span><div><b>Pauses :</b> si les mains fatiguent, secoue-les un moment.</div></li>
        </ul>` },
      { title: 'Comment marche TastaturTrainer', body: `
        <ul class="checklist">
          <li><span>🗺️</span><div><b>Parcours :</b> {lessons} leçons dans {worlds} mondes. Chaque leçon t’apprend de nouvelles touches.</div></li>
          <li><span>🔁</span><div><b>3 manches par leçon :</b> d’abord les nouvelles touches, puis un mélange de lettres, puis de vrais mots.</div></li>
          <li><span>⭐</span><div><b>Étoiles :</b> dès 80 % de frappes justes, une étoile ; dès 90 %, deux ; dès 96 % et si tu atteins la vitesse demandée, trois. Une étoile ouvre la leçon suivante.</div></li>
          <li><span>✨</span><div><b>XP et niveaux :</b> chaque caractère juste rapporte des points. Les nouveaux niveaux débloquent des animaux.</div></li>
          <li><span>🎮</span><div><b>Jeux :</b> Éclair de touches, Pluie de mots et Course des animaux. Ils n’utilisent que les touches que tu connais.</div></li>
          <li><span>🔴</span><div><b>Une faute ?</b> La lettre devient rouge. Tape simplement la bonne touche : pas besoin d’effacer.</div></li>
        </ul>` },
      { title: 'À toi d’essayer !', body: `
        <p>Pose tes doigts sur la position de base et tape les lettres l’une après l’autre. La barre d’espace se tape avec le pouce.</p>` },
    ],

    /* Les exercices utilisent l’apostrophe droite et l’espace ordinaire.
     * L’identifiant du cours sert de clé de sauvegarde. */
    courses: [{
      id: 'frch', layout: 'chfr', keyboard: 'Clavier suisse romand (QWERTZ)', regions: ['CH'], locale: 'fr-CH',
      worlds: [
        { id: 0, name: 'Île des repères', icon: '🏝️', color: '#18b6a0', desc: 'Les doigts trouvent leur maison.' },
        { id: 1, name: 'Forêt d’en haut', icon: '🌳', color: '#3fa34d', desc: 'Les doigts montent d’une rangée.' },
        { id: 2, name: 'Grotte d’en bas', icon: '💎', color: '#5b7cfa', desc: 'La rangée du bas, puis è et à.' },
        { id: 3, name: 'Château des phrases', icon: '🏰', color: '#f0643c', desc: 'Majuscules, signes, chiffres, phrases, puis accents et Alt Gr.' },
      ],
      lessons: [
        { id: 'fj', world: 0, title: 'F et J', keys: ['f', 'j'],
          intro: 'Sur <b>F</b> et <b>J</b>, un petit trait aide tes index. Le gauche reste sur F, le droit sur J. Les pouces reposent sur la barre d’espace.',
          tip: 'Cherche les traits sans regarder le clavier.' },
        { id: 'dk', world: 0, title: 'D et K', keys: ['d', 'k'],
          intro: 'Les majeurs sont juste à côté : <b>D</b> à gauche, <b>K</b> à droite.',
          tip: 'Les index ne quittent pas F et J.' },
        { id: 'sl', world: 0, title: 'S et L', keys: ['s', 'l'],
          intro: 'Les annulaires arrivent : <b>S</b> à gauche, <b>L</b> à droite.',
          tip: 'L’annulaire est maladroit au début. C’est normal.' },
        { id: 'a-e', world: 0, title: 'A et é', keys: ['a', 'é'],
          intro: 'Les auriculaires ferment la maison : <b>A</b> à gauche, <b>é</b> à droite. Tes huit doigts sont sur <b>A S D F</b> et <b>J K L é</b>.',
          tip: 'Tape é sans Maj. Après chaque frappe, reviens à la maison.' },
        { id: 'gh', world: 0, title: 'G et H', keys: ['g', 'h'],
          intro: 'Les index glissent vers le milieu : <b>G</b> à gauche, <b>H</b> à droite. Puis ils rentrent sur F et J.',
          tip: 'Un pas vers le centre, et on revient aux repères.' },
        { id: 'ei', world: 1, title: 'E et I', keys: ['e', 'i'],
          intro: 'Les majeurs montent : <b>E</b> au-dessus de D, <b>I</b> au-dessus de K. Tu peux déjà écrire de vrais mots.',
          tip: 'Seul le majeur bouge. Les autres doigts restent en place.' },
        { id: 'ru', world: 1, title: 'R et U', keys: ['r', 'u'],
          intro: 'Les index montent en biais : <b>R</b> au-dessus de F, <b>U</b> au-dessus de J.',
          tip: 'Étire l’index, puis repose-le sur son repère.' },
        { id: 'tz', world: 1, title: 'T et Z', keys: ['t', 'z'],
          intro: 'Les index montent encore, vers le centre : <b>T</b> à gauche, <b>Z</b> à droite. Sur ce clavier, Z est en haut.',
          tip: 'T et Z sont voisins : T avec l’index gauche, Z avec l’index droit.' },
        { id: 'nm', world: 1, title: 'N et M', keys: ['n', 'm'],
          intro: 'L’index droit descend : <b>N</b> est en biais sous J, <b>M</b> est juste à côté.',
          tip: 'N sert très souvent. Le doigt revient ensuite sur J.' },
        { id: 'wo', world: 1, title: 'W et O', keys: ['w', 'o'],
          intro: 'Les annulaires montent : <b>W</b> au-dessus de S, <b>O</b> au-dessus de L.',
          tip: 'L’auriculaire reste à la maison pendant que l’annulaire travaille.' },
        { id: 'c-comma', world: 2, title: 'C et virgule', keys: ['c', ','],
          intro: 'Les majeurs descendent : <b>C</b> sous D, et la <b>virgule</b> sous K.',
          tip: 'La virgule marque une petite pause dans la phrase.' },
        { id: 'vb', world: 2, title: 'V et B', keys: ['v', 'b'],
          intro: 'L’index gauche descend : <b>V</b> sous F, <b>B</b> juste à côté, vers le milieu.',
          tip: 'B est un peu loin. Étire l’index, puis reviens sur F.' },
        { id: 'qp', world: 2, title: 'Q et P', keys: ['q', 'p'],
          intro: 'Les auriculaires montent : <b>Q</b> au-dessus de A, <b>P</b> au-dessus de la touche é.',
          tip: 'Q est presque toujours suivi de U.' },
        { id: 'x-dot', world: 2, title: 'X et point', keys: ['x', '.'],
          intro: 'Les annulaires descendent : <b>X</b> sous S, et le <b>point</b> sous L.',
          tip: 'Un point termine la phrase. Ensuite vient une majuscule, plus tard.' },
        { id: 'y-dash', world: 2, title: 'Y et trait', keys: ['y', '-'],
          intro: 'Les auriculaires descendent : <b>Y</b> sous A et le <b>trait d’union</b> sous la touche é. Y est en bas, Z est en haut.',
          tip: 'Le trait relie deux mots, comme arc-en-ciel.' },
        { id: 'accents', world: 2, title: 'è et à', keys: ['è', 'à'],
          intro: 'Tape <b>è</b> et <b>à</b> directement avec l’auriculaire droit, sans Maj. La touche è est à droite de P, et la touche à est à droite de é.',
          tip: 'Pas besoin de touche morte : tu appuies une seule fois.' },
        { id: 'shift', world: 3, title: 'Majuscules', type: 'shift', keys: [],
          intro: 'Pour une majuscule, l’autre main tient <b>Maj ⇧</b>. Un grand F : l’auriculaire droit tient la Maj de droite. Un grand J : l’auriculaire gauche tient la Maj de gauche.',
          tip: 'Une majuscule commence une phrase ou un prénom. Pour l’instant, é, è et à restent en minuscules.' },
        { id: 'punct', world: 3, title: 'Signes', type: 'punct', keys: ['!', '?', ':', "'"],
          intro: 'L’<b>apostrophe</b> est en haut à droite, en direct. Le <b>?</b> est Maj + apostrophe. Le <b>:</b> est Maj + point. Le <b>!</b> est Maj + la touche à droite de è.',
          tip: "Utilise l’apostrophe droite du clavier, comme dans j'ai." },
        { id: 'numbers', world: 3, title: 'Chiffres et ç', type: 'numbers', keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'ç'],
          intro: 'Les chiffres sont tout en haut. À gauche : <b>1</b> auriculaire, <b>2</b> annulaire, <b>3</b> majeur, <b>4</b> et <b>5</b> index. À droite : <b>6</b> et <b>7</b> index, <b>8</b> majeur, <b>9</b> annulaire, <b>0</b> auriculaire. Le <b>ç</b> est Maj + 4.',
          tip: 'Un seul doigt monte. Les autres restent à la maison.' },
        { id: 'sentences', world: 3, title: 'Phrases', type: 'sentences', keys: [],
          intro: 'Tu connais les lettres, les accents directs, les majuscules, les signes et les chiffres. Cette leçon assemble de vraies phrases.',
          tip: 'Régulier et juste vaut mieux que trop vite.' },
        { id: 'circonflexe', world: 3, title: 'Accent circonflexe', keys: ['â', 'ê', 'î', 'ô', 'û'],
          intro: 'L’accent circonflexe est la touche morte <b>^</b>, tout en haut à droite, avec l’auriculaire. Tu la touches : rien n’avance. Ensuite la voyelle : <b>â ê î ô û</b>.',
          tip: 'Le chapeau d’abord, la voyelle ensuite.' },
        { id: 'trema', world: 3, title: 'Tréma', keys: ['ë', 'ï'],
          intro: 'Le tréma <b>¨</b> est la touche morte à droite de è. Touche-la, rien n’avance, puis <b>e</b> ou <b>i</b>.',
          tip: 'ë dans Noël, ï dans maïs.' },
        { id: 'ugrave', world: 3, title: 'Accent grave : ù', keys: ['ù'],
          intro: 'Le <b>ù</b> utilise l’accent grave : Maj + la touche <b>^</b>, puis <b>u</b>. La touche morte ne fait pas avancer.',
          tip: 'Tape où, comme dans « Où vas-tu ? ». Pour l’accent grave, tiens Maj et appuie sur la touche du chapeau.' },
        { id: 'acc-maj', world: 3, title: 'É, È et À', keys: ['É', 'È', 'À'],
          intro: '<b>É</b> n’est pas Maj + é : Maj + é donne ö. Pour É : Alt Gr + apostrophe (ou Alt Gr + é), puis Maj + E. <b>È</b> et <b>À</b> : Maj + la touche ^, puis Maj + E ou Maj + A.',
          tip: 'Le premier appui est une touche morte. Il ne compte pas comme une lettre.' },
        { id: 'altgr', world: 3, title: 'Alt Gr', keys: ['@', '€'],
          intro: '<b>@</b> est Alt Gr + 2. <b>€</b> est Alt Gr + E.',
          tip: 'Alt Gr est la touche à droite de l’espace. Un seul geste, en la tenant.' },
      ],

      words: `
la sa las gala saga allé gag gaga hall as dada flash
le les de des se je elle il fil idée fée gel sel tel aide aise aile lie lié liée sale dalle salle fade
fille file filer fini fine fils si jase lisse rue dur feu jeu lune juge une muse mur ruse
luire mot tome ose sol roi oie joie foi loi soie loue bol or zoo ami mais main mine
animal anime nom mon ton son sonne non ni ne né menu nu nue nuée nuage mule miel mil mille
fer fermé ferme fermer mer mère père frère très après près règle lèvre fève zèbre zeste
reste rester été clé blé pré déjà voilà là élève école chien chat maison jardin fleur
rouge bleu vert jaune noir blanc soleil étoile pluie vent neige bois cheval vache
mouton poule canard lapin poisson pomme poire banane fraise melon raisin jus lait pain
livre cahier crayon table chaise porte amie copain copine jouer lire dessiner courir
nager chanter manger dormir merci bonjour salut petit grand gros beau joli doux fort
lent vite haut bas matin soir nuit jour semaine mois année papa maman bébé
ballon histoire lac pull robe train bateau oiseau colline herbe repas dehors
cuisine classe vitre sac écran doigt touche danse rivière bleue simple
garçon leçon français reçu façon maçon glaçon ça
j'ai l'ami l'amie l'eau l'herbe l'école d'or d'eau aujourd'hui qu'il
Léa Léo Noé Jade Hugo Lola Mila Nina Elsa Sami Axel Lina Noa Zoé Emma Lucie Marie
Paul Luna Rosa Iris Omar Adam Théo Chloé César Maé Léna Inès
tête fête même être île hôte sûr âme forêt août goûter
Noël maïs aïe mosaïque canoë
où d'où jusqu'où
Éloi Émilie Émile Ève
`.trim().split(/\s+/),

      sentences: [
        'Le chat joue dans le jardin.',
        'La lune éclaire la rue.',
        'Maman lit une histoire.',
        'Léa aime le jus de pomme.',
        'Le chien court après le ballon.',
        'Zoé dessine une maison.',
        'Il pleut sur le lac.',
        'Le zèbre mange de l\'herbe.',
        'Papa prépare le repas.',
        'Nous allons à l\'école.',
        'Le lapin saute dans l\'herbe.',
        'Jade range ses crayons.',
        'Un oiseau chante le matin.',
        'Théo porte un pull rouge.',
        'La neige tombe sans bruit.',
        'Le bateau avance sur l\'eau.',
        'Mila donne du pain aux canards.',
        'Le soleil brille derrière la colline.',
        'Hugo lit leçon après leçon.',
        'Le garçon lance le ballon.',
        'Le français est facile à lire.',
        'J\'ai deux chats et un chien.',
        'La fraise est très sucrée.',
        'Après l\'école, je joue dehors.',
        'Le père et la mère préparent le repas.',
        'Mon sac est ici.',
        'Qui veut du jus ?',
        'Bravo, tu as bien tapé !',
        'Salut, tu viens jouer ?',
        'Attention : le sol est mouillé.',
        'Regarde : un arc-en-ciel !',
        'J\'aime la pluie et le vent.',
        'Le poisson nage dans la rivière.',
        'Nina porte une robe bleue.',
        'Le train part à sept heures.',
        'Voilà mon ami Léo.',
        'La règle est simple : regarde l\'écran.',
        'Le dessert sent le citron.',
        'Les élèves rangent la classe.',
        'La cuisine sent bon.',
        'Le garçon a reçu un livre.',
        'Nous lisons à la maison.',
        'Est-ce que tu as fini ?',
        'Dix doigts dansent sur les touches.',
        'Lina pose sa main sur la table.',
        'Le canard glisse sur l\'eau.',
        'Chloé a trouvé une fraise.',
        'Le vent pousse le bateau.',
        'Adam compte les étoiles.',
        'La poule picore dans la cour.',
        'La fête a lieu en août.',
        'Noël approche et la forêt est blanche.',
        'Le canoë glisse sur l\'eau.',
        'Où vas-tu avec ton vélo ?',
        'Émilie et Ève jouent dans le jardin.',
        'À midi, Émile ouvre son livre.',
        'Ma cousine sourit avec joie.',
        'Léo répond oui.',
        'Le jus coûte 2 €.',
        'On lit le signe @ dans une adresse.',
      ],

      numberSentences: [
        'J\'ai 9 ans.',
        'Le bus passe à 7 heures.',
        'Une heure a 60 minutes.',
        'Une semaine a 7 jours.',
        'Il y a 12 mois dans l\'année.',
        'La classe a 24 élèves.',
        'Je compte jusqu\'à 100.',
        'Le train part à 8 heures.',
        'Un dé a 6 faces.',
        'J\'ai 10 doigts.',
        'Le score est de 3 à 2.',
        'En 2030 je serai grand.',
        'Le chat a 4 pattes.',
        'Nous sommes 5 amis.',
        'La leçon dure 10 minutes.',
        'Il y a 4 glaçons dans le verre.',
        'J\'ai reçu 2 cartes.',
        'Le garçon pose 6 livres sur la table.',
      ],

      interjections: {
        excl: ['Salut', 'Bravo', 'Super', 'Oui', 'Non', 'Stop', 'Merci', 'Vite', 'Coucou', 'Miam', 'Chut', 'Hourra', 'Hop', 'Allez', 'Génial'],
        quest: ['Qui', 'Quoi', 'Quel', 'Quelle', 'Quand', 'Comment'],
        colon: ['Astuce', 'Règle', 'Nom', 'Lieu', 'Score', 'Indice'],
      },
    }],
  };
})(window.BT);
