'use strict';
/* TastaturTrainer – Polski: interfejs i kurs dla klawiatury polskiej (programisty, QWERTY).
 * BETA: teksty i kurs nie zostały jeszcze sprawdzone przez osoby, dla których polski jest językiem ojczystym. */
(function (BT) {
  /* 1 dzień, 2–4 dni, 5+ dni */
  const plural = (n, one, few, many) => {
    if (n === 1) return one;
    const d = n % 10, h = n % 100;
    return d >= 2 && d <= 4 && !(h >= 12 && h <= 14) ? few : many;
  };

  BT.I18N.pl = {
    meta: { code: 'pl', name: 'Polski', flag: 'PL', locale: 'pl-PL', keepCase: true, beta: true },

    ui: {
      app: { title: 'TastaturTrainer – przygoda z klawiaturą', mascot: 'Profesor Puchacz' },
      common: { cancel: 'Anuluj', ok: 'OK', back: 'Wstecz', again: '↻ Jeszcze raz', save: 'Zapisz' },
      top: {
        home: 'Start', stars: 'Zdobyte gwiazdki', streak: 'Dni ćwiczeń z rzędu',
        level: '{title} – {into} z {need} XP', sound: 'Dźwięk wł./wył.', switchProfile: 'Zmień profil',
        reset: 'Wyzeruj', resetTitle: 'Usuń wyniki (strefa dla rodziców)',
      },
      toast: {
        goal: '🥇 <b>Cel dnia osiągnięty!</b> Brawo, tak trzymaj!',
        noStorage: '⚠️ Twoja przeglądarka nie pozwala na zapisywanie. Postępy znikną po jej zamknięciu.',
        prevLesson: '🔒 Najpierw ukończ poprzednią lekcję!',
        lessonLocked: '🔒 Ta lekcja jest jeszcze zablokowana.',
        newBadge: '{icon} Nowa odznaka: <b>{title}</b>',
        nameSaved: '✓ Imię zapisane',
        pinSet: '🔒 PIN zapisany', pinRemoved: 'PIN usunięty',
        unlocked: '🔓 Wszystkie lekcje i gry są odblokowane.',
        backupLoaded: '✓ Kopia wczytana',
        invalidBackup: '⚠️ Ten plik nie jest prawidłową kopią zapasową.',
        fileTooBig: '⚠️ Ten plik jest za duży na kopię zapasową.',
        progressReset: 'Postępy wyzerowane',
        allCleared: 'Wszystkie wyniki zostały usunięte.',
      },
      pin: {
        title: 'Cześć, {name}!', enter: 'Wpisz swój PIN:', forgot: 'Nie pamiętasz PIN-u? Poproś o pomoc kogoś dorosłego.', wait: 'Za dużo prób. Poczekaj {n} s.',
        newTitle: 'Ustaw PIN', newText: 'Wybierz 4 cyfry, które łatwo zapamiętasz.', first: 'PIN', repeat: 'Powtórz PIN',
        digits: 'PIN musi mieć dokładnie 4 cyfry.', mismatch: 'Wpisane PIN-y są różne.',
      },
      reset: {
        title: 'Wyzeruj', text: 'Co usunąć? Tego nie da się cofnąć.',
        fileHint: 'Wyniki są zapisane w tym pliku: {path}',
        profile: 'Usuń tylko postępy profilu {name}', all: 'Usuń wszystko (wszystkie profile i wyniki)',
      },
      reward: {
        levelUp: '🎉 <b>Poziom {level}</b> zdobyty: {title}!',
        newAnimals: 'Nowe zwierzęta odblokowane:',
        choose: 'Wybierz teraz',
        newBadges: 'Nowe odznaki!',
        record: '🏅 Nowy rekord!',
      },
      welcome: {
        locked: 'Chroniony PIN-em',
        title: 'Witaj w TastaturTrainerze!',
        lead: 'Naucz się pisać wszystkimi dziesięcioma palcami – krok po kroku, z grami, gwiazdkami i odznakami.',
        who: 'Kto dziś ćwiczy?',
        profileSub: 'Poziom {level} · ⭐ {stars}',
        newProfile: 'Nowy profil',
        newProfileSub: 'Osobny dla każdego dziecka',
        privacy: 'Wszystkie dane zostają na tym komputerze. Nic nie jest wysyłane do internetu.',
        language: 'Język',
        keyboard: 'Klawiatura',
      },
      profile: {
        title: 'Nowy profil', name: 'Jak masz na imię?', namePh: 'Twoje imię', animal: 'Wybierz swoje zwierzę:',
        more: 'Na wyższych poziomach odblokujesz kolejne zwierzęta!', go: 'Zaczynamy!',
      },
      hello: {
        title: 'Cześć, {name}!',
        intro: 'Jestem <b>{mascot}</b> i będę ci towarzyszyć w tej przygodzie z klawiaturą.',
        guide: 'Zanim zaczniemy: zobacz, na czym polega pisanie dziesięcioma palcami. To tylko dwie minuty!',
        skip: 'Zacznij od razu', toGuide: '📖 Jak to działa',
      },
      home: {
        greetings: ['Cześć', 'Hej', 'Witaj', 'Miło cię widzieć'],
        hiNew: 'Cześć, <b>{name}</b>! Fajnie, że jesteś. Zajrzyj najpierw do <b>„Jak to działa”</b>, a potem zaczniemy lekcję 1!',
        hiDone: 'Wow, <b>{name}</b>! Wszystkie lekcje ukończone. Teraz zbierz wszystkie gwiazdki albo wyzwij zwierzęta na wyścig!',
        hi: '{greeting}, <b>{name}</b>!',
        continue: '▶ Lekcja {n}: {title}',
        toMap: '🗺️ Do ścieżki nauki',
        guide: '📖 Jak to działa',
        goal: 'Cel dnia',
        goalOf: '{min} z {goal} minut',
        streak: (p) => `🔥 <b>${p.n}</b> ${plural(p.n, 'dzień', 'dni', 'dni')} z rzędu`,
        xpTo: '{into} / {need} XP do poziomu {next}',
      },
      tile: {
        map: ['Ścieżka nauki', 'Wszystkie lekcje i światy'],
        games: ['Gry', 'Błysk Klawiszy, Deszcz Słów, Wyścig Zwierząt'],
        training: ['Trening', 'Poćwicz swoje trudne klawisze'],
        guide: ['Jak to działa', 'Pozycja podstawowa i porady'],
        trophies: ['Odznaki', '{n} z {total} odznak'],
        stats: ['Statystyki', 'Jak szybko piszesz?'],
        settings: ['Ustawienia', 'Dźwięk, wygląd, język, rodzice'],
      },
      map: { title: '🗺️ Ścieżka nauki', lead: 'Zdobądź w każdej lekcji co najmniej jedną gwiazdkę, aby odblokować następną.' },
      intro: {
        back: '← Ścieżka nauki',
        tag: '{world} · Lekcja {n} z {total}',
        best: 'Najlepszy wynik:',
        try: '⌨️ Spróbuj: naciśnij nowe klawisze na swojej klawiaturze!',
        tryNew: '👍 Super! To było {key} – {finger}',
        tryOther: 'To było {key} – {finger}',
        spaceKey: 'spacja',
        star1: 'od 80 % poprawnych',
        star2: 'od 90 %',
        star3: 'od 96 % i {zpm} znaków/min',
        start: 'Zaczynamy!',
        shiftLeft: 'lewy: <b>{finger}</b> – do liter prawej ręki (H, J, K, L …)',
        shiftRight: 'prawy: <b>{finger}</b> – do liter lewej ręki (A, S, D, F …)',
        allKeys: '🏆 Wszystkie litery, znaki i wielkie litery',
        shiftCombo: '= ⇧ + {base} – <b>{finger}</b>, ⇧ {withShift}',
      },
      finger: {
        with: '{f}',
        shiftHint: 'przytrzymaj ⇧ {ws} i naciśnij {key} {wf}',
        altHint: 'przytrzymaj {altgr} {wa} i naciśnij {key} {wf}',
        altShiftHint: 'przytrzymaj {altgr} {wa} oraz ⇧ {ws} i naciśnij {key} {wf}',
        deadHint: 'najpierw {first} – jeszcze nic się nie pojawia – a potem {then}',
        deadNow: 'teraz litera: {then}',
      },
      key: { space: 'Spacja' },
      hands: { left: 'lewa', right: 'prawa' },
      tv: {
        acc: 'Dokładność', zpm: 'Znaki na minutę', zpmUnit: 'zn./min', combo: 'Poprawne klawisze z rzędu',
        caps: '⚠️ Caps Lock <b>⇪</b> jest włączony! Naciśnij go raz, żeby go wyłączyć.',
        blind: '🙈 <b>Tryb mistrza:</b> klawiatura ekranowa jest ukryta – w lekcjach dostajesz +25 % XP.',
        kbOff: '🙈 Ukryj klawiaturę', kbOn: '👀 Pokaż klawiaturę',
        kbOffTitle: 'Ukryj klawiaturę ekranową (tryb mistrza, +25 % XP w lekcjach)',
        kbOnTitle: 'Pokaż ponownie klawiaturę ekranową',
        comboPop: '🔥 {n} z rzędu!',
        done: '✅ Gotowe!',
      },
      ts: { quit: 'Zakończ', pause: 'Pauza', foot: 'Oczy na ekran, nie na palce!', escPause: '= pauza' },
      pause: { title: 'Pauza', text: 'Weź głęboki oddech i strząśnij dłonie!', resume: '▶ Dalej', restart: '↻ Powtórz rundę', quit: '✕ Zakończ' },
      round: {
        title: 'Lekcja {n}: {title}',
        sub: 'Runda {r} z 3 · {label}',
        done: 'Runda {r} ukończona!',
        next: 'Do rundy {r}',
        newKeys: 'Nowe klawisze', mix: 'Mieszanka liter', words: 'Słowa', syllables: 'Sylaby', capitals: 'Wielkie litery na początku',
        nouns: 'Imiona i miejsca', sentences: 'Zdania', punct: 'Znaki', exclaim: 'Okrzyki i pytania', digitDrill: 'Ćwiczenie cyfr',
        numbers: 'Liczby', numberSentences: 'Zdania z liczbami',
      },
      stat: { correct: 'poprawnie', zpm: 'zn./min', errors: 'błędy', points: 'punkty', hits: 'trafienia', words: 'słowa', level: 'poziom' },
      hist: { lesson: 'Lekcja {l} · Runda {r}', training: 'Trening: {name}', race: 'Wyścig: {name}' },
      result: {
        perfect: 'Idealnie!', passed: 'Lekcja ukończona!', failed: 'Już prawie!',
        fail: 'Na jedną gwiazdkę potrzeba co najmniej 80 % poprawnych naciśnięć. Rada: pisz trochę wolniej i patrz na ekran – dasz radę!',
        needSpeed: 'Bardzo dokładnie! Do trzeciej gwiazdki brakuje jeszcze trochę szybkości: {zpm} znaków na minutę.',
        moreAcc: '{praise} Po więcej gwiazdek: pisz jeszcze dokładniej!',
        blind: '🙈 Premia za pisanie bez patrzenia +25 %', first: '🆕 Ukończona po raz pierwszy',
        again: '↻ Jeszcze raz', next: 'Następna lekcja ▶', map: '🗺️ Ścieżka nauki', retry: '↻ Spróbuj ponownie',
        level: 'Poziom {level} · {title} · {into} / {need} XP',
      },
      guide: {
        title: '📖 Jak to działa', step: 'Krok {n} z {total}', prev: '← Wstecz', next: 'Dalej →',
        toLesson: 'Do lekcji {n} ▶', toMap: 'Do ścieżki nauki ▶',
        done: '🎉 <b>Super!</b> Znasz już pozycję podstawową. Czas na lekcję 1!',
      },
      training: {
        title: '🏋️ Trening', lead: 'Swobodne ćwiczenie – bez gwiazdek, ale XP i tak zdobywasz. Pojawiają się tylko klawisze, które już znasz.',
        weak: 'Trudne klawisze', words: 'Mieszanka słów', home: 'Rząd podstawowy', sentences: 'Zdania',
        weakHas: 'Te klawisze sprawiają ci jeszcze kłopot:',
        weakNone: 'Za mało danych. Zrób najpierw kilka lekcji – wtedy pokażę ci, które klawisze warto poćwiczyć.',
        wordsDesc: 'Losowe słowa ze wszystkich liter, które już znasz.',
        homeDesc: 'Powrót do podstaw: {home}, a do tego G i H.',
        sentencesDesc: 'Całe zdania z wielkimi literami i znakami.',
        errPct: '{n} % błędów', go: 'Ćwicz', locked: '🔒 Jeszcze zablokowane',
        screen: 'Trening: {name}', sub: 'Swobodne ćwiczenie', done: 'Trening ukończony!',
      },
      trophies: {
        title: '🏆 Odznaki', count: 'Zdobyte odznaki: {n} z {total}', animal: 'Twoje zwierzę',
        animalHelp: 'Kliknij odblokowane zwierzę, żeby je wybrać. Nowe zwierzęta zdobywasz na wyższych poziomach.',
        chosen: '✓ Wybrane', free: 'Odblokowane', locked: '🔒 Poziom {n}',
      },
      stats: {
        title: '📊 Statystyki', lead: 'Tak ci idzie, {name}.',
        time: 'Czas ćwiczeń', keys: 'poprawne naciśnięcia', best: 'Rekord: znaki na minutę', acc: 'Dokładność (ostatnie 10 rund)',
        stars: 'Gwiazdki', streak: 'Dni z rzędu (rekord: {n})', min: '{m} min', hm: '{h} godz. {m} min',
        chartTitle: 'Twoja szybkość – ostatnie rundy: {n}',
        chartLead: 'Znaki na minutę. Najedź myszką na słupek, żeby zobaczyć szczegóły.',
        empty: 'Nie ma jeszcze żadnych rund – zacznij, a zobaczysz tu, jak przyspieszasz!',
        older: '← starsze', newer: 'nowsze →', table: 'Pokaż wartości w tabeli',
        colDate: 'Data', colEx: 'Ćwiczenie', colZpm: 'Zn./min', colAcc: 'Poprawnie',
        tip: '{date} · {label}<br><b>{zpm} zn./min</b> · {acc} % poprawnie',
        heatTitle: 'Gdzie zdarzają się błędy?',
        heatLead: 'Im ciemniejszy klawisz, tym częściej zdarzał się na nim błąd. Szare klawisze były jeszcze używane za rzadko.',
        rate: 'Odsetek błędów:', heat: ['poniżej 2 %', '2–5 %', '5–10 %', '10–20 %', 'ponad 20 %'], noData: 'brak danych',
        keyTip: '{key}: {rate} % błędów na {n} naciśnięć',
        weak: 'Twoje trudne klawisze:', practice: '🎯 Ćwicz teraz',
        weakNone: 'Po kilku kolejnych ćwiczeniach pokażę ci tutaj twoje trudne klawisze.',
      },
      settings: {
        title: '⚙️ Ustawienia',
        profile: '👤 Profil', name: 'Imię', animal: 'Zwierzę', animalDesc: 'Na wyższych poziomach zdobywasz kolejne zwierzęta.', change: 'Zmień',
        switch: 'Zmień profil', profiles: '👥 Profile',
        pin: 'PIN', pinDesc: 'Żeby otworzyć ten profil, trzeba wpisać PIN.', pinSet: 'Ustaw PIN', pinChange: 'Zmień', pinRemove: 'Usuń',
        language: '🌍 Język i klawiatura',
        languageDesc: 'Określa teksty, słowa do ćwiczeń i układ klawiatury. Postępy są zapisywane osobno dla każdego języka i klawiatury.',
        keyboard: 'Klawiatura',
        betaNote: 'Beta: teksty w tym języku wygenerowała sztuczna inteligencja i nie sprawdziły ich jeszcze osoby, dla których jest on ojczysty. Poprawki i uwagi są mile widziane!',
        sound: '🔊 Dźwięk', sounds: 'Efekty dźwiękowe', soundsDesc: 'Dźwięki sukcesów, błędów i gier',
        keySound: 'Stuk klawiszy', keySoundDesc: 'Cichy stuk przy każdym poprawnym naciśnięciu',
        display: '🖥️ Wygląd', showKeyboard: 'Pokaż klawiaturę ekranową', showKeyboardDesc: 'Ukryta = tryb mistrza z +25 % XP',
        showHands: 'Pokaż dłonie', showHandsDesc: 'Pokazuje, którego palca użyć',
        showHint: 'Pokaż podpowiedź palca', showHintDesc: 'Krótki tekst mówiący, który palec naciska następny klawisz',
        textSize: 'Rozmiar tekstu', small: 'Mały', normal: 'Normalny', large: 'Duży',
        theme: 'Motyw', light: '☀️ Jasny', dark: '🌙 Ciemny',
        goal: '🎯 Cel dnia', goalMin: 'Minuty dziennie', goalDesc: 'Liczy się rzeczywisty czas pisania w lekcjach, treningu i grach.',
        parents: '👪 Dla rodziców', unlock: 'Odblokuj wszystkie lekcje', unlockDesc: 'Na przykład gdy dziecko ma już trochę wprawy.',
        backup: 'Kopia zapasowa', backupDesc: 'Zapisz wszystkie profile do pliku albo je przywróć.',
        export: '⬇️ Eksport', import: '⬆️ Import', file: 'tastaturtrainer-kopia-{date}.json',
        reset: 'Wyzeruj postępy', resetDesc: 'Usuwa gwiazdki, XP i statystyki tego profilu.', resetBtn: 'Wyzeruj',
        del: 'Usuń profil', delDesc: 'Usuwa profil „{name}” całkowicie.', delBtn: 'Usuń',
        storage: 'Gdzie są zapisane wyniki',
        storageFile: 'Plik: {path} – usunięcie pliku (przy zamkniętej aplikacji) zeruje wszystko.',
        storageBrowser: 'W przeglądarce na tym komputerze – tylko dla tego użytkownika Windows i tej przeglądarki.',
        footnote: 'Wszystkie dane są zapisywane tylko lokalnie w tej przeglądarce – nic nie jest wysyłane do internetu.',
        gateTitle: 'Strefa dla rodziców', gateText: 'Proszę rozwiązać zadanie:',
        importTitle: 'Wczytać kopię?', importText: 'Liczba profili w kopii: {n}. Wszystkie obecne profile na tym komputerze zostaną zastąpione.', importOk: 'Tak, wczytaj',
        resetTitle: 'Wyzerować postępy?', resetText: 'Wszystkie gwiazdki, XP, odznaki i statystyki profilu „{name}” zostaną usunięte.',
        delTitle: 'Usunąć profil?', delText: 'Profil „{name}” i wszystkie jego dane zostaną usunięte.',
      },
      games: {
        title: '🎮 Gry', lead: 'Ćwicz przez zabawę! Gry używają tylko klawiszy, które już znasz.',
        record: '🏅 Rekord: {n} pkt', noRecord: 'Nie ma jeszcze rekordu', raceBeaten: '🏅 Pokonane zwierzęta: {n} z {total}',
        play: '▶ Graj', lock: '🔒 Ukończ lekcję {n}, aby odblokować tę grę', back: '← Gry',
        blitz: ['Błysk Klawiszy', 'Pojawia się klawisz – naciśnij go jak najszybciej! Ile zdążysz w 60 sekund?'],
        rain: ['Deszcz Słów', 'Z nieba spadają słowa. Napisz je, zanim dotkną ziemi!'],
        race: ['Wyścig Zwierząt', 'Ścigaj się z szybkimi zwierzętami. Kto pierwszy dopisze do mety?'],
      },
      blitz: {
        intro: 'Naciskaj jak najszybciej klawisz, który się tu pojawia.<br>Jeśli się zawahasz, podświetli się na klawiaturze.<br><br><b>Wszystko gotowe? Naciśnij <kbd>spację</kbd>!</b>',
        go: 'Start!', streak: '🔥 {n} z rzędu! +{p} za trafienie', keepGoing: 'Tak trzymaj!', wrong: 'Ojej – to nie ten klawisz.',
        over: 'Koniec czasu!',
      },
      rain: {
        text1: 'Z nieba spadają słowa! Napisz je, zanim dotkną ziemi.<br>Zacznij od pierwszej litery – słowo zostanie zaznaczone.',
        text2: 'Masz 3 serca. Co 8 słów poziom rośnie.',
        keys: '<kbd>Spacja</kbd> start · <kbd>Esc</kbd> pauza', resume: '<kbd>Spacja</kbd> graj dalej',
        level: 'Poziom {n}! 🚀', over: 'Koniec gry!',
        sub: (p) => `Napisane słowa: ${p.n}.`,
      },
      race: {
        back: '← Rywale', lead: 'Wybierz rywala! Każde zwierzę pisze w stałym tempie. Pokonaj zwierzę, żeby wyzwać następne.',
        speed: '{n} zn./min', beaten: '🏅 Pokonane – twoja szybkość: {n}', challenge: '⚔️ Wyzwij', locked: '🔒 Najpierw pokonaj poprzednie zwierzę',
        start: 'Naciśnij <kbd>spację</kbd>, żeby zacząć!', go: 'START!',
        win: 'Wygrana!', lose: 'Było blisko!', winSub: 'Pokonany rywal: {name}!',
        loseSub: 'Tym razem wygrywa {name}. Ćwicz dalej i spróbuj jeszcze raz!',
        you: 'twoja szybkość', them: 'szybkość {icon}', next: 'Następny rywal: {icon} ▶',
      },
    },

    fingers: {
      LP: { name: 'lewy mały palec', dat: 'lewym małym palcem' }, LR: { name: 'lewy palec serdeczny', dat: 'lewym palcem serdecznym' },
      LM: { name: 'lewy palec środkowy', dat: 'lewym palcem środkowym' }, LI: { name: 'lewy palec wskazujący', dat: 'lewym palcem wskazującym' },
      LT: { name: 'lewy kciuk', dat: 'lewym kciukiem' }, RT: { name: 'prawy kciuk', dat: 'prawym kciukiem' },
      RI: { name: 'prawy palec wskazujący', dat: 'prawym palcem wskazującym' }, RM: { name: 'prawy palec środkowy', dat: 'prawym palcem środkowym' },
      RR: { name: 'prawy palec serdeczny', dat: 'prawym palcem serdecznym' }, RP: { name: 'prawy mały palec', dat: 'prawym małym palcem' },
      TH: { name: 'kciuk', dat: 'kciukiem' },
    },
    fingerTypes: { pinky: 'Mały palec', ring: 'Palec serdeczny', middle: 'Palec środkowy', index: 'Palec wskazujący', thumb: 'Kciuk' },
    keyNames: { ' ': 'spacja', ',': 'przecinek', '.': 'kropka', '-': 'myślnik', '!': 'wykrzyknik', '?': 'znak zapytania', ':': 'dwukropek', ';': 'średnik' },

    racers: { snail: 'Ślimak Staś', turtle: 'Żółw Tadzio', duck: 'Kaczka Kasia', rabbit: 'Zając Zuzia', horse: 'Koń Kuba', cheetah: 'Gepard Błysk' },

    levelTitles: ['Pisklak Klawiszy', 'Talent Klawiatury', 'Szybkie Palce', 'As Klawiszy', 'Znawca Liter', 'Ninja Klawiatury',
      'Rakieta Słów', 'Błyskawiczne Palce', 'Geniusz Pisania', 'Gwiazda Klawiszy', 'Legenda Klawiatury', 'Supergwiazda', 'Cudowne Palce',
      'Mistrz Klawiszy', 'Legenda Pisania'],

    tips: [
      'Podczas pisania patrz na ekran, a nie na klawisze.',
      'Palce wskazujące znajdują wypustki na F i J bez patrzenia.',
      'Lepiej wolno i dobrze niż szybko i z błędami.',
      'Spację naciska się kciukiem.',
      'Dziesięć minut ćwiczeń codziennie daje więcej niż godzina raz w tygodniu.',
      'Po każdym naciśnięciu palce wracają do rzędu podstawowego.',
      'Siedź prosto i rozluźnij ramiona.',
      'Od czasu do czasu zrób przerwę i strząśnij dłonie.',
      'Przy wielkich literach klawisz Shift naciska druga ręka.',
      'Ukryj klawiaturę, gdy poczujesz się pewnie – dostaniesz dodatkowe XP!',
    ],

    praise: [
      { min: 0.99, texts: ['Wow, prawie idealnie! 🤩', 'Znakomicie!', 'Niesamowita dokładność!'] },
      { min: 0.95, texts: ['Świetna robota!', 'Super!', 'Doskonale, tak trzymaj!'] },
      { min: 0.9, texts: ['Dobra robota!', 'Dobrze! Idzie ci coraz lepiej.'] },
      { min: 0.8, texts: ['Udało się! Pisząc trochę wolniej, unikniesz błędów.', 'Dobrze! Zwróć trochę więcej uwagi na dokładność.'] },
      { min: 0, texts: ['Nie poddawaj się! Pisz trochę wolniej – dokładność jest ważniejsza niż szybkość.'] },
    ],

    achievements: {
      first: ['Pierwszy krok', 'Ukończ swoją pierwszą lekcję.'],
      guide: ['Dobry początek', 'Przeczytaj „Jak to działa” do końca i wypróbuj pozycję podstawową.'],
      world0: ['Wyspa zbadana', 'Ukończ wszystkie lekcje pierwszego świata.'],
      world1: ['Przez las', 'Ukończ wszystkie lekcje drugiego świata.'],
      world2: ['Kryształy znalezione', 'Ukończ wszystkie lekcje trzeciego świata.'],
      world3: ['Smok oswojony', 'Ukończ wszystkie lekcje czwartego świata.'],
      perfect: ['Bezbłędnie!', 'Ukończ rundę bez ani jednego błędu.'],
      perfect10: ['W dziesiątkę', 'Ukończ 10 rund bez błędów.'],
      stars10: ['10 gwiazdek', 'Zbierz 10 gwiazdek.'],
      stars30: ['Deszcz gwiazd', 'Zbierz 30 gwiazdek.'],
      starsAll: ['Supergwiazda', 'Zbierz wszystkie gwiazdki jednego kursu.'],
      keys1k: ['Tysiąc klawiszy', 'Napisz poprawnie 1000 znaków.'],
      keys10k: ['Rakieta klawiszy', 'Napisz poprawnie 10 000 znaków.'],
      keys50k: ['Wszechświat pisania', 'Napisz poprawnie 50 000 znaków.'],
      speed60: ['Szybkie palce', 'Osiągnij w rundzie 60 znaków na minutę.'],
      speed100: ['Jak błyskawica', 'Osiągnij w rundzie 100 znaków na minutę.'],
      speed150: ['Turbopalce', 'Osiągnij w rundzie 150 znaków na minutę.'],
      goal: ['Cel dnia', 'Osiągnij swój cel dnia.'],
      streak3: ['Wytrwałość', 'Ćwicz przez 3 dni z rzędu.'],
      streak7: ['Cały tydzień', 'Ćwicz przez 7 dni z rzędu.'],
      blind: ['Bez podglądania', 'Ukończ lekcję z ukrytą klawiaturą.'],
      blitz: ['Mistrz błysku', 'Traf 50 klawiszy w grze Błysk Klawiszy.'],
      rain: ['Władca deszczu', 'Zdobądź 500 punktów w grze Deszcz Słów.'],
      race1: ['Pierwsze zwycięstwo', 'Wygraj wyścig zwierząt.'],
      raceAll: ['Gepard pokonany', 'Wygraj wyścig z gepardem.'],
      level5: ['W górę', 'Zdobądź poziom 5.'],
      level10: ['Korona', 'Zdobądź poziom 10.'],
    },

    guide: [
      { title: 'Co to jest pisanie bezwzrokowe?', body: `
        <p><b>Pisanie bezwzrokowe</b> to pisanie wszystkimi dziesięcioma palcami – <b>bez patrzenia na klawiaturę</b>.</p>
        <p>Każdy palec opiekuje się kilkoma klawiszami. Na początku to dziwne uczucie. Ale po krótkim treningu będziesz pisać dużo szybciej niż dwoma palcami – a oczy przez cały czas zostają na ekranie.</p>
        <div class="compare">
          <div class="cmp bad"><span class="cmp-ic">🐢</span><b>Szukanie klawiszy</b><span>Wzrok ciągle skacze między klawiaturą a ekranem.</span></div>
          <div class="cmp good"><span class="cmp-ic">🚀</span><b>Pisanie bezwzrokowe</b><span>Palce same znajdują klawisze. Oczy zostają na tekście.</span></div>
        </div>` },
      { title: 'Usiądź wygodnie i prosto', body: `
        <ul class="checklist">
          <li><span>🧍</span><div>Siedź prosto, z plecami opartymi o krzesło.</div></li>
          <li><span>🦶</span><div>Obie stopy trzymaj płasko na podłodze.</div></li>
          <li><span>💪</span><div>Rozluźnij ramiona, a łokcie zegnij mniej więcej pod kątem prostym.</div></li>
          <li><span>🖐️</span><div>Nadgarstki unoszą się tuż nad brzegiem biurka. Palce są lekko zgięte – jak łapki małego kotka.</div></li>
          <li><span>🖥️</span><div>Ekran jest mniej więcej na długość ręki od ciebie.</div></li>
        </ul>` },
      { title: 'Pozycja podstawowa', body: `
        <p>Twoje palce mają swój dom: <b>rząd podstawowy</b> na środku klawiatury.</p>
        <p>Po lewej palce leżą na <b>{homeLeft}</b>, po prawej na <b>{homeRight}</b>. Kciuki odpoczywają na <b>spacji</b>.</p>
        <p>Po każdym naciśnięciu palec od razu wraca do domu.</p>` },
      { title: 'Wypustki na F i J', body: `
        <p>Klawisze <b>F</b> i <b>J</b> mają małe <b>wypustki</b>. Wyczuj je palcami wskazującymi!</p>
        <p>Dzięki nim zawsze znajdziesz pozycję podstawową – bez patrzenia. Gdy się „zgubisz”, po prostu poszukaj wypustek.</p>` },
      { title: 'Każdy palec ma swój kolor', body: `
        <p>Klawiatura ekranowa pokazuje, który palec naciska które klawisze. <b>Ten sam kolor = ten sam palec</b> – po lewej i po prawej.</p>
        <div class="legend">{legend}</div>
        <p>Palce wskazujące mają najwięcej pracy: każdy z nich opiekuje się dwiema kolumnami!</p>` },
      { title: 'Porady mistrzów', body: `
        <ul class="checklist">
          <li><span>🎯</span><div><b>Najpierw dokładność:</b> Pisz powoli i poprawnie. Szybkość przyjdzie sama.</div></li>
          <li><span>🙈</span><div><b>Bez podglądania:</b> Nawet gdy jest trudno – patrz na ekran. Gdy poczujesz się pewnie, ukryj klawiaturę.</div></li>
          <li><span>🏠</span><div><b>Powrót do domu:</b> Po każdym naciśnięciu palec wraca do pozycji podstawowej.</div></li>
          <li><span>👍</span><div><b>Spacja:</b> Naciska się ją kciukiem.</div></li>
          <li><span>⇧</span><div><b>Wielkie litery:</b> Klawisz Shift zawsze naciska druga ręka.</div></li>
          <li><span>📅</span><div><b>Codziennie po trochu:</b> 10 minut dziennie daje więcej niż godzina w weekend.</div></li>
          <li><span>🤲</span><div><b>Przerwy:</b> Gdy dłonie się zmęczą, strząśnij je.</div></li>
        </ul>` },
      { title: 'Jak działa TastaturTrainer', body: `
        <ul class="checklist">
          <li><span>🗺️</span><div><b>Ścieżka nauki:</b> liczba lekcji: {lessons}, liczba światów: {worlds}. Każda lekcja uczy nowych klawiszy.</div></li>
          <li><span>🔁</span><div><b>3 rundy w lekcji:</b> Najpierw nowe klawisze, potem mieszanka liter, a na końcu prawdziwe słowa.</div></li>
          <li><span>⭐</span><div><b>Gwiazdki:</b> 80 % poprawnych daje jedną gwiazdkę, 90 % dwie, a 96 % i odpowiednia szybkość – trzy. Jedna gwiazdka odblokowuje następną lekcję.</div></li>
          <li><span>✨</span><div><b>XP i poziomy:</b> Każdy poprawny znak daje punkty. Nowe poziomy odblokowują nowe zwierzęta.</div></li>
          <li><span>🎮</span><div><b>Gry:</b> Błysk Klawiszy, Deszcz Słów i Wyścig Zwierząt – używają tylko klawiszy, które już znasz.</div></li>
          <li><span>🔴</span><div><b>Pomyłka?</b> Litera robi się czerwona. Po prostu naciśnij właściwy klawisz – niczego nie trzeba kasować.</div></li>
        </ul>` },
      { title: 'Spróbuj!', body: `
        <p>Ułóż palce w pozycji podstawowej i wpisz litery jedna po drugiej. Spację naciśnij kciukiem.</p>` },
    ],

    /* Kurse: einer je Tastatur, der erste ist der Standard. `id` ist der Schlüssel im Speicherstand (nie ändern). */
    courses: [{
      id: 'pl', layout: 'pl', keyboard: 'Klawiatura polska (programisty)', regions: ['PL'],
      worlds: [
        { id: 0, name: 'Wyspa Rzędu Podstawowego', icon: '🏝️', color: '#18b6a0', desc: 'Tu mieszkają twoje palce: rząd podstawowy.' },
        { id: 1, name: 'Zaczarowany Las', icon: '🌳', color: '#3fa34d', desc: 'Palce wspinają się w górę.' },
        { id: 2, name: 'Kryształowa Jaskinia', icon: '💎', color: '#5b7cfa', desc: 'W dół, do dolnego rzędu!' },
        { id: 3, name: 'Smoczy Zamek', icon: '🏰', color: '#f0643c', desc: 'Polskie litery, wielkie litery, znaki, liczby i całe zdania.' },
      ],
      lessons: [
        { id: 'fj', world: 0, title: 'F i J', keys: ['f', 'j'],
          intro: 'Na klawiszach <b>F</b> i <b>J</b> są małe wypustki. Wyczujesz je palcami wskazującymi – dzięki temu zawsze trafisz z powrotem bez patrzenia! Lewy palec wskazujący leży na F, a prawy na J. Kciuki odpoczywają na spacji.',
          tip: 'Sprawdź palcami: czujesz małe wypustki na F i J?' },
        { id: 'dk', world: 0, title: 'D i K', keys: ['d', 'k'],
          intro: 'Palce środkowe leżą tuż obok wskazujących: lewy na <b>D</b>, prawy na <b>K</b>.',
          tip: 'Gdy piszą palce środkowe, palce wskazujące zostają na F i J.' },
        { id: 'sl', world: 0, title: 'S i L', keys: ['s', 'l'],
          intro: 'Teraz dołączają palce serdeczne: lewy na <b>S</b>, prawy na <b>L</b>.',
          tip: 'Palce serdeczne są na początku trochę niezdarne. To normalne – dzięki ćwiczeniom nabiorą siły!' },
        { id: 'a-semi', world: 0, title: 'A i ;', keys: ['a', ';'],
          intro: 'Małe palce leżą na samych brzegach: lewy na <b>A</b>, prawy na <b>średniku</b> (;). Teraz wszystkie osiem palców jest w pozycji podstawowej: <b>A S D F</b> – <b>J K L ;</b>.',
          tip: 'To jest pozycja podstawowa. Tutaj palce zawsze wracają.' },
        { id: 'gh', world: 0, title: 'G i H', keys: ['g', 'h'],
          intro: 'Palce wskazujące mogą przesunąć się do środka: lewy naciska <b>G</b>, a prawy <b>H</b>. Potem od razu wracają na F i J!',
          tip: 'Po G i H zawsze z powrotem na wypustki na F i J.' },
        { id: 'ei', world: 1, title: 'E i I', keys: ['e', 'i'],
          intro: 'Palce środkowe wspinają się w górę: lewy do <b>E</b>, prawy do <b>I</b>. Z literami E i I napiszesz już wiele prawdziwych słów!',
          tip: 'Rusza się tylko palec środkowy – pozostałe palce zostają na miejscu.' },
        { id: 'ru', world: 1, title: 'R i U', keys: ['r', 'u'],
          intro: 'Palce wskazujące sięgają w górę: lewy do <b>R</b>, prawy do <b>U</b>.',
          tip: 'R leży ukośnie nad F, a U ukośnie nad J.' },
        { id: 'ty', world: 1, title: 'T i Y', keys: ['t', 'y'],
          intro: 'Palce wskazujące sięgają w górę do środka: lewy do <b>T</b>, prawy do <b>Y</b>.',
          tip: 'T i Y leżą obok siebie. T po lewej, Y po prawej.' },
        { id: 'nm', world: 1, title: 'N i M', keys: ['n', 'm'],
          intro: 'Prawy palec wskazujący schodzi w dół: <b>N</b> leży ukośnie w lewo pod J, a <b>M</b> dokładnie pod nim.',
          tip: 'N to jedna z najczęstszych liter. Dobrze, że już ją znasz!' },
        { id: 'wo', world: 1, title: 'W i O', keys: ['w', 'o'],
          intro: 'Palce serdeczne wspinają się w górę: lewy do <b>W</b>, prawy do <b>O</b>.',
          tip: 'Gdy pisze palec serdeczny, mały palec zostaje na swoim klawiszu.' },
        { id: 'c-comma', world: 2, title: 'C i przecinek', keys: ['c', ','],
          intro: 'Palce środkowe schodzą w dół: lewy do <b>C</b>, prawy do <b>przecinka</b> (,).',
          tip: 'Z literą C napiszesz teraz też „cz” i „ch” – jak w słowach „czas” i „chleb”.' },
        { id: 'vb', world: 2, title: 'V i B', keys: ['v', 'b'],
          intro: 'Lewy palec wskazujący schodzi w dół: <b>V</b> leży ukośnie pod F, a <b>B</b> tuż obok po prawej.',
          tip: 'Litery V prawie nie ma w polskich słowach, ale przyda się w nazwach i adresach.' },
        { id: 'qp', world: 2, title: 'Q i P', keys: ['q', 'p'],
          intro: 'Małe palce wspinają się w górę: lewy do <b>Q</b>, prawy do <b>P</b>.',
          tip: 'Q pojawia się w polskim rzadko – na przykład w słowie „quiz”.' },
        { id: 'x-dot', world: 2, title: 'X i kropka', keys: ['x', '.'],
          intro: 'Palce serdeczne schodzą w dół: lewy do <b>X</b>, prawy do <b>kropki</b> (.).',
          tip: 'Na końcu zdania stawiamy kropkę.' },
        { id: 'z', world: 2, title: 'Litera Z', keys: ['z'],
          intro: 'Lewy mały palec schodzi w dół do <b>Z</b>. Z literą Z napiszesz „sz”, „cz” i „rz” – jak w słowach „szkoła” i „rzeka”.',
          tip: 'Gdy pisze mały palec, pozostałe palce zostają w rzędzie podstawowym.' },
        { id: 'pl-a', world: 3, title: 'Ą, Ę i Ó', keys: ['ą', 'ę', 'ó'],
          intro: 'Polskie litery piszesz z klawiszem <b>Alt Gr</b> – to prawy Alt, tuż obok spacji. Przytrzymaj go prawym kciukiem i naciśnij literę: Alt Gr + A daje <b>ą</b>, Alt Gr + E daje <b>ę</b>, a Alt Gr + O daje <b>ó</b>.',
          tip: 'Najpierw przytrzymaj Alt Gr, dopiero potem naciśnij literę.' },
        { id: 'pl-l', world: 3, title: 'Ł, Ń i Ś', keys: ['ł', 'ń', 'ś'],
          intro: 'Kolejne polskie litery, znów z klawiszem <b>Alt Gr</b>: Alt Gr + L daje <b>ł</b>, Alt Gr + N daje <b>ń</b>, a Alt Gr + S daje <b>ś</b>.',
          tip: 'Ł to jedna z najczęstszych polskich liter. Poćwicz ją spokojnie.' },
        { id: 'pl-z', world: 3, title: 'Ć, Ż i Ź', keys: ['ć', 'ż', 'ź'],
          intro: 'Ostatnie polskie litery: Alt Gr + C daje <b>ć</b>, Alt Gr + Z daje <b>ż</b>, a Alt Gr + X daje <b>ź</b>.',
          tip: 'Uwaga: ż jest pod Z, a ź pod X.' },
        { id: 'shift', world: 3, title: 'Wielkie litery', type: 'shift', keys: [],
          intro: 'Przy wielkich literach przytrzymujesz klawisz <b>Shift ⇧</b> – zawsze małym palcem <b>drugiej</b> ręki! Przy wielkim F (lewa ręka) prawy mały palec trzyma prawy klawisz ⇧. Przy wielkim J (prawa ręka) lewy mały palec trzyma lewy klawisz ⇧.',
          tip: 'Wielką literą zaczynamy zdanie oraz piszemy imiona i nazwy miast.' },
        { id: 'punct', world: 3, title: 'Znaki', type: 'punct', keys: ['!', '?', ':'],
          intro: 'Wykrzyknik, znak zapytania i dwukropek potrzebują klawisza Shift: <b>!</b> to ⇧ + 1, <b>?</b> to ⇧ + / (obok prawego Shifta), a <b>:</b> to ⇧ + ;.',
          tip: 'Pytania kończą się znakiem zapytania. Hurra! kończy się wykrzyknikiem.' },
        { id: 'numbers', world: 3, title: 'Liczby', type: 'numbers', keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
          intro: 'Cyfry są na samej górze. Każdy palec sięga daleko w górę. Lewa ręka: <b>1</b> mały palec, <b>2</b> serdeczny, <b>3</b> środkowy, <b>4</b> i <b>5</b> wskazujący. Prawa ręka: <b>6</b> i <b>7</b> wskazujący, <b>8</b> środkowy, <b>9</b> serdeczny, <b>0</b> mały palec.',
          tip: 'W górę sięga tylko ten jeden palec. Pozostałe zostają w pozycji podstawowej.' },
        { id: 'sentences', world: 3, title: 'Mistrz zdań', type: 'sentences', keys: [],
          intro: 'Znasz już wszystkie ważne klawisze! W ostatniej lekcji piszesz całe zdania – jak prawdziwy mistrz klawiatury.',
          tip: 'Lepiej równo i poprawnie niż nerwowo i szybko.' },
      ],

      /* Małymi literami, oprócz imion i nazw miejsc */
      words: `
a ale albo bo by być co czy do dla i ja jak jest już kto lub ma mam my na nad nie no o od on ona one oni po pod to tu tam
tak ten ta te też ty w we wy z za ze że się są był była było będzie bardzo dużo mało więcej mniej teraz potem zawsze nigdy
często dziś jutro wczoraj tutaj wszystko nic coś ktoś każdy inny sam razem jeszcze tylko może trzeba kiedy gdzie dlaczego
las sad lak hak gad sala skala flaga lala hala gala saga kask laska falka gaj lada salsa
biec bawić budować chcieć chodzić czekać czytać dać gotować grać iść jechać jeść kochać kupić latać lubić malować mieć
mieszkać mówić myśleć nosić oglądać otwierać pamiętać patrzeć piec pić pisać płynąć pływać pomagać prosić pytać robić
rosnąć rysować siedzieć skakać słuchać spać stać szukać śmiać śpiewać tańczyć uczyć umieć widzieć wiedzieć wołać wracać
znać idzie biegnie skacze śpi je pije gra czyta pisze lubi widzi mieszka mówi robi śpiewa rośnie leci płynie stoi siedzi
kot pies ryba ptak żaba kaczka koń krowa świnia owca koza kura kurczak pszczoła mrówka sowa lis wilk niedźwiedź lew tygrys
zebra żyrafa małpa panda koala królik mysz wąż ślimak żółw wieloryb rekin delfin foka pingwin papuga pająk motyl smok
jednorożec robot pirat rycerz królowa król książę księżniczka czarodziej czarownica wróżka olbrzym potwór
dom pokój drzwi okno ściana dach podłoga schody ogród drzewo kwiat trawa liść kamień piasek plaża morze jezioro rzeka góra
las pole wieś droga ulica miasto park szkoła klasa stół krzesło łóżko lampa książka ołówek papier obraz zdjęcie mapa zegar
telefon komputer klawiatura klawisz ekran gra zabawka piłka lalka latawiec rower auto autobus pociąg samolot statek rakieta
quiz mix fax box van taxi vlog
słońce księżyc gwiazda niebo chmura deszcz śnieg wiatr burza tęcza dzień noc tydzień miesiąc rok czas rano wieczór lato zima
wiosna jesień
jabłko banan wiśnia cytryna pomarańcza gruszka melon truskawka chleb masło ser mleko sok woda herbata ciasto pizza zupa
jajko miód cukier sól ryż marchew ziemniak pomidor czekolada lody
czapka kurtka koszula sukienka but rękawiczka szalik torba pudełko kubek szklanka talerz widelec łyżka garnek
ręka noga stopa głowa twarz nos ucho oko buzia ząb włosy palec serce
przyjaciel rodzina brat siostra dziecko chłopiec dziewczynka mama tata babcia dziadek ludzie
pomysł słowo litera imię liczba linia kolor muzyka piosenka prezent zabawa radość bajka
duży mały wysoki niski długi krótki stary nowy młody dobry zły wesoły smutny śmieszny miły fajny gorący ciepły zimny mokry
suchy szybki wolny głośny cichy miękki twardy czysty brudny pełny pusty jasny ciemny czerwony niebieski zielony żółty
różowy brązowy czarny biały szary złoty słodki kwaśny świeży odważny mądry łatwy trudny ogromny najlepszy pierwszy ostatni
poniedziałek wtorek środa czwartek piątek sobota niedziela styczeń luty marzec kwiecień maj czerwiec lipiec sierpień
wrzesień październik listopad grudzień Warszawa Kraków Gdańsk Poznań Wrocław Łódź Polska Europa Afryka Ameryka Ala Ola
Jan Ewa Adam Zosia Kuba Maja Tomek Kasia Piotr Hania Michał Łukasz Żaneta Świat`.trim().split(/\s+/),

      sentences: [
        'Pies bawi się w ogrodzie.', 'Kot śpi na kanapie.', 'Dziś świeci słońce.', 'Idziemy do zoo.',
        'Latem pływamy w jeziorze.', 'Słoń ma długą trąbę.', 'Lubię czytać ciekawe książki.',
        'W niedzielę odwiedzamy babcię i dziadka.', 'Smok leci nad zamkiem.', 'Jesienią spadają kolorowe liście.',
        'Pingwin człapie po lodzie.', 'Moja siostra maluje obraz.', 'Wiewiórka zbiera orzechy.',
        'Astronauta leci na Księżyc.', 'Zimą lepimy bałwana.', 'Straż pożarna jedzie na sygnale.',
        'Mój rower jest czerwony i szybki.', 'Jeż chowa się w liściach.', 'Pieczemy pyszne ciasto.',
        'Sowa woła w nocy.', 'Dziesięć palców pisze na klawiaturze.', 'Papuga umie mówić.',
        'Kucyk je marchewkę.', 'Tęcza ma wiele kolorów.', 'Pszczoła robi miód.', 'Lubię gorącą czekoladę.',
        'Wieloryb to największe zwierzę w morzu.', 'Dzieci grają w piłkę w parku.', 'Czarodziej ma długą brodę.',
        'Jutro jedziemy pociągiem nad morze.', 'Rycerze spotykają się na zamku.', 'Nasza pani czyta nam bajkę.',
        'Żaba skacze do stawu.', 'W lesie mieszkają lis i zając.', 'Księżniczka jedzie na białym koniu.',
        'Po szkole odrabiam lekcje.', 'Dziecko śmieje się i klaszcze.', 'Piekarz piecze świeży chleb.',
        'Do szkoły jedziemy autobusem.', 'Koala wspina się na drzewo.', 'Motyl lata z kwiatka na kwiatek.',
        'Moja babcia robi ciepły szalik.', 'Piraci szukają skarbu.', 'Robot umie tańczyć.',
        'W cyrku są klauni i akrobaci.', 'Ślimak nosi swój domek na plecach.', 'Jesienią puszczamy latawce.',
        'Łukasz mieszka w Łodzi.', 'Żaneta lubi żółte kwiaty.', 'Świat jest pełen przygód.',
        'Jak ma na imię twój najlepszy przyjaciel?', 'Umiesz już pisać bez patrzenia?', 'Co robisz w wakacje?', 'Gdzie jest mój drugi but?',
        'Kto zjadł ciasto?', 'Wolisz lody czy ciasto?', 'Hurra, mamy wakacje!',
        'Trening czyni mistrza!', 'Nie patrz na klawisze!', 'Uwaga, leci piłka!', 'Świetna robota!',
        'Uwaga: pies biega luzem.', 'Cześć, co u ciebie?', 'Hurra, pada śnieg!', 'Pamiętaj: imiona piszemy wielką literą.',
      ],

      numberSentences: [
        'Mam 9 lat.', 'Mamy 2 koty i 1 psa.', 'Książka ma 120 stron.', 'Rok ma 12 miesięcy.',
        'Tydzień ma 7 dni.', 'Doba ma 24 godziny.', 'Godzina ma 60 minut.', 'W drużynie piłkarskiej gra 11 zawodników.',
        'Umiem liczyć do 100.', 'Spotykamy się o 3.', 'Pająk ma 8 nóg.', 'W mojej klasie jest 25 dzieci.',
        'Chrząszcz ma 6 nóg.', 'Babcia niedługo skończy 70 lat.', 'Mam 10 palców u rąk i 10 u nóg.', 'Autobus odjeżdża o 8 rano.',
        'Na drzewie siedzi 5 ptaków.', 'Kostka ma 6 ścian.', 'Mecz kończy się wynikiem 3 do 2.', 'W roku 2030 skończę szkołę.',
      ],

      interjections: {
        excl: ['Cześć', 'Hurra', 'Super', 'Brawo', 'Wow', 'Stop', 'Pomocy', 'Patrz', 'Dzięki', 'Proszę', 'Start', 'Uwaga', 'Tak', 'Nie', 'Hej'],
        quest: ['Kto', 'Jak', 'Co', 'Gdzie', 'Dlaczego', 'Kiedy', 'Naprawdę', 'Gotowe', 'Tak', 'Nie', 'Okej'],
        colon: ['Uwaga', 'Rada', 'Wskazówka', 'Pamiętaj', 'Pytanie', 'Odpowiedź', 'Imię', 'Miejsce'],
      },
    }],
  };
})(window.BT);
