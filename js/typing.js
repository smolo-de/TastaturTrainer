'use strict';
/* TastaturTrainer – Tipp-Engine und Tipp-Ansicht */
(function (BT) {
  const esc = BT.esc;
  const t = (k, p) => BT.t(k, p);

  /* Tastatur-Ereignis -> getipptes Zeichen (oder null)
   *
   * AltGr: Windows meldet AltGr als Strg+Alt, macOS nutzt die Wahltaste (Alt) – beides sind Zeichen, keine Kürzel.
   * Tottasten (´ ` ^ ¨ ~): Der Browser meldet zuerst „Dead“ und je nach System danach das fertige Zeichen (é)
   * oder nur den Buchstaben (e). Deshalb merkt sich die App die Tottaste selbst (BT.deadPending) und setzt das
   * Zeichen notfalls selbst zusammen. Das klappt auch, wenn das System die Taste gar nicht als Tottaste behandelt. */
  const platform = () => typeof navigator === 'undefined' ? '' : navigator.platform || '';
  const usesOption = () => /Mac|iPhone|iPad/.test(platform());
  const usesMacAcute = () => /^Mac/.test(platform()) && BT.LAYOUT_ID === 'chfr';
  // Schweizer Französisch auf macOS: Wahltaste + ^ ist der Akut.
  const MAC_ACUTE_CODE = 'Equal';
  BT.deadPending = null; // gedrückte Tottaste, die auf ihren Buchstaben wartet ('?' = unbekannte Tottaste)
  BT.clearDead = () => { BT.deadPending = null; };

  function deadFromEvent(e) {
    const shift = !!e.shiftKey;
    const alt = !!(e.getModifierState && e.getModifierState('AltGraph')) || (e.ctrlKey && e.altKey) || (usesOption() && e.altKey);
    if (usesMacAcute() && e.altKey && !e.ctrlKey && !shift && e.code === MAC_ACUTE_CODE) return '´';
    /* Dieselbe Tottaste kann auf mehreren physischen Tasten liegen (´ auf chfr). */
    const key = e.code && BT.KEYBOARD.flat().find((k) => k.phys === e.code);
    const ch = key && key[alt ? (shift ? 'altShift' : 'alt') : (shift ? 'shift' : 'base')];
    return BT.DEAD_KEYS[ch] ? ch : '?';
  }

  BT.keyChar = (e) => {
    if (e.metaKey) return null;
    if (e.ctrlKey || e.altKey) {
      const altGr = (e.getModifierState && e.getModifierState('AltGraph')) || (e.ctrlKey && e.altKey) || (usesOption() && e.altKey && !e.ctrlKey);
      if (!altGr) return null; // Strg-/Alt-Kürzel
    }
    if (!e.key) return null;
    if (e.key === 'Dead') { BT.deadPending = deadFromEvent(e); return null; }
    if (e.key.length !== 1) return null; // Umschalt, Pfeile, F-Tasten …: eine wartende Tottaste bleibt bestehen
    const d = BT.deadPending;
    if (d === null) {
      /* Das System kennt hier keine Tottaste, das Layout der App schon: trotzdem als Tottaste behandeln */
      if (BT.DEAD_KEYS[e.key]) { BT.deadPending = e.key; return null; }
      return e.key;
    }
    BT.deadPending = null;
    const table = BT.COMPOSE[d] || {};
    if (e.key === ' ') return d === '?' ? ' ' : d;
    return table[e.key] || e.key; // schon vom Browser zusammengesetzt (é) oder kein passender Buchstabe
  };

  /* ---------- Zustand einer Runde ---------- */
  BT.Typer = class {
    constructor(text) {
      this.text = text;
      this.pos = 0;
      this.wrong = 0;
      this.errPos = new Set();
      this.active = 0;
      this.last = 0;
      this.keyLog = {};
      this.combo = 0;
      this.maxCombo = 0;
      this.done = false;
    }
    get expected() { return this.text[this.pos]; }
    input(ch) {
      if (this.done) return null;
      const now = performance.now();
      if (this.last) this.active += Math.min(now - this.last, 3000); // lange Pausen zählen nicht
      this.last = now;
      const exp = this.expected;
      const log = this.keyLog[exp] || (this.keyLog[exp] = { h: 0, e: 0 });
      if (ch === exp) {
        log.h++;
        this.pos++;
        this.combo++;
        if (this.combo > this.maxCombo) this.maxCombo = this.combo;
        if (this.pos >= this.text.length) { this.done = true; return 'done'; }
        return 'ok';
      }
      log.e++;
      this.wrong++;
      this.errPos.add(this.pos);
      this.combo = 0;
      return 'bad';
    }
    get accuracy() { const n = this.pos + this.wrong; return n ? this.pos / n : 1; }
    get zpm() {
      if (this.active < 1000 || this.pos < 2) return 0;
      return (this.pos - 1) / (this.active / 60000);
    }
    result() {
      return { correct: this.pos, wrong: this.wrong, acc: this.accuracy, zpm: this.zpm, activeMs: this.active,
        keyLog: this.keyLog, maxCombo: this.maxCombo, length: this.text.length };
    }
  };

  /* Ein Tastendruck als Satzteil, z. B. „mit dem linken Zeigefinger“ / „⇧ mit … halten, E mit …“ */
  const stepLabel = (st) => (st.key.id === 'Space' ? t('key.space') : BT.keyLabel(st.key.base));
  function stepText(st) {
    const f = st.key.finger === 'TH' ? BT.FINGERS.TH : BT.FINGERS[st.key.finger];
    const wf = t('finger.with', { f: f.dat });
    if (!st.shift && !st.alt) return wf;
    const key = esc(BT.keyLabel(st.key.base));
    const ws = t('finger.with', { f: BT.FINGERS[BT.shiftFor(st.key).finger].dat });
    const wa = t('finger.with', { f: BT.FINGERS.RT.dat });
    if (st.shift && st.alt) return t('finger.altShiftHint', { altgr: esc(BT.altGrLabel()), wa, ws, key, wf });
    if (st.alt) return t('finger.altHint', { altgr: esc(BT.altGrLabel()), wa, key, wf });
    return t('finger.shiftHint', { ws, key, wf });
  }
  BT.altGrLabel = () => {
    if (usesMacAcute()) return 'Option';
    const row = BT.KEYBOARD[BT.KEYBOARD.length - 1];
    const k = row.find((x) => x.id === 'AltRight');
    return k ? k.label : 'Alt Gr';
  };

  function typingSteps(ch) {
    const steps = BT.stepsFor(ch);
    if (!usesMacAcute() || steps[0]?.ch !== '´' || steps.length !== 2) return steps;
    const key = BT.KEYBOARD.flat().find((k) => k.phys === MAC_ACUTE_CODE);
    return [{ key, ch: '´', alt: true, shift: false }, steps[1]];
  }

  /* Welcher Finger? Bei Tottasten beide Schritte: „zuerst …, dann …“ */
  BT.fingerText = (ch) => {
    const steps = typingSteps(ch);
    if (!steps.length) return '';
    if (steps.length === 1) return stepText(steps[0]);
    /* einfache Taste: „A mit dem …“; mit Umschalt/AltGr nennt der Text die Taste schon selbst */
    const full = (st) => (st.shift || st.alt ? stepText(st) : `${esc(stepLabel(st))} ${stepText(st)}`);
    return t('finger.deadHint', { first: full(steps[0]), then: full(steps[1]) });
  };

  function stepCaps(st) {
    const f = BT.FINGERS[st.key.finger];
    const cap = st.key.id === 'Space'
      ? `<span class="kcap wide fc-thumb">${esc(t('key.space'))}</span>`
      : `<span class="kcap fc-${f.type}">${esc(BT.keyLabel(st.key.base))}</span>`;
    return (st.alt ? `<span class="kcap wide fc-thumb">${esc(BT.altGrLabel())}</span> + ` : '')
      + (st.shift ? '<span class="kcap fc-pinky">⇧</span> + ' : '') + cap;
  }

  /* Hinweis, welcher Finger die nächste Taste drückt. `waiting`: Die Tottaste ist schon gedrückt. */
  BT.hintHtml = (ch, waiting) => {
    const steps = typingSteps(ch);
    if (!steps.length) return '';
    if (steps.length === 1) {
      const st = steps[0];
      const sep = st.shift || st.alt ? ' <span class="hint-sep">·</span> ' : ' ';
      return stepCaps(st) + sep + stepText(st);
    }
    const [dead, main] = steps;
    if (waiting) return `${stepCaps(main)} <span class="hint-sep">·</span> ${t('finger.deadNow', { then: stepText(main) })}`;
    return `${stepCaps(dead)} <span class="hint-sep">→</span> ${stepCaps(main)} <span class="hint-sep">·</span> ${BT.fingerText(ch)}`;
  };

  /* ---------- Ansicht: Text, Statistik, Tastatur, Hände ---------- */
  BT.TypingView = {
    create(container, text, opts = {}) {
      const st = BT.Store.profile.settings;
      const typer = new BT.Typer(text);
      const chars = [...text];
      container.innerHTML = `
        <div class="tv${opts.compact ? ' compact' : ''}">
          <div class="tv-bar">
            <div class="progress"><i></i></div>
            <div class="tv-chips">
              <span class="chip" title="${esc(t('tv.acc'))}">🎯 <b data-s="acc">100 %</b></span>
              <span class="chip" title="${esc(t('tv.zpm'))}">⚡ <b data-s="zpm">0</b> <small>${t('tv.zpmUnit')}</small></span>
              <span class="chip combo" title="${esc(t('tv.combo'))}">🔥 <b data-s="combo">0</b></span>
              <button class="chip chip-btn" data-act="kb"></button>
            </div>
          </div>
          <div class="caps-warn" hidden>${t('tv.caps')}</div>
          <div class="textbox"><div class="text">${chars.map((c) => `<span class="ch${c === ' ' ? ' sp' : ''}">${c === ' ' ? ' ' : esc(c)}</span>`).join('')}</div><div class="combo-pop"></div></div>
          <div class="tv-hint"${st.showHint ? '' : ' hidden'}></div>
          <div class="tv-kbwrap"${st.showKeyboard ? '' : ' hidden'}>
            <div class="tv-kb"></div>
            <div class="tv-hands"${st.showHands ? '' : ' hidden'}></div>
          </div>
          <div class="tv-blindnote"${st.showKeyboard ? ' hidden' : ''}>${t('tv.blind')}</div>
        </div>`;
      const root = container.firstElementChild;
      const q = (s) => root.querySelector(s);
      const spans = Array.from(root.querySelectorAll('.ch'));
      const box = q('.textbox');
      const textEl = q('.text');
      const progEl = q('.progress i');
      const accEl = q('[data-s=acc]');
      const zpmEl = q('[data-s=zpm]');
      const comboEl = q('[data-s=combo]');
      const comboChip = q('.chip.combo');
      const comboPop = q('.combo-pop');
      const hintEl = q('.tv-hint');
      const capsEl = q('.caps-warn');
      const wrap = q('.tv-kbwrap');
      const kbBtn = q('[data-act=kb]');
      const blindNote = q('.tv-blindnote');
      const kb = BT.KB.create(q('.tv-kb'), { colored: true });
      const hands = BT.Hands.create(q('.tv-hands'));
      let lastTop = -1;

      function syncKbButton() {
        kbBtn.textContent = st.showKeyboard ? t('tv.kbOff') : t('tv.kbOn');
        kbBtn.title = st.showKeyboard ? t('tv.kbOffTitle') : t('tv.kbOnTitle');
        blindNote.hidden = st.showKeyboard;
      }
      kbBtn.addEventListener('click', () => {
        st.showKeyboard = !st.showKeyboard;
        BT.Store.save();
        wrap.hidden = !st.showKeyboard;
        syncKbButton();
        kbBtn.blur();
        if (opts.onKbToggle) opts.onKbToggle(st.showKeyboard);
      });
      syncKbButton();

      function scrollToCur() {
        const cur = spans[typer.pos] || spans[spans.length - 1];
        if (!cur) return;
        const top = cur.offsetTop;
        if (top === lastTop) return;
        lastTop = top;
        const lh = parseFloat(getComputedStyle(textEl).lineHeight) || cur.offsetHeight || 40;
        const pt = parseFloat(getComputedStyle(box).paddingTop) || 0;
        const lineTop = top - (lh - cur.offsetHeight) / 2;
        const visible = Math.floor((box.clientHeight - 2 * pt) / lh + 0.1);
        box.scrollTo({ top: Math.max(0, Math.round(lineTop - pt - (visible >= 3 ? lh : 0))), behavior: 'smooth' });
      }

      function update() {
        const pos = typer.pos;
        if (spans[pos]) spans[pos].classList.add('cur');
        progEl.style.width = (pos / chars.length) * 100 + '%';
        accEl.textContent = Math.round(typer.accuracy * 100) + ' %';
        zpmEl.textContent = Math.round(typer.zpm);
        comboEl.textContent = typer.combo;
        comboChip.classList.toggle('hot', typer.combo >= 20);
        const next = typer.done ? null : chars[pos];
        const steps = next != null ? typingSteps(next) : [];
        /* Zeichen mit Tottaste: erst den Akzent zeigen, nach dem Druck den Buchstaben */
        const waiting = steps.length === 2 && BT.deadPending === steps[0].ch;
        const step = steps.length === 2 && !waiting ? steps[0] : steps[steps.length - 1];
        kb.highlightStep(step || null);
        hands.highlight(step ? BT.stepFingers(step) : []);
        hintEl.innerHTML = next != null ? BT.hintHtml(next, waiting) : t('tv.done');
        scrollToCur();
      }

      function showCombo(n) {
        comboPop.textContent = t('tv.comboPop', { n });
        comboPop.classList.remove('show');
        void comboPop.offsetWidth;
        comboPop.classList.add('show');
      }

      function handleKey(e) {
        if (e.getModifierState) capsEl.hidden = !e.getModifierState('CapsLock');
        const deadBefore = BT.deadPending;
        const ch = BT.keyChar(e);
        if (ch === null) {
          if (BT.deadPending !== deadBefore && !typer.done) update(); // Tottaste gedrückt: jetzt den Buchstaben zeigen
          return false;
        }
        e.preventDefault();
        if (e.repeat || typer.done) return true;
        const before = typer.pos;
        const r = typer.input(ch);
        if (r === 'bad') {
          const sp = spans[typer.pos];
          sp.classList.remove('err');
          void sp.offsetWidth;
          sp.classList.add('err');
          kb.flash(ch, false);
          BT.Sound.error();
        } else {
          const sp = spans[before];
          sp.classList.remove('cur', 'err');
          sp.classList.add('done');
          if (typer.errPos.has(before)) sp.classList.add('fixed');
          kb.flash(ch, true);
          BT.Sound.key();
          if (typer.combo > 0 && typer.combo % 25 === 0) { showCombo(typer.combo); BT.Sound.small(); }
        }
        update();
        if (r === 'done' && opts.onDone) opts.onDone(typer.result());
        return true;
      }

      BT.clearDead();
      update();
      return { typer, handleKey, kb, hands, root };
    },
  };

  /* ---------- Vollbild-Tippseite (Lektionen, Training) ---------- */
  BT.TypingScreen = function (o) {
    const main = document.getElementById('main');
    const dots = o.dots
      ? `<div class="round-dots">${Array.from({ length: o.dots.total }, (_, i) => `<i class="${i < o.dots.current ? 'done' : (i === o.dots.current ? 'cur' : '')}"></i>`).join('')}</div>`
      : '';
    main.innerHTML = `
      <section class="typing-screen">
        <div class="ts-head">
          <button class="btn ghost" data-act="exit">✕ <span>${t('ts.quit')}</span></button>
          <div class="ts-title"><h1>${o.title}</h1><div class="ts-sub">${o.sub || ''}</div></div>
          <div class="ts-right">${dots}<button class="btn ghost" data-act="pause">⏸ <span>${t('ts.pause')}</span></button></div>
        </div>
        <div class="ts-view"></div>
        <div class="ts-foot">${t('ts.foot')} · <kbd>Esc</kbd> ${t('ts.escPause')}</div>
      </section>`;
    const view = BT.TypingView.create(main.querySelector('.ts-view'), o.text, { onDone: o.onDone, onKbToggle: o.onKbToggle });

    const pause = () => {
      const card = BT.App.modal(`
        <div class="big-emoji">⏸️</div>
        <h2>${t('pause.title')}</h2>
        <p>${t('pause.text')}</p>
        <div class="modal-actions col">
          <button class="btn primary big" data-primary data-close>${t('pause.resume')} <kbd>Enter</kbd></button>
          ${o.onRestart ? `<button class="btn secondary" data-act="restart">${t('pause.restart')}</button>` : ''}
          <button class="btn ghost" data-act="quit">${t('pause.quit')}</button>
        </div>`);
      const rs = card.querySelector('[data-act=restart]');
      if (rs) rs.onclick = () => { BT.App.closeModal(); o.onRestart(); };
      card.querySelector('[data-act=quit]').onclick = () => { BT.App.closeModal(); o.onExit(); };
    };
    main.querySelector('[data-act=exit]').onclick = () => o.onExit();
    main.querySelector('[data-act=pause]').onclick = (e) => { e.currentTarget.blur(); pause(); };
    BT.App.keyHandler = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); pause(); return true; }
      return view.handleKey(e);
    };
    return view;
  };
})(window.BT);
