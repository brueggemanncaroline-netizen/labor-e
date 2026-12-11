/* Karofläche zum handschriftlichen Rechnen (Apple Pencil, Maus, optional Finger)
 * und PDF-Export der Mitschrift.
 * Gespeichert wird lokal im Browser (IndexedDB), als Vektorstriche.
 */
(function (global) {
  'use strict';

  var W = 1000;          // logische Breite der Fläche
  var GRID = 25;         // Kästchengröße in logischen Einheiten
  var START_H = 600, ADD_H = 400, MAX_H = 3600;

  /* ---------- Speicher (IndexedDB mit Fallback) ---------- */
  var mem = {};
  var dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res) {
      try {
        var r = indexedDB.open('labor-e-notes', 1);
        r.onupgradeneeded = function () { r.result.createObjectStore('notes'); };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { res(null); };
      } catch (e) { res(null); }
    });
    return dbp;
  }
  function get(key) {
    return db().then(function (d) {
      if (!d) return mem[key] || null;
      return new Promise(function (res) {
        try {
          var q = d.transaction('notes').objectStore('notes').get(key);
          q.onsuccess = function () { res(q.result || null); };
          q.onerror = function () { res(mem[key] || null); };
        } catch (e) { res(mem[key] || null); }
      });
    });
  }
  function put(key, val) {
    mem[key] = val;
    return db().then(function (d) {
      if (!d) return;
      try { d.transaction('notes', 'readwrite').objectStore('notes').put(val, key); } catch (e) { /* */ }
    });
  }

  /* ---------- Zeichnen ---------- */
  function drawStrokes(ctx, strokes) {
    strokes.forEach(function (s) {
      if (!s.p.length) return;
      ctx.save();
      ctx.globalCompositeOperation = s.e ? 'destination-out' : 'source-over';
      ctx.strokeStyle = s.c; ctx.fillStyle = s.c;
      ctx.lineWidth = s.w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (s.p.length === 1) {
        ctx.beginPath(); ctx.arc(s.p[0][0], s.p[0][1], s.w / 2, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.moveTo(s.p[0][0], s.p[0][1]);
        for (var i = 1; i < s.p.length - 1; i++) {
          var mx = (s.p[i][0] + s.p[i + 1][0]) / 2, my = (s.p[i][1] + s.p[i + 1][1]) / 2;
          ctx.quadraticCurveTo(s.p[i][0], s.p[i][1], mx, my);
        }
        var l = s.p[s.p.length - 1]; ctx.lineTo(l[0], l[1]); ctx.stroke();
      }
      ctx.restore();
    });
  }
  function drawGrid(ctx, w, h) {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c9dbe8'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (var x = GRID; x < w; x += GRID) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); }
    for (var y = GRID; y < h; y += GRID) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); }
    ctx.stroke();
  }

  /* Bild (PNG) einer Notiz, optional nur ein Ausschnitt in y-Richtung */
  function renderPng(data, y0, y1, scale) {
    scale = scale || 1.6;
    var h = y1 - y0;
    var layer = document.createElement('canvas');
    layer.width = Math.round(W * scale); layer.height = Math.round(h * scale);
    var lc = layer.getContext('2d');
    lc.scale(scale, scale); lc.translate(0, -y0);
    drawStrokes(lc, data.strokes);
    var out = document.createElement('canvas');
    out.width = layer.width; out.height = layer.height;
    var oc = out.getContext('2d');
    oc.save(); oc.scale(scale, scale); drawGrid(oc, W, h); oc.restore();
    oc.drawImage(layer, 0, 0);
    return out.toDataURL('image/png');
  }

  function usedHeight(data) {
    var m = 0;
    data.strokes.forEach(function (s) { if (!s.e) s.p.forEach(function (p) { if (p[1] > m) m = p[1]; }); });
    return Math.min(data.h || START_H, Math.ceil((m + 3 * GRID) / GRID) * GRID);
  }

  /* ---------- Karofläche ---------- */
  function pad(key, opts) {
    opts = opts || {};
    var data = { h: START_H, strokes: [] };
    var color = '#1b1b1b', tool = 'pen', finger = false; // tool: pen | line | eraser | lasso
    var history = [];
    var sel = null;      // { strokes: [...], box: [x0,y0,x1,y1] }
    var lasso = null;    // Punkte des Lassos beim Ziehen
    var moving = null;   // letzter Punkt beim Verschieben

    var wrap = document.createElement('div');
    wrap.className = 'pad';
    wrap.innerHTML =
      '<div class="pad-bar">' +
      '<span class="pad-title">✏️ Karofläche</span>' +
      '<button type="button" data-c="#1b1b1b" class="pc on" title="Schwarz"><i style="background:#1b1b1b"></i></button>' +
      '<button type="button" data-c="#1565c0" class="pc" title="Blau"><i style="background:#1565c0"></i></button>' +
      '<button type="button" data-c="#c62828" class="pc" title="Rot"><i style="background:#c62828"></i></button>' +
      '<button type="button" class="pt" data-t="line" title="Gerade Linie ziehen">📏 Linie</button>' +
      '<button type="button" class="pt" data-t="lasso" title="Einkreisen und verschieben">➰ Lasso</button>' +
      '<button type="button" class="pt" data-t="eraser" title="Radierer">Radierer</button>' +
      '<button type="button" class="pdel" title="Auswahl löschen" hidden>🗑 Auswahl</button>' +
      '<button type="button" class="pu" title="Rückgängig">↶</button>' +
      '<button type="button" class="pp" title="Mehr Platz">+ Platz</button>' +
      '<button type="button" class="pf" title="Mit dem Finger schreiben">✋ Finger: aus</button>' +
      '<button type="button" class="px" title="Alles löschen">Löschen</button>' +
      '</div>' +
      '<div class="pad-area"><canvas></canvas></div>' +
      '<div class="pad-hint">Mit dem Stift schreiben, mit dem Finger scrollen. „📏 Linie“: ziehen, waagerecht und senkrecht rasten ein. „➰ Lasso“: Geschriebenes einkreisen, dann im gestrichelten Rahmen verschieben. Alles wird auf diesem Gerät gespeichert.</div>';
    var canvas = wrap.querySelector('canvas');
    var area = wrap.querySelector('.pad-area');
    var bar = wrap.querySelector('.pad-bar');
    var delBtn = bar.querySelector('.pdel');
    var ctx = canvas.getContext('2d');
    var scale = 1, dpr = Math.max(1, Math.min(3, global.devicePixelRatio || 1));

    function snapshot() {
      history.push(JSON.stringify(data.strokes));
      if (history.length > 40) history.shift();
    }
    function layout() {
      var cw = area.clientWidth || 600;
      scale = cw / W;
      var ch = Math.round(data.h * scale);
      canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
      area.style.backgroundSize = (GRID * scale) + 'px ' + (GRID * scale) + 'px';
      redraw();
    }
    function redraw() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
      drawStrokes(ctx, data.strokes);
      ctx.save();
      ctx.setLineDash([8, 6]); ctx.lineWidth = 2;
      if (lasso && lasso.length > 1) {
        ctx.strokeStyle = '#0a7c78'; ctx.fillStyle = 'rgba(10,124,120,0.06)';
        ctx.beginPath(); ctx.moveTo(lasso[0][0], lasso[0][1]);
        lasso.forEach(function (p) { ctx.lineTo(p[0], p[1]); });
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      if (sel) {
        var b = sel.box;
        ctx.strokeStyle = '#0a7c78'; ctx.fillStyle = 'rgba(10,124,120,0.07)';
        ctx.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
        ctx.strokeRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
        ctx.setLineDash([]); ctx.fillStyle = '#0a7c78';
        ctx.font = 'bold 22px sans-serif'; ctx.fillText('✥', b[2] - 12, b[1] - 6);
      }
      ctx.restore();
    }
    var saveT = null;
    function save() {
      clearTimeout(saveT);
      saveT = setTimeout(function () { data.t = Date.now(); put(key, data); if (opts.onChange) opts.onChange(data); }, 300);
    }
    function setSel(s) {
      sel = s; delBtn.hidden = !s; redraw();
    }
    function boxOf(strokes) {
      var b = [Infinity, Infinity, -Infinity, -Infinity];
      strokes.forEach(function (s) {
        s.p.forEach(function (p) {
          b[0] = Math.min(b[0], p[0] - s.w / 2); b[1] = Math.min(b[1], p[1] - s.w / 2);
          b[2] = Math.max(b[2], p[0] + s.w / 2); b[3] = Math.max(b[3], p[1] + s.w / 2);
        });
      });
      var m = 10;
      return [b[0] - m, b[1] - m, b[2] + m, b[3] + m];
    }
    function inside(pt, poly) {
      var x = pt[0], y = pt[1], c = false;
      for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
        if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
      }
      return c;
    }
    function inBox(p, b) { return p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3]; }

    // Zeichnen mit Pointer Events
    var cur = null;
    function pos(e) {
      var r = canvas.getBoundingClientRect();
      return [Math.round((e.clientX - r.left) / scale * 10) / 10, Math.round((e.clientY - r.top) / scale * 10) / 10];
    }
    canvas.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch' && !finger) return;
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* */ }
      var p0 = pos(e);
      if (tool === 'lasso') {
        if (sel && inBox(p0, sel.box)) { snapshot(); moving = p0; return; }
        setSel(null); lasso = [p0]; return;
      }
      if (sel) setSel(null);
      snapshot();
      cur = tool === 'line' ? { c: color, w: 3, e: 0, p: [p0, p0.slice()], l: 1 } :
        { c: color, w: tool === 'eraser' ? 28 : 3, e: tool === 'eraser' ? 1 : 0, p: [p0] };
      data.strokes.push(cur); redraw();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (moving) {
        e.preventDefault();
        var q = pos(e), dx = q[0] - moving[0], dy = q[1] - moving[1];
        moving = q;
        sel.strokes.forEach(function (s) { s.p.forEach(function (p) { p[0] += dx; p[1] += dy; }); });
        sel.box = [sel.box[0] + dx, sel.box[1] + dy, sel.box[2] + dx, sel.box[3] + dy];
        redraw(); return;
      }
      if (lasso) { e.preventDefault(); lasso.push(pos(e)); redraw(); return; }
      if (!cur) return;
      e.preventDefault();
      if (cur.l) {
        var a = cur.p[0], b = pos(e), ddx = b[0] - a[0], ddy = b[1] - a[1];
        var ang = Math.abs(Math.atan2(ddy, ddx) * 180 / Math.PI);
        if (ang < 6 || ang > 174) b[1] = a[1];
        else if (Math.abs(ang - 90) < 6) b[0] = a[0];
        cur.p[1] = b; redraw(); return;
      }
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      (evs.length ? evs : [e]).forEach(function (ev) { cur.p.push(pos(ev)); });
      redraw();
    });
    function end() {
      if (moving) {
        moving = null;
        // Rahmen bleibt im sichtbaren Bereich nach oben/links nicht negativ
        save(); redraw(); return;
      }
      if (lasso) {
        var poly = lasso; lasso = null;
        if (poly.length > 2) {
          var hit = data.strokes.filter(function (s) {
            var n = s.p.filter(function (p) { return inside(p, poly); }).length;
            return n > 0 && n >= s.p.length / 2;
          });
          setSel(hit.length ? { strokes: hit, box: boxOf(hit) } : null);
        } else redraw();
        return;
      }
      if (cur) { cur = null; save(); }
    }
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    // iPad: Stift soll nicht scrollen, Finger schon
    function blockStylus(e) {
      for (var i = 0; i < e.touches.length; i++) {
        if (e.touches[i].touchType === 'stylus' || finger) { e.preventDefault(); return; }
      }
    }
    canvas.addEventListener('touchstart', blockStylus, { passive: false });
    canvas.addEventListener('touchmove', blockStylus, { passive: false });

    function markTools() {
      bar.querySelectorAll('.pt').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-t') === tool); });
      bar.querySelectorAll('.pc').forEach(function (x) { x.classList.toggle('on', (tool === 'pen' || tool === 'line') && x.getAttribute('data-c') === color); });
      canvas.style.cursor = tool === 'lasso' ? 'pointer' : 'crosshair';
    }
    // Werkzeugleiste
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.classList.contains('pc')) {
        color = b.getAttribute('data-c');
        if (tool !== 'line') tool = 'pen';
        if (sel) {
          snapshot();
          sel.strokes.forEach(function (s) { if (!s.e) s.c = color; });
          save();
        }
        setSel(null); markTools();
      } else if (b.classList.contains('pt')) {
        var t = b.getAttribute('data-t');
        tool = tool === t ? 'pen' : t;
        if (tool !== 'lasso') setSel(null);
        markTools();
      } else if (b.classList.contains('pdel')) {
        if (!sel) return;
        snapshot();
        data.strokes = data.strokes.filter(function (s) { return sel.strokes.indexOf(s) < 0; });
        setSel(null); save();
      } else if (b.classList.contains('pu')) {
        if (!history.length) return;
        data.strokes = JSON.parse(history.pop());
        setSel(null); save();
      } else if (b.classList.contains('pp')) {
        data.h = Math.min(MAX_H, data.h + ADD_H); layout(); save();
      } else if (b.classList.contains('pf')) {
        finger = !finger;
        b.textContent = finger ? '✋ Finger: an' : '✋ Finger: aus';
        b.classList.toggle('on', finger);
        canvas.style.touchAction = finger ? 'none' : '';
      } else if (b.classList.contains('px')) {
        if (b.getAttribute('data-sure')) {
          snapshot();
          data.strokes = []; data.h = START_H; setSel(null); layout(); save();
          b.removeAttribute('data-sure'); b.textContent = 'Löschen';
        } else {
          b.setAttribute('data-sure', '1'); b.textContent = 'Wirklich löschen?';
          setTimeout(function () { b.removeAttribute('data-sure'); b.textContent = 'Löschen'; }, 3000);
        }
      }
    });

    get(key).then(function (d) { if (d && d.strokes) { data = d; } layout(); });
    if (global.ResizeObserver) {
      var lastW = 0;
      new ResizeObserver(function () { var w = area.clientWidth; if (w && w !== lastW) { lastW = w; layout(); } }).observe(area);
    } else {
      global.addEventListener('resize', layout);
    }
    setTimeout(layout, 0);
    return wrap;
  }

  function hasNotes(key) {
    return get(key).then(function (d) { return !!(d && d.strokes && d.strokes.some(function (s) { return !s.e; })); });
  }

  /* ---------- PDF-Export ---------- */
  var libP = null;
  function loadLib() {
    if (global.PDFLib) return Promise.resolve(global.PDFLib);
    if (libP) return libP;
    libP = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'vendor/pdf-lib/pdf-lib.min.js';
      s.onload = function () { res(global.PDFLib); };
      s.onerror = function () { libP = null; rej(new Error('pdf-lib')); };
      document.head.appendChild(s);
    });
    return libP;
  }
  function clean(t) {
    return String(t || '')
      .replace(/<[^>]+>/g, '')
      .replace(/ˣ/g, '^x').replace(/[′’]/g, "'").replace(/[−–—]/g, '-').replace(/→/g, '->').replace(/≈/g, '~')
      .replace(/[„“”]/g, '"').replace(/…/g, '...').replace(/[^\x20-\xFF]/g, '').replace(/\s+/g, ' ').trim();
  }
  function wrapText(text, font, size, maxW) {
    var words = text.split(' '), lines = [], line = '';
    words.forEach(function (w) {
      var t = line ? line + ' ' + w : w;
      if (font.widthOfTextAtSize(t, size) > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    if (line) lines.push(line);
    return lines;
  }

  /* meta: { title, filename, summary: [strings], items: [{ key, room, task }] } */
  function exportPdf(meta) {
    return loadLib().then(function (PL) {
      return Promise.all(meta.items.map(function (it) { return get(it.key).then(function (d) { return { it: it, d: d }; }); }))
        .then(function (list) {
          list = list.filter(function (x) { return x.d && x.d.strokes && x.d.strokes.some(function (s) { return !s.e; }); });
          return PL.PDFDocument.create().then(function (doc) {
            return Promise.all([doc.embedFont(PL.StandardFonts.Helvetica), doc.embedFont(PL.StandardFonts.HelveticaBold)]).then(function (fonts) {
              var font = fonts[0], bold = fonts[1];
              var PW = 595.28, PH = 841.89, M = 40, CW = PW - 2 * M;
              var ink = PL.rgb(0.09, 0.15, 0.19), grey = PL.rgb(0.35, 0.42, 0.46), teal = PL.rgb(0.04, 0.49, 0.47);
              // Deckblatt
              var page = doc.addPage([PW, PH]);
              var y = PH - M - 10;
              page.drawText(clean(meta.title), { x: M, y: y, size: 24, font: bold, color: teal }); y -= 26;
              page.drawText('Meine Mitschrift', { x: M, y: y, size: 14, font: font, color: grey }); y -= 34;
              page.drawText('Name: ____________________________', { x: M, y: y, size: 12, font: font, color: ink });
              var d = new Date();
              page.drawText('Datum: ' + d.toLocaleDateString('de-DE'), { x: M + 300, y: y, size: 12, font: font, color: ink }); y -= 30;
              (meta.summary || []).forEach(function (s) {
                var isHead = s.charAt(0) === '#';
                var txt = clean(isHead ? s.slice(1) : s);
                wrapText(txt, isHead ? bold : font, isHead ? 13 : 11, CW).forEach(function (ln) {
                  if (y < M + 20) { page = doc.addPage([PW, PH]); y = PH - M; }
                  page.drawText(ln, { x: M, y: y, size: isHead ? 13 : 11, font: isHead ? bold : font, color: ink });
                  y -= isHead ? 18 : 15;
                });
                if (isHead) y -= 2;
              });
              if (!list.length) {
                y -= 10;
                page.drawText('Noch keine Notizen auf der Karofläche vorhanden.', { x: M, y: y, size: 11, font: font, color: grey });
              }
              // Notizen
              var embeds = [];
              list.forEach(function (x) {
                var h = usedHeight(x.d);
                var slice = Math.floor((PH - 2 * M - 40) * W / CW / GRID) * GRID;
                for (var y0 = 0; y0 < h; y0 += slice) {
                  embeds.push({ it: x.it, first: y0 === 0, png: renderPng(x.d, y0, Math.min(h, y0 + slice)), lh: Math.min(h, y0 + slice) - y0 });
                }
              });
              var chain = Promise.resolve();
              y = 0; page = null;
              embeds.forEach(function (em) {
                chain = chain.then(function () {
                  return doc.embedPng(em.png).then(function (img) {
                    var ih = em.lh * CW / W;
                    var need = ih + (em.first ? 40 : 6);
                    if (!page || y - need < M) { page = doc.addPage([PW, PH]); y = PH - M; }
                    if (em.first) {
                      page.drawText(clean(em.it.room), { x: M, y: y - 11, size: 10, font: font, color: grey });
                      var tl = wrapText(clean(em.it.task), bold, 13, CW)[0] || '';
                      page.drawText(tl, { x: M, y: y - 27, size: 13, font: bold, color: ink });
                      y -= 36;
                    }
                    page.drawImage(img, { x: M, y: y - ih, width: CW, height: ih });
                    page.drawRectangle({ x: M, y: y - ih, width: CW, height: ih, borderColor: PL.rgb(0.75, 0.8, 0.84), borderWidth: 0.6 });
                    y -= ih + 14;
                  });
                });
              });
              return chain.then(function () { return doc.save(); });
            });
          });
        });
    }).then(function (bytes) {
      var blob = new Blob([bytes], { type: 'application/pdf' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = meta.filename || 'Mitschrift.pdf';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 20000);
      return true;
    });
  }

  global.Notes = { pad: pad, hasNotes: hasNotes, exportPdf: exportPdf, _get: get };
})(window);
