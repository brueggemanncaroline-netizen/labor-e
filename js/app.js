/* Lernpfad „Labor e“ – Steuerung */
(function () {
  'use strict';
  var L = window.LABOR;
  var U = L.UI || {};
  var STORE = U.store || 'labor-e-v1';
  var params = new URLSearchParams(location.search);
  var TEACHER = params.has('lehrkraft');

  /* ---------- Zustand ---------- */
  var state = load();
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(STORE)); } catch (e) { /* ignorieren */ }
    s = s || {};
    s.solved = s.solved || {};
    s.heft = s.heft || {};
    s.done = s.done || {};
    s.selbst = s.selbst || {};
    s.activeSec = s.activeSec || 0;
    return s;
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* privater Modus o. Ä. */ }
  }

  /* ---------- Helfer ---------- */
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  function h(tag, attrs, html) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') el.className = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    if (html != null) el.innerHTML = html;
    return el;
  }
  function math(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false
      });
    }
    el.querySelectorAll('.plot[data-plot]').forEach(function (p) {
      try { p.innerHTML = Plot(JSON.parse(p.getAttribute('data-plot'))); } catch (e) { p.textContent = ''; }
    });
  }
  function tex(s, display) {
    try { return katex.renderToString(s, { throwOnError: false, displayMode: !!display }); }
    catch (e) { return s; }
  }
  function parseNum(s) {
    s = String(s).trim().replace(/\s/g, '').replace(',', '.').replace('−', '-');
    if (!/^-?\d*\.?\d+$/.test(s)) return NaN;
    return parseFloat(s);
  }
  function stationById(id) { for (var i = 0; i < L.STATIONS.length; i++) if (L.STATIONS[i].id === id) return L.STATIONS[i]; return null; }
  function tasksOf(st) { return st.blocks.filter(function (b) { return b.type === 'task'; }); }
  function solvedCount(st) { return tasksOf(st).filter(function (t) { return state.solved[t.id]; }).length; }
  function isUnlocked(st) {
    if (TEACHER || U.allOpen || st.nr === 1 || st.bonus) return true;
    var prev = L.STATIONS[st.nr - 2];
    return !!state.done[prev.id];
  }
  function letters() {
    return L.STATIONS.filter(function (s) { return s.letter; }).map(function (s) { return state.done[s.id] ? s.letter : '_'; });
  }

  /* ---------- Kopfzeile: Kultur-Monitor ---------- */
  function updateMonitor() {
    var mon = $('#monitor-val');
    if (!mon) return;
    var m = $('#monitor');
    m.classList.remove('ok', 'mut');
    if (U.monitor) { var r = U.monitor(state, L.STATIONS); mon.textContent = r.text; if (r.cls) m.classList.add(r.cls); return; }
    if (state.done.s10) { mon.textContent = 'eingedämmt ✓'; m.classList.add('ok'); return; }
    if (state.finished && state.mutation) { mon.textContent = 'MUTATION ⚠'; m.classList.add('mut'); return; }
    if (state.finished) { mon.textContent = 'neutralisiert ✓'; m.classList.add('ok'); return; }
    var t = state.activeSec / 60;
    var N = 1000 * Math.exp(0.05 * t);
    mon.textContent = Math.round(N).toLocaleString('de-DE');
  }
  function updateCode() {
    var c = $('#codeleiste');
    if (c) c.innerHTML = letters().map(function (l) { return '<span class="' + (l === '_' ? 'leer' : 'voll') + '">' + (l === '_' ? '?' : l) + '</span>'; }).join('');
  }
  setInterval(function () {
    if (document.visibilityState !== 'visible' || !state.started) return;
    if (state.finished && state.mutation && !state.done.s10) {
      state.activeSec2 = (state.activeSec2 || 0) + 1;
      if (state.activeSec2 % 10 === 0) save();
    }
    if (!state.finished) {
      state.activeSec += 1;
      if (state.activeSec % 10 === 0) save();
      updateMonitor();
    }
  }, 1000);

  /* ---------- Routing ---------- */
  window.addEventListener('hashchange', route);
  function route() {
    var id = location.hash.replace('#', '');
    var main = $('#main');
    main.innerHTML = '';
    window.scrollTo(0, 0);
    if (!state.started && id !== 'start') id = 'start';
    var st = stationById(id);
    if (st && isUnlocked(st)) renderStation(st, main);
    else if (id === 'start') renderStart(main);
    else renderMap(main);
    document.body.classList.toggle('fertig', !!state.finished);
    document.body.classList.toggle('mb2', !!(state.done && state.done.s9));
    updateCode(); updateMonitor();
  }

  /* ---------- Startseite ---------- */
  function renderStart(main) {
    var box = h('section', { class: 'card start' });
    box.innerHTML = '<div class="alarm">' + (U.alarm || '⚠ ALARM · Kontamination im Inkubator') + '</div><h1>' + (U.title || 'Labor e') + '</h1>' +
      '<p class="sub">' + (U.subtitle || 'Ein Lernpfad zur natürlichen Exponentialfunktion') + '</p>' + L.INTRO;
    var btn = h('button', { class: 'btn primary big', onclick: function () {
      state.started = true; save(); location.hash = 'karte';
    } }, state.started ? 'Weiter zum Lageplan →' : 'Mission starten →');
    box.appendChild(btn);
    main.appendChild(box);
    math(box);
  }

  /* ---------- Lageplan ---------- */
  function renderMap(main) {
    var wrap = h('section', { class: 'map' });
    wrap.appendChild(h('h2', null, 'Lageplan'));
    wrap.appendChild(h('p', { class: 'sub' }, U.mapSub || 'Bearbeite die Räume der Reihe nach. Jeder gelöste Raum öffnet die nächste Tür und liefert einen Buchstaben des Notfall-Codes.'));
    wrap.appendChild(h('h3', { class: 'teil' }, (U.parts && U.parts[1]) || 'Teil 1 · Der Ausbruch'));
    var grid = h('div', { class: 'rooms' });
    L.STATIONS.forEach(function (st) {
      if (st.part === 2 && !grid.classList.contains('p2')) {
        wrap.appendChild(grid);
        wrap.appendChild(h('h3', { class: 'teil' }, (U.parts && U.parts[2]) || 'Teil 2 · Die Mutation'));
        grid = h('div', { class: 'rooms p2' });
      }
      var open = isUnlocked(st), done = !!state.done[st.id];
      var n = tasksOf(st).length, k = solvedCount(st);
      var cls = 'room' + (done ? ' done' : open ? ' open' : ' locked');
      var el = h(open ? 'a' : 'div', open ? { class: cls, href: '#' + st.id } : { class: cls });
      el.innerHTML =
        '<div class="room-top"><span class="room-nr">Raum ' + st.nr + '</span><span class="room-icon">' + (open ? st.icon : '🔒') + '</span></div>' +
        '<div class="room-title">' + st.title + '</div>' +
        '<div class="room-topic">' + st.topic + '</div>' +
        '<div class="room-foot"><span></span>' +
        (done ? '<span class="badge ok">' + (st.letter ? 'Buchstabe ' + st.letter : 'geschafft') + ' ✓</span>' :
          open && n ? '<span class="badge">' + k + '/' + n + '</span>' : '') + '</div>';
      grid.appendChild(el);
    });
    wrap.appendChild(grid);
    // Wiedereinstieg
    var re = h('div', { class: 'wieder' });
    re.innerHTML = '<h3>Wiedereinstieg</h3><p class="klein">Neues Gerät oder Fortschritt weg? Gib den letzten Wiedereinstiegscode aus deinem Heft ein.</p>';
    var row = h('div', { class: 'inrow' });
    var inp = h('input', { type: 'text', class: 'codein', autocomplete: 'off', autocapitalize: 'characters', placeholder: 'CODE' });
    var btn = h('button', { class: 'btn', type: 'button' }, 'Einsteigen');
    var fb = h('div', { class: 'feedback' });
    row.appendChild(inp); row.appendChild(btn); re.appendChild(row); re.appendChild(fb);
    var go = function () {
      var code = inp.value.trim().toUpperCase(), hit = null;
      Object.keys(L.CODES).forEach(function (id) { if (L.CODES[id] === code) hit = stationById(id); });
      if (!hit) { fb.className = 'feedback bad'; fb.textContent = 'Diesen Code kenne ich nicht. Prüfe die Schreibweise.'; return; }
      L.STATIONS.forEach(function (s2) { if (s2.nr <= hit.nr) state.done[s2.id] = true; });
      state.started = true;
      if (hit.nr >= 8) state.finished = true;
      if (hit.nr >= 9) state.mutation = true;
      save();
      var next = L.STATIONS[hit.nr];
      location.hash = next ? next.id : 'karte';
      route();
    };
    btn.addEventListener('click', go);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    wrap.appendChild(re);
    main.appendChild(wrap);
  }

  /* ---------- Station ---------- */
  function renderStation(st, main) {
    state.last = st.id;
    if (st.part === 2) state.mutation = true;
    save();
    var head = h('section', { class: 'st-head' });
    head.innerHTML = '<a href="#karte" class="back">← Lageplan</a>' +
      '<div class="st-kicker">' + (st.bonus ? 'Bonus' : st.part === 2 ? 'Teil 2 · Raum ' + st.nr : 'Raum ' + st.nr + ' von ' + (U.total || 8)) + '</div>' +
      '<h2>' + st.icon + ' ' + st.title + '</h2><div class="st-topic">' + st.topic + '</div>' +
      '<div class="progress"><div class="bar"></div><span class="ptext"></span></div>';
    main.appendChild(head);

    var body = h('div', { class: 'st-body' });
    main.appendChild(body);
    st.blocks.forEach(function (b) {
      var el = renderBlock(b, st);
      if (el) body.appendChild(el);
    });
    math(body);

    var end = h('section', { class: 'st-end', id: 'st-end' });
    main.appendChild(end);
    refreshStation(st);
  }

  function refreshStation(st) {
    var n = tasksOf(st).length, k = solvedCount(st);
    var bar = $('.progress .bar'), pt = $('.progress .ptext');
    if (bar) bar.style.width = (n ? 100 * k / n : 0) + '%';
    if (pt) pt.textContent = k + ' von ' + n + ' Aufgaben gelöst';
    if (st.final) { refreshCodeBlock(st, k === n); return; }
    var end = $('#st-end');
    if (!end) return;
    if (st.bonus) { var pr = $('.progress'); if (pr) pr.style.display = 'none'; end.innerHTML = '<div class="end-btns"><a class="btn" href="#karte">Zum Lageplan</a></div>'; return; }
    if (k === n) {
      var firstTime = !state.done[st.id];
      state.done[st.id] = true; save(); updateCode();
      if (st.id === 's9') document.body.classList.add('mb2');
      var next = L.STATIONS[st.nr];
      var reveal;
      if (st.letter) reveal = '<div class="letter-reveal' + (firstTime ? ' anim' : '') + '"><div class="lr-label">Buchstabe des Notfall-Codes</div><div class="lr-letter">' + st.letter + '</div></div>';
      else if (st.exitCode) reveal = '<div class="letter-reveal' + (firstTime ? ' anim' : '') + '"><div class="win-icon">🏆</div><div class="lr-label">Abschlusscode Teil 2 · zeig ihn deiner Lehrkraft</div><div class="lr-letter klein">' + st.exitCode + '</div>' +
        '<div class="zeit">Bearbeitungszeit Teil 2: ca. ' + Math.round((state.activeSec2 || 0) / 60) + ' min</div></div>' +
        '<h3>Weiter üben im Buch</h3><ul class="ueben">' + L.UEBEN2.map(function (u) { return '<li><b>' + u.thema + ':</b> ' + u.aufgaben + '</li>'; }).join('') + '</ul>' +
        '<div class="end-btns"><a class="btn primary" href="merkblatt/Merkblatt_Produktregel.pdf" target="_blank" rel="noopener">📄 Merkblatt Teil 2 (PDF) öffnen</a><button type="button" class="btn dl-notes">⬇ Meine Mitschrift als PDF</button></div>' +
        (L.NEXT ? '<div class="teil2-teaser"><div class="eva"><div class="eva-ava">E.V.A.</div><div class="eva-bubble">' + L.NEXT.text + '</div></div><div class="end-btns"><a class="btn primary big" href="' + L.NEXT.href + '">' + L.NEXT.button + '</a></div></div>' : '');
      else reveal = '<div class="letter-reveal' + (firstTime ? ' anim' : '') + '"><div class="lr-label">Status</div><div class="reward">✓ ' + (st.reward || 'geschafft') + '</div></div>';
      end.innerHTML =
        '<div class="eva done-eva"><div class="eva-ava">E.V.A.</div><div class="eva-bubble">' + st.outro + '</div></div>' + reveal +
        (L.CODES[st.id] ? '<div class="recode">📓 Wiedereinstiegscode (ins Heft schreiben): <b>' + L.CODES[st.id] + '</b></div>' : '') +
        (st.id === 's9' ? '<div class="mb-box"><p>📄 <b>Merkblatt Teil 2 ist freigeschaltet.</b> Fülle die Lücken zur Produktregel aus und hefte es ein.</p><div class="end-btns"><a class="btn primary" href="merkblatt/Merkblatt_Produktregel.pdf" target="_blank" rel="noopener">📄 Merkblatt Teil 2 (PDF) öffnen</a></div></div>' : '') +
        '<div class="end-btns">' + (next ? '<a class="btn primary big" href="#' + next.id + '">Weiter: Raum ' + next.nr + ' – ' + next.title + ' →</a>' : '') +
        '<a class="btn" href="#karte">Zum Lageplan</a></div>';
      math(end);
    } else {
      end.innerHTML = '<p class="still">Noch ' + (n - k) + ' Aufgabe' + (n - k === 1 ? '' : 'n') + ' bis zur nächsten Tür.</p>';
    }
  }

  function renderBlock(b, st) {
    switch (b.type) {
      case 'story':
        return h('div', { class: 'eva' }, '<div class="eva-ava">E.V.A.</div><div class="eva-bubble">' + b.html + '</div>');
      case 'info':
        return h('section', { class: 'wissen' }, '<div class="wissen-tag">' + (b.title || 'Wissen') + '</div><div class="wissen-body">' + b.html + '</div>');
      case 'details':
        return h('details', { class: 'profi' }, '<summary>' + b.summary + '</summary><div>' + b.html + '</div>');
      case 'ggb':
        return renderGgb(b);
      case 'task':
        return renderTask(b, st);
      case 'trainer':
        return renderTrainer(b);
      case 'code':
        return h('section', { class: 'task codeblock', id: 'codeblock' });
    }
    return null;
  }

  /* ---------- Aufgaben ---------- */
  function renderTask(t, st, retry) {
    var box = h('section', { class: 'task', id: 'task-' + t.id });
    var kindLabel = { mc: 'Auswahl', num: 'Zahl eingeben', term: 'Term eingeben', select: 'Lückentext', match: 'Zuordnung', heft: '📓 Heft', heftcheck: '📓 Heft + Ergebniskontrolle' }[t.kind];
    box.innerHTML = '<div class="task-head"><h3>' + (t.title || 'Aufgabe') + '</h3><span class="kind">' + kindLabel + '</span><span class="status"></span></div>' +
      (t.prompt ? '<div class="prompt">' + t.prompt + '</div>' : '');
    box.appendChild(notesHolder(STORE + ':' + t.id, t.kind === 'heft' || t.kind === 'heftcheck'));
    var body = h('div', { class: 'task-body' });
    box.appendChild(body);
    var fb = h('div', { class: 'feedback', 'aria-live': 'polite' });

    function setSolved(msg, silent) {
      if (!state.solved[t.id]) { state.solved[t.id] = true; save(); }
      box.classList.add('solved');
      $('.status', box).textContent = '✓ gelöst';
      if (msg) { fb.className = 'feedback ok'; fb.innerHTML = msg; math(fb); }
      box.querySelectorAll('input, select, button.opt, button.check, .keypad button').forEach(function (e) { e.disabled = true; });
      var hb = $('.hints', box); if (hb) hb.style.display = 'none';
      if (!$('.retry', box)) {
        var rb = h('div', { class: 'retry' });
        rb.innerHTML = '<span>Zum Wiederholen kannst du die Aufgabe noch einmal lösen. Dein Fortschritt bleibt gespeichert.</span>';
        var rbtn = h('button', { class: 'btn retrybtn', type: 'button' }, '↻ Aufgabe nochmal lösen');
        rbtn.addEventListener('click', function () {
          var nb = renderTask(t, st, true);
          box.parentNode.replaceChild(nb, box);
          math(nb);
          var first = nb.querySelector('input, select, button.opt');
          if (first && first.tagName !== 'BUTTON') { try { first.focus({ preventScroll: true }); } catch (e) { /* */ } }
        });
        rb.appendChild(rbtn);
        box.appendChild(rb);
      }
      if (!silent) refreshStation(st);
    }
    function setWrong(msg) {
      fb.className = 'feedback bad'; fb.innerHTML = msg; math(fb);
      box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
    }

    var already = !retry && !!state.solved[t.id];

    if (t.kind === 'mc') {
      var list = h('div', { class: 'opts' });
      t.options.forEach(function (o) {
        var btn = h('button', { class: 'opt', type: 'button' }, o.t);
        btn.addEventListener('click', function () {
          if (o.ok) { btn.classList.add('right'); setSolved('✓ ' + (o.fb || 'Richtig!')); }
          else { btn.classList.add('wrong'); setWrong('✗ ' + (o.fb || 'Leider nicht richtig.')); }
        });
        if (already && o.ok) btn.classList.add('right');
        list.appendChild(btn);
      });
      body.appendChild(list);
    }

    if (t.kind === 'num') {
      var row = h('div', { class: 'inrow' });
      row.innerHTML = '<span class="lab">' + tex(t.label || '') + '</span>';
      var inp = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', class: 'numin', placeholder: 'Zahl' });
      var chk = h('button', { class: 'btn check', type: 'button' }, 'Prüfen');
      row.appendChild(inp); row.appendChild(chk);
      body.appendChild(row);
      body.appendChild(keypad(function () { return inp; }, 'num'));
      var go = function () {
        var v = parseNum(inp.value);
        if (isNaN(v)) { setWrong('Bitte gib eine Zahl ein, z. B. <code>2,5</code>.'); return; }
        if (Math.abs(v - t.answer) <= (t.tol || 0) + 1e-9) setSolved('✓ Richtig!');
        else setWrong('✗ Das stimmt noch nicht. Prüfe deine Rechnung bzw. deine Ablesung.');
      };
      chk.addEventListener('click', go);
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
      if (already) inp.value = String(Math.round(t.answer * 100) / 100).replace('.', ',');
    }

    if (t.kind === 'term') {
      var row2 = h('div', { class: 'inrow' });
      row2.innerHTML = '<span class="lab">' + tex(t.label || '') + '</span>';
      var tin = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', class: 'termin', placeholder: 'z. B. 3e^(2x)' });
      var tchk = h('button', { class: 'btn check', type: 'button' }, 'Prüfen');
      row2.appendChild(tin); row2.appendChild(tchk);
      body.appendChild(row2);
      body.appendChild(keypad(function () { return tin; }, 'term', t.label));
      var prev = h('div', { class: 'preview' });
      body.appendChild(prev);
      var preview = function () {
        if (!tin.value.trim()) { prev.innerHTML = ''; return; }
        try { prev.innerHTML = '<span class="pv-l">So verstehe ich deine Eingabe:</span> ' + tex((t.label || '') + ' ' + MathParse.toTex(MathParse.parse(tin.value))); }
        catch (e) { prev.innerHTML = '<span class="pv-err">' + e.message + '</span>'; }
      };
      tin.addEventListener('input', preview);
      var tgo = function () {
        var tree;
        try { tree = MathParse.parse(tin.value); }
        catch (e) { setWrong(e.message === 'leer' ? 'Bitte gib einen Term ein.' : e.message); return; }
        if (MathParse.equivalent(tree, t.answer)) { setSolved('✓ Richtig!'); return; }
        var w = (t.wrongs || []).filter(function (wr) { return MathParse.equivalent(tree, wr.a); })[0];
        setWrong('✗ ' + (w ? w.fb : 'Das ist noch nicht richtig. Prüfe Vorzeichen, Faktoren und den Exponenten. Die Vorschau zeigt dir, wie deine Eingabe verstanden wird.'));
      };
      tchk.addEventListener('click', tgo);
      tin.addEventListener('keydown', function (e) { if (e.key === 'Enter') tgo(); });
      if (already) { tin.value = t.answer; preview(); }
    }

    if (t.kind === 'select') {
      var gi = 0;
      var htmlSel = t.html.replace(/\[\[(\d+)\]\]/g, function (m, i) {
        var g = t.gaps[+i];
        return '<select data-gap="' + i + '"><option value="">– wählen –</option>' +
          g.opts.map(function (o, j) { return '<option value="' + j + '"' + (already && j === g.ok ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select>';
      });
      body.innerHTML = '<div class="seltext">' + htmlSel + '</div>';
      var schk = h('button', { class: 'btn check', type: 'button' }, 'Prüfen');
      body.appendChild(schk);
      schk.addEventListener('click', function () {
        var wrong = 0, empty = 0;
        body.querySelectorAll('select').forEach(function (s) {
          var g = t.gaps[+s.getAttribute('data-gap')];
          s.classList.remove('good', 'badsel');
          if (s.value === '') { empty++; s.classList.add('badsel'); }
          else if (+s.value === g.ok) s.classList.add('good');
          else { wrong++; s.classList.add('badsel'); }
        });
        if (!wrong && !empty) setSolved('✓ Alles richtig!');
        else setWrong(empty ? '✗ Fülle bitte alle Lücken aus.' : '✗ ' + wrong + ' Lücke' + (wrong === 1 ? ' ist' : 'n sind') + ' noch falsch (rot markiert).');
      });
      gi++;
    }

    if (t.kind === 'match') {
      var abc = 'ABCDEFGH';
      var chips = h('div', { class: 'chips' });
      chips.innerHTML = t.choices.map(function (c, i) { return '<span class="chip"><b>' + abc[i] + '</b> ' + tex(c) + '</span>'; }).join('');
      body.appendChild(chips);
      var grid = h('div', { class: 'mgrid' });
      var nums = '①②③④⑤⑥⑦⑧';
      t.graphs.forEach(function (g, i) {
        var cell = h('div', { class: 'mcell' });
        cell.innerHTML = Plot({ fns: [g], view: t.view, width: 260, height: 220, mono: true, tag: nums[i] }) +
          '<label>Graph ' + nums[i] + ' gehört zu <select data-i="' + i + '"><option value="">–</option>' +
          t.choices.map(function (c, j) { return '<option value="' + j + '"' + (already && j === t.answer[i] ? ' selected' : '') + '>' + abc[j] + '</option>'; }).join('') + '</select></label>';
        grid.appendChild(cell);
      });
      body.appendChild(grid);
      var mchk = h('button', { class: 'btn check', type: 'button' }, 'Prüfen');
      body.appendChild(mchk);
      mchk.addEventListener('click', function () {
        var wrong = 0, empty = 0;
        grid.querySelectorAll('select').forEach(function (s) {
          var i = +s.getAttribute('data-i');
          s.classList.remove('good', 'badsel');
          if (s.value === '') { empty++; s.classList.add('badsel'); }
          else if (+s.value === t.answer[i]) s.classList.add('good');
          else { wrong++; s.classList.add('badsel'); }
        });
        if (!wrong && !empty) setSolved('✓ Alle Sensoren richtig zugeordnet!');
        else setWrong(empty ? '✗ Ordne bitte jedem Graphen einen Term zu.' : '✗ ' + wrong + ' Zuordnung' + (wrong === 1 ? ' ist' : 'en sind') + ' noch falsch.');
      });
    }

    if (t.kind === 'heftcheck') {
      body.appendChild(h('p', { class: 'heft-hinweis' }, '📓 Löse die Aufgabe <strong>vollständig mit Rechenweg</strong>, im Heft oder auf der Karofläche. Trage hier danach nur deine <strong>Endergebnisse</strong> zur Kontrolle ein (Dezimalzahlen auf zwei Nachkommastellen gerundet).'));
      var grid2 = h('div', { class: 'checks' });
      var fields = t.checks.map(function (c, i) {
        var row = h('div', { class: 'checkrow' });
        row.innerHTML = '<span class="lab">' + tex(c.label) + '</span>';
        var inp = h('input', c.term ? { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', class: 'termin', placeholder: 'Term' } : { type: 'text', inputmode: 'decimal', autocomplete: 'off', class: 'numin', placeholder: 'Zahl' });
        var mark = h('span', { class: 'cmark' });
        row.appendChild(inp); row.appendChild(mark);
        var pv = null;
        if (c.term) {
          pv = h('div', { class: 'preview small' });
          inp.addEventListener('input', function () {
            if (!inp.value.trim()) { pv.innerHTML = ''; return; }
            try { pv.innerHTML = tex(c.label + ' ' + MathParse.toTex(MathParse.parse(inp.value))); } catch (e) { pv.innerHTML = '<span class="pv-err">' + e.message + '</span>'; }
          });
        }
        grid2.appendChild(row); if (pv) grid2.appendChild(pv);
        if (already) { inp.value = c.term ? c.answer : String(Math.round(c.answer * 100) / 100).replace('.', ','); mark.textContent = '✓'; mark.className = 'cmark good'; }
        return { c: c, inp: inp, mark: mark };
      });
      body.appendChild(grid2);
      var lastField = fields[0] && fields[0].inp;
      fields.forEach(function (f) { f.inp.addEventListener('focus', function () { lastField = f.inp; grid2.querySelectorAll('input').forEach(function (x) { x.classList.toggle('kp-target', x === f.inp); }); }); });
      if (lastField) lastField.classList.add('kp-target');
      var anyTerm = t.checks.some(function (c) { return c.term; });
      body.appendChild(keypad(function () { return lastField; }, anyTerm ? 'term' : 'num', t.checks.map(function (c) { return c.label; }).join(' '), true));
      var cbtn = h('button', { class: 'btn check', type: 'button' }, 'Ergebnisse prüfen');
      body.appendChild(cbtn);
      var sol2 = h('div', { class: 'loesung' }, '<div class="loesung-tag">Musterlösung</div>' + t.solution);
      sol2.style.display = 'none';
      var after = h('div', { class: 'selfcheck' });
      after.style.display = 'none';
      var fixed = h('button', { class: 'btn check', type: 'button' }, '✎ Fehler gefunden und im Heft verbessert');
      after.appendChild(fixed);
      var showbtn = h('button', { class: 'btn hintbtn', type: 'button' }, 'Ich komme nicht weiter: Musterlösung zeigen');
      showbtn.style.display = 'none';
      body.appendChild(showbtn); body.appendChild(sol2); body.appendChild(after);
      var attempts = 0;
      function showSolution() { sol2.style.display = ''; math(sol2); showbtn.style.display = 'none'; if (!state.solved[t.id]) after.style.display = ''; }
      cbtn.addEventListener('click', function () {
        var wrong = 0, empty = 0;
        fields.forEach(function (f) {
          var ok = false, v = f.inp.value.trim();
          if (!v) { empty++; f.mark.textContent = '?'; f.mark.className = 'cmark bad'; return; }
          if (f.c.term) { try { ok = MathParse.equivalent(MathParse.parse(v), f.c.answer); } catch (e) { ok = false; } }
          else { var n = parseNum(v); ok = !isNaN(n) && Math.abs(n - f.c.answer) <= (f.c.tol || 0.01) + 1e-9; }
          f.mark.textContent = ok ? '✓' : '✗'; f.mark.className = 'cmark ' + (ok ? 'good' : 'bad');
          if (!ok) wrong++;
        });
        if (!wrong && !empty) { setSolved('✓ Alle Endergebnisse stimmen! Vergleiche trotzdem deinen Rechenweg mit der Musterlösung.'); showSolution(); after.style.display = 'none'; return; }
        attempts++;
        setWrong(empty ? '✗ Trage bitte alle Endergebnisse ein.' : '✗ ' + wrong + ' Ergebnis' + (wrong === 1 ? ' stimmt' : 'se stimmen') + ' noch nicht. Suche den Fehler in deinem Rechenweg.');
        if (attempts >= 2) showbtn.style.display = '';
      });
      showbtn.addEventListener('click', showSolution);
      fixed.addEventListener('click', function () { setSolved('✓ Gut, dass du deinen Fehler gefunden hast. Genau so lernt man!'); after.style.display = 'none'; });
      if (already) { sol2.style.display = ''; }
    }

    if (t.kind === 'heft') {
      var sol = h('div', { class: 'loesung' }, '<div class="loesung-tag">Musterlösung</div>' + t.solution);
      var step = h('div', { class: 'heftsteps' });
      var b1 = h('button', { class: 'btn', type: 'button' }, '📓 Ich habe die Aufgabe gelöst. Musterlösung zeigen');
      var self = h('div', { class: 'selfcheck' },
        '<p>Vergleiche mit deinem Heft:</p>');
      var ok1 = h('button', { class: 'btn check', type: 'button' }, '✓ Alles richtig');
      var ok2 = h('button', { class: 'btn check', type: 'button' }, '✎ Fehler gefunden und im Heft verbessert');
      self.appendChild(ok1); self.appendChild(ok2);
      sol.style.display = 'none'; self.style.display = 'none';
      b1.addEventListener('click', function () {
        sol.style.display = ''; self.style.display = ''; b1.style.display = 'none';
        state.heft[t.id] = true; save();
      });
      ok1.addEventListener('click', function () { setSolved('✓ Stark!'); });
      ok2.addEventListener('click', function () { setSolved('✓ Gut, dass du deine Fehler verbessert hast. Genau so lernt man!'); });
      step.appendChild(b1);
      body.appendChild(step); body.appendChild(sol); body.appendChild(self);
      if (already || (!retry && state.heft[t.id])) { sol.style.display = ''; b1.style.display = 'none'; if (!already) self.style.display = ''; }
    }

    // Hilfen
    if (t.hints && t.hints.length) {
      var hw = h('div', { class: 'hints' });
      var shown = 0;
      var hb = h('button', { class: 'btn hintbtn', type: 'button' }, '💡 Hilfe 1');
      var hl = h('div', { class: 'hintlist' });
      hb.addEventListener('click', function () {
        var p = h('div', { class: 'hint' }, '<b>Hilfe ' + (shown + 1) + ':</b> ' + t.hints[shown]);
        hl.appendChild(p); math(p); shown++;
        if (shown >= t.hints.length) hb.style.display = 'none'; else hb.textContent = '💡 Hilfe ' + (shown + 1);
      });
      hw.appendChild(hb); hw.appendChild(hl);
      box.appendChild(hw);
    }
    box.appendChild(fb);
    if (already) setSolved(null, true);
    if (retry) $('.status', box).textContent = '↻ Wiederholung';
    return box;
  }

  /* ---------- Bildschirmtastatur ---------- */
  function trackCaret(inp) {
    if (inp._kp) return;
    inp._kp = true;
    var upd = function () { try { inp._caret = inp.selectionStart; } catch (e) { /* */ } };
    ['input', 'keyup', 'click', 'select', 'focus'].forEach(function (ev) { inp.addEventListener(ev, upd); });
  }
  function keypad(getInput, mode, label, hintTarget) {
    var wrap = h('div', { class: 'keypad' });
    var digits = [['1'], ['2'], ['3'], ['4'], ['5'], ['6'], ['7'], ['8'], ['9'], ['0'], [',', ',']];
    var ops = mode === 'num' ? [['-', '−'], ['⌫', '⌫']] :
      [['+', '+'], ['-', '−'], ['·', '·'], ['/', ':'], ['^', 'xⁿ'], ['e^(', 'eˣ'], ['x', 'x']]
        .concat(/\(t\)|\bt\b/.test(label || '') ? [['t', 't']] : [])
        .concat([['(', '('], [')', ')'], ['⌫', '⌫']]);
    function group(keys, cls) {
      var g = h('div', { class: 'kp-group ' + cls });
      keys.forEach(function (k) {
        var val = k[0], txt = k[1] || k[0];
        var kb = h('button', { type: 'button', 'aria-label': txt === '⌫' ? 'Löschen' : txt }, txt);
        if (val === '⌫') kb.classList.add('kp-del');
        // nur bei Maus den Fokus im Eingabefeld halten; auf dem iPad (Finger/Stift) nichts abfangen,
        // weil manche iPadOS-Versionen sonst den Klick verschlucken
        kb.addEventListener('mousedown', function (e) { if (!kb._touched) e.preventDefault(); });
        kb.addEventListener('touchstart', function () { kb._touched = true; }, { passive: true });
        kb.addEventListener('click', function () {
          var inp = getInput();
          if (!inp || inp.disabled) return;
          trackCaret(inp);
          var v = inp.value, p = inp._caret != null ? Math.min(inp._caret, v.length) : v.length;
          if (document.activeElement === inp) { try { p = inp.selectionStart; } catch (e) { /* */ } }
          if (val === '⌫') { if (p > 0) { inp.value = v.slice(0, p - 1) + v.slice(p); p--; } }
          else { inp.value = v.slice(0, p) + val + v.slice(p); p += val.length; }
          if (document.activeElement === inp) { try { inp.setSelectionRange(p, p); } catch (e) { /* */ } }
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          inp._caret = p;
        });
        g.appendChild(kb);
      });
      return g;
    }
    wrap.appendChild(group(digits, 'kp-digits'));
    wrap.appendChild(group(ops, 'kp-ops'));
    if (hintTarget) wrap.appendChild(h('div', { class: 'kp-hint' }, 'Die Tasten schreiben in das zuletzt angetippte Feld.'));
    setTimeout(function () { var i = getInput(); if (i) trackCaret(i); }, 0);
    return wrap;
  }

  /* ---------- Trainer mit Zufallsaufgaben ---------- */
  function renderTrainer(b) {
    var box = h('section', { class: 'task trainer' });
    state.trainer = state.trainer || {};
    var stat = state.trainer[b.id] = state.trainer[b.id] || { ok: 0, streak: 0 };
    box.innerHTML = '<div class="task-head"><h3>' + b.title + '</h3><span class="kind">Zufallsaufgaben</span><span class="status tstat"></span></div>' +
      (b.html ? '<div class="prompt">' + b.html + '</div>' : '') + '<div class="tq prompt"></div>';
    var row = h('div', { class: 'inrow' });
    var lab = h('span', { class: 'lab' });
    var tin = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', class: 'termin', placeholder: 'Term eingeben' });
    var chk = h('button', { class: 'btn check', type: 'button' }, 'Prüfen');
    var nxt = h('button', { class: 'btn', type: 'button' }, 'Neue Aufgabe ↻');
    row.appendChild(lab); row.appendChild(tin); row.appendChild(chk);
    box.appendChild(row);
    box.appendChild(keypad(function () { return tin; }, 'term', ''));
    var prev = h('div', { class: 'preview' });
    var fb = h('div', { class: 'feedback' });
    var sol = h('div', { class: 'loesung' });
    box.appendChild(prev); box.appendChild(fb); box.appendChild(sol);
    box.appendChild(notesHolder(STORE + ':' + b.id, false));
    var btns = h('div', { class: 'end-btns left' }); btns.appendChild(nxt); box.appendChild(btns);
    var cur = null, tries = 0, done = false;
    function stats() { $('.tstat', box).textContent = '✓ ' + stat.ok + ' gelöst · Serie ' + stat.streak; }
    function preview() {
      if (!tin.value.trim()) { prev.innerHTML = ''; return; }
      try { prev.innerHTML = '<span class="pv-l">So verstehe ich deine Eingabe:</span> ' + tex(cur.label + ' ' + MathParse.toTex(MathParse.parse(tin.value))); }
      catch (e) { prev.innerHTML = '<span class="pv-err">' + e.message + '</span>'; }
    }
    function fresh() {
      cur = L.TRAINER[b.gen](); tries = 0; done = false;
      $('.tq', box).innerHTML = cur.prompt; math($('.tq', box));
      lab.innerHTML = tex(cur.label);
      tin.value = ''; tin.disabled = false; chk.disabled = false;
      prev.innerHTML = ''; fb.className = 'feedback'; fb.innerHTML = '';
      sol.style.display = 'none'; sol.innerHTML = '';
      stats();
    }
    function showSol() {
      sol.innerHTML = '<div class="loesung-tag">Lösung</div><p>' + cur.solution + '</p>';
      sol.style.display = ''; math(sol);
    }
    function check() {
      if (done) return;
      var tree;
      try { tree = MathParse.parse(tin.value); } catch (e) { fb.className = 'feedback bad'; fb.textContent = e.message === 'leer' ? 'Bitte gib einen Term ein.' : e.message; return; }
      if (MathParse.equivalent(tree, cur.answer)) {
        done = true; stat.ok++; stat.streak++; save(); stats();
        fb.className = 'feedback ok'; fb.innerHTML = '✓ Richtig!' + (stat.streak >= 5 && stat.streak % 5 === 0 ? ' 🔥 ' + stat.streak + ' in Folge!' : '');
        tin.disabled = true; chk.disabled = true; showSol();
      } else {
        tries++; stat.streak = 0; save(); stats();
        fb.className = 'feedback bad';
        fb.innerHTML = tries >= 2 ? '✗ Leider nicht richtig. Hier ist die Lösung. Vergleiche Schritt für Schritt und probiere dann eine neue Aufgabe.' : '✗ Noch nicht richtig. Prüfe Vorzeichen, Faktoren und den Exponenten.';
        if (tries >= 2) { done = true; tin.disabled = true; chk.disabled = true; showSol(); }
      }
    }
    tin.addEventListener('input', preview);
    tin.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    chk.addEventListener('click', check);
    nxt.addEventListener('click', fresh);
    setTimeout(fresh, 0);
    return box;
  }

  /* ---------- Kontrollraum: Codewort ---------- */
  function refreshCodeBlock(st, allSolved) {
    var cb = $('#codeblock');
    if (!cb) return;
    if (state.finished) { renderFinish(cb); return; }
    if (!allSolved) {
      cb.className = 'task codeblock locked';
      cb.innerHTML = '<div class="task-head"><h3>🔒 ' + ((U.code || {}).title || 'Gegenmittel freigeben') + '</h3></div><p>' + ((U.code || {}).locked || 'Löse zuerst alle Aufgaben im Kontrollraum.') + '</p>';
      return;
    }
    cb.className = 'task codeblock';
    cb.innerHTML = '<div class="task-head"><h3>' + ((U.code || {}).title || 'Gegenmittel freigeben') + '</h3></div>' +
      '<p>' + ((U.code || {}).label || 'Deine gesammelten Buchstaben (Räume 1–7):') + '</p><div class="codeleiste gross">' +
      letters().map(function (l) { return '<span class="voll">' + l + '</span>'; }).join('') +
      '</div><p>Gib das Codewort ein:</p>';
    var row = h('div', { class: 'inrow' });
    var inp = h('input', { type: 'text', class: 'codein', autocomplete: 'off', autocapitalize: 'characters', maxlength: 12, placeholder: 'CODEWORT' });
    var btn = h('button', { class: 'btn primary', type: 'button' }, (U.code || {}).button || 'Gegenmittel starten');
    var fb = h('div', { class: 'feedback' });
    row.appendChild(inp); row.appendChild(btn);
    cb.appendChild(row); cb.appendChild(fb);
    var go = function () {
      if (inp.value.trim().toUpperCase() === L.CODEWORT) {
        state.finished = true; state.done[st.id] = true; save(); updateMonitor(); document.body.classList.add('fertig');
        renderFinish(cb, true);
      } else {
        fb.className = 'feedback bad'; fb.textContent = '✗ Zugriff verweigert. Die Buchstaben stehen schon in der richtigen Reihenfolge.';
      }
    };
    btn.addEventListener('click', go);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
  }

  function renderFinish(cb, fresh) {
    cb.className = 'task codeblock finished' + (fresh ? ' anim' : '');
    var mins = Math.round(state.activeSec / 60);
    if (L.finishHtml) {
      cb.innerHTML = L.finishHtml(state, mins);
      math(cb);
      cb.querySelectorAll('.selbst input').forEach(function (r) {
        r.addEventListener('change', function () { state.selbst[r.name.slice(2)] = +r.value; save(); });
      });
      updateCode();
      return;
    }
    cb.innerHTML =
      '<div class="win"><div class="win-icon">🧪</div><h3>Gegenmittel aktiviert!</h3>' +
      '<p>Die Kultur ist neutralisiert, das Labor ist gerettet. Danke für deinen Einsatz!</p>' +
      '<div class="abschluss"><div class="lr-label">Abschlusscode · zeig ihn deiner Lehrkraft</div><div class="lr-letter klein">' + L.CODEWORT + '</div>' +
      '<div class="zeit">Bearbeitungszeit: ca. ' + mins + ' min</div></div></div>' +
      '<h3>Wo stehe ich?</h3><p class="klein">Schätze dich ehrlich ein. Das bleibt nur auf diesem Gerät gespeichert.</p>' +
      '<table class="selbst"><tr><th>Ich kann …</th><th>😀</th><th>🙂</th><th>😕</th></tr>' +
      L.SELBST.map(function (s, i) {
        return '<tr><td>… ' + s.replace(/e\^x/g, 'eˣ').replace('e^(ax+b)', 'e<sup>ax+b</sup>') + '</td>' + [0, 1, 2].map(function (v) {
          return '<td><input type="radio" name="sb' + i + '" value="' + v + '"' + (state.selbst[i] === v ? ' checked' : '') + ' aria-label="Stufe ' + (v + 1) + '"></td>';
        }).join('') + '</tr>';
      }).join('') + '</table>' +
      '<h3>Weiter üben im Buch</h3><ul class="ueben">' +
      L.UEBEN.map(function (u) { return '<li><b>' + u.thema + ':</b> ' + u.aufgaben + '</li>'; }).join('') + '</ul>' +
      '<div class="end-btns"><a class="btn primary" href="merkblatt/Merkblatt_e-Funktion.pdf" target="_blank" rel="noopener">📄 Merkblatt (PDF) öffnen</a><button type="button" class="btn dl-notes">⬇ Meine Mitschrift als PDF</button></div>' +
      '<div class="recode">📓 Wiedereinstiegscode (ins Heft schreiben): <b>' + L.CODES.s8 + '</b></div>' +
      '<div class="teil2-teaser"><div class="eva"><div class="eva-ava">E.V.A.</div><div class="eva-bubble">Moment … die Sensoren schlagen wieder aus. Die Kultur ist <strong>mutiert</strong>! Wenn du noch Zeit hast oder deine Lehrkraft es sagt, geht es weiter mit Teil 2.</div></div>' +
      '<div class="end-btns"><a class="btn primary big" href="#s9">Teil 2: Die Mutation →</a></div></div>';
    cb.querySelectorAll('.selbst input').forEach(function (r) {
      r.addEventListener('change', function () {
        state.selbst[r.name.slice(2)] = +r.value; save();
      });
    });
    updateCode();
  }

  /* ---------- GeoGebra ---------- */
  var ggbLoading = null;
  function loadGgb() {
    if (window.GGBApplet) return Promise.resolve();
    if (ggbLoading) return ggbLoading;
    ggbLoading = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'https://www.geogebra.org/apps/deployggb.js';
      s.onload = function () { window.GGBApplet ? res() : rej(); };
      s.onerror = function () { ggbLoading = null; rej(); };
      document.head.appendChild(s);
      setTimeout(function () { if (!window.GGBApplet) rej(); }, 15000);
    });
    return ggbLoading;
  }
  var ggbCount = 0;
  function renderGgb(b) {
    var box = h('section', { class: 'ggbbox' });
    var cid = 'ggb-' + b.id + '-' + (ggbCount++);
    box.innerHTML = '<div class="ggb-head">🧮 GeoGebra · ' + b.title + '</div><div class="ggb-text">' + b.html + '</div>' +
      '<div class="ggb-frame"><div id="' + cid + '" class="ggb-target"><div class="ggb-loading">GeoGebra wird geladen …</div></div></div>';
    setTimeout(function () {
      loadGgb().then(function () { injectGgb(b, cid, box); }, function () { ggbFallback(b, box); });
    }, 50);
    return box;
  }
  function injectGgb(b, cid, box) {
    var target = document.getElementById(cid);
    if (!target) return;
    var w = Math.max(300, Math.min(980, target.parentNode.clientWidth));
    var hgt = w < 560 ? 520 : 460;
    var g = b.ggb;
    var params = {
      appName: 'graphing', width: w, height: hgt,
      showToolBar: false, showMenuBar: false, showAlgebraInput: false,
      showResetIcon: true, enableShiftDragZoom: true, enableRightClick: false,
      showZoomButtons: true, enableLabelDrags: false, useBrowserForJS: false,
      language: 'de', borderColor: '#d0d7de',
      preventFocus: true, showKeyboardOnFocus: 'false', enableUndoRedo: false,
      appletOnLoad: function (api) {
        try {
          g.commands.forEach(function (c) { api.evalCommand(c); });
          Object.keys(g.colors || {}).forEach(function (n) { var c = g.colors[n]; api.setColor(n, c[0], c[1], c[2]); });
          (g.dashed || []).forEach(function (n) { api.setLineStyle(n, 15); });
          (g.fixed || []).forEach(function (n) { try { api.setFixed(n, true, false); } catch (e) { /* */ } });
          ['f', 'g', 'P', 'Q'].forEach(function (n) { if (api.exists(n)) { api.setLabelVisible(n, true); api.setLabelStyle && api.setLabelStyle(n, 0); } });
          if (g.view) api.setCoordSystem(g.view[0], g.view[1], g.view[2], g.view[3]);
          if (api.setRounding) api.setRounding('2');
        } catch (e) { if (window.console) console.warn('GeoGebra', e); }
      }
    };
    try { new window.GGBApplet(params, true).inject(cid); }
    catch (e) { ggbFallback(b, box); }
  }
  function ggbFallback(b, box) {
    var f = $('.ggb-frame', box);
    if (!f) return;
    f.innerHTML = '<div class="ggb-fallback"><p><strong>GeoGebra konnte hier nicht geladen werden.</strong> Öffne stattdessen die App <em>GeoGebra Grafikrechner</em> auf deinem iPad und gib nacheinander ein:</p><ol>' +
      b.ggb.commands.map(function (c) { return '<li><code>' + c.replace(/</g, '&lt;') + '</code></li>'; }).join('') + '</ol></div>';
  }

  /* ---------- Fußzeile ---------- */
  /* ---------- Karofläche und Mitschrift ---------- */
  function notesHolder(key, open) {
    var holder = h('div', { class: 'notes-holder' });
    if (!window.Notes) return holder;
    var opened = false;
    var btn = h('button', { class: 'btn padbtn', type: 'button' }, '✏️ Karofläche zum Rechnen öffnen');
    function openPad() {
      if (opened) return; opened = true;
      btn.remove(); holder.appendChild(Notes.pad(key));
    }
    btn.addEventListener('click', openPad);
    holder.appendChild(btn);
    if (open) openPad();
    else Notes.hasNotes(key).then(function (has) { if (has) openPad(); });
    return holder;
  }
  function plain(t) { return String(t || '').replace(/<[^>]+>/g, ' ').replace(/\$/g, '').replace(/\\[a-z]+/g, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim(); }
  function downloadNotes(btn) {
    if (!window.Notes) return;
    var items = [];
    L.STATIONS.forEach(function (st) {
      st.blocks.forEach(function (b) {
        if (b.type === 'task' || b.type === 'trainer') items.push({ key: STORE + ':' + b.id, room: (st.bonus ? 'Bonus' : 'Raum ' + st.nr) + ' – ' + st.title, task: plain(b.title || 'Aufgabe') });
      });
    });
    var summary = ['#Fortschritt'];
    L.STATIONS.forEach(function (st) {
      if (st.bonus) return;
      var n = tasksOf(st).length, k = solvedCount(st);
      summary.push((state.done[st.id] ? '[x] ' : '[  ] ') + 'Raum ' + st.nr + ' – ' + st.title + ': ' + k + ' von ' + n + ' Aufgaben gelöst' + (st.letter && state.done[st.id] ? ' (Buchstabe ' + st.letter + ')' : ''));
    });
    if (state.finished) summary.push('Abschlusscode: ' + L.CODEWORT);
    var lastCode = null;
    L.STATIONS.forEach(function (st) { if (state.done[st.id] && L.CODES && L.CODES[st.id]) lastCode = L.CODES[st.id]; });
    if (lastCode) summary.push('Letzter Wiedereinstiegscode: ' + lastCode);
    if (L.SELBST && Object.keys(state.selbst).length) {
      summary.push('#Selbsteinschätzung');
      var stufen = ['sicher', 'ganz gut', 'noch unsicher'];
      L.SELBST.forEach(function (sx, i) { if (state.selbst[i] != null) summary.push('Ich kann ' + sx + ' – ' + stufen[state.selbst[i]]); });
    }
    summary.push('#Meine Notizen');
    summary.push('Auf den folgenden Seiten stehen alle Aufgaben, zu denen du etwas auf der Karofläche geschrieben hast.');
    var old = btn ? btn.textContent : '';
    if (btn) { btn.textContent = 'PDF wird erstellt …'; btn.disabled = true; }
    Notes.exportPdf({ title: U.title || 'Labor e', filename: (U.title || 'Labor e').replace(/\s+/g, '-') + '_Mitschrift.pdf', summary: summary, items: items })
      .catch(function () { window.alert && window.alert('Das PDF konnte leider nicht erstellt werden.'); })
      .then(function () { if (btn) { btn.textContent = old; btn.disabled = false; } });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.dl-notes');
    if (b) { e.preventDefault(); downloadNotes(b); }
  });

  function initFooter() {
    var r = $('#reset');
    if (r) r.addEventListener('click', function (e) {
      e.preventDefault();
      if (window.confirm('Willst du wirklich deinen gesamten Fortschritt löschen und von vorne beginnen?')) {
        try { localStorage.removeItem(STORE); } catch (err) { /* */ }
        state = load(); location.hash = 'start'; route();
      }
    });
    if (TEACHER) document.body.classList.add('teacher');
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFooter();
    if (!location.hash) history.replaceState(null, '', '#' + (state.started ? (state.last || 'karte') : 'start'));
    route();
  });
})();
