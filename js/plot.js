/* Einfache SVG-Funktionsgraphen (für Zuordnungsaufgaben und Wissenskästen) */
(function (global) {
  'use strict';
  var COLORS = ['#1565c0', '#e65100', '#2e7d32', '#6a1b9a'];

  function niceStep(range) {
    if (range <= 8) return 1;
    if (range <= 16) return 2;
    return 5;
  }

  function plot(spec) {
    var W = spec.width || 320, H = spec.height || 240;
    var v = spec.view, x0 = v[0], x1 = v[1], y0 = v[2], y1 = v[3];
    var pad = 4;
    function X(x) { return pad + (x - x0) / (x1 - x0) * (W - 2 * pad); }
    function Y(y) { return H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad); }
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" class="svgplot" role="img" aria-label="Funktionsgraph">');
    s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fff"/>');
    // Gitter
    var gx = 1, gy = (y1 - y0) > 12 ? 2 : 1;
    for (var gxv = Math.ceil(x0); gxv <= x1; gxv += gx)
      s.push('<line x1="' + X(gxv) + '" y1="' + Y(y0) + '" x2="' + X(gxv) + '" y2="' + Y(y1) + '" stroke="#e3e8ec" stroke-width="1"/>');
    for (var gyv = Math.ceil(y0 / gy) * gy; gyv <= y1; gyv += gy)
      s.push('<line x1="' + X(x0) + '" y1="' + Y(gyv) + '" x2="' + X(x1) + '" y2="' + Y(gyv) + '" stroke="#e3e8ec" stroke-width="1"/>');
    // Achsen
    s.push('<line x1="' + X(x0) + '" y1="' + Y(0) + '" x2="' + X(x1) + '" y2="' + Y(0) + '" stroke="#333" stroke-width="1.3"/>');
    s.push('<line x1="' + X(0) + '" y1="' + Y(y0) + '" x2="' + X(0) + '" y2="' + Y(y1) + '" stroke="#333" stroke-width="1.3"/>');
    s.push('<polygon points="' + (X(x1)) + ',' + Y(0) + ' ' + (X(x1) - 7) + ',' + (Y(0) - 4) + ' ' + (X(x1) - 7) + ',' + (Y(0) + 4) + '" fill="#333"/>');
    s.push('<polygon points="' + X(0) + ',' + Y(y1) + ' ' + (X(0) - 4) + ',' + (Y(y1) + 7) + ' ' + (X(0) + 4) + ',' + (Y(y1) + 7) + '" fill="#333"/>');
    s.push('<text x="' + (X(x1) - 10) + '" y="' + (Y(0) - 7) + '" class="ax">x</text>');
    s.push('<text x="' + (X(0) + 6) + '" y="' + (Y(y1) + 12) + '" class="ax">y</text>');
    // Beschriftung
    var sx = niceStep(x1 - x0), sy = niceStep(y1 - y0);
    for (var tx = Math.ceil(x0 / sx) * sx; tx < x1; tx += sx) {
      if (tx === 0) continue;
      s.push('<line x1="' + X(tx) + '" y1="' + (Y(0) - 3) + '" x2="' + X(tx) + '" y2="' + (Y(0) + 3) + '" stroke="#333"/>');
      s.push('<text x="' + X(tx) + '" y="' + (Y(0) + 14) + '" class="tick" text-anchor="middle">' + String(tx).replace('-', '−') + '</text>');
    }
    for (var ty = Math.ceil(y0 / sy) * sy; ty < y1; ty += sy) {
      if (ty === 0) continue;
      s.push('<line x1="' + (X(0) - 3) + '" y1="' + Y(ty) + '" x2="' + (X(0) + 3) + '" y2="' + Y(ty) + '" stroke="#333"/>');
      s.push('<text x="' + (X(0) - 6) + '" y="' + (Y(ty) + 4) + '" class="tick" text-anchor="end">' + String(ty).replace('-', '−') + '</text>');
    }
    // Asymptoten
    (spec.asym || []).forEach(function (a) {
      s.push('<line x1="' + X(x0) + '" y1="' + Y(a) + '" x2="' + X(x1) + '" y2="' + Y(a) + '" stroke="#c62828" stroke-width="1.4" stroke-dasharray="6 4"/>');
    });
    // Funktionen
    (spec.fns || []).forEach(function (fs, i) {
      var tree = MathParse.parse(fs);
      var d = '', pen = false, n = 400;
      for (var k = 0; k <= n; k++) {
        var x = x0 + (x1 - x0) * k / n, y = MathParse.evaluate(tree, x);
        if (!isFinite(y) || y > y1 + (y1 - y0) || y < y0 - (y1 - y0)) { pen = false; continue; }
        var yc = Math.max(y0 - 1, Math.min(y1 + 1, y));
        d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(yc).toFixed(1) + ' ';
        pen = true;
      }
      var col = spec.mono ? '#1565c0' : COLORS[i % COLORS.length];
      s.push('<clipPath id="c' + (plot.cid) + '"><rect x="0" y="0" width="' + W + '" height="' + H + '"/></clipPath>');
      s.push('<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.6" clip-path="url(#c' + (plot.cid++) + ')"/>');
      if (spec.labels && spec.labels[i]) {
        // Beschriftung am rechten oberen Kurvenende
        var lx = null;
        for (var kk = n; kk >= 0; kk--) {
          var xx = x0 + (x1 - x0) * kk / n, yy = MathParse.evaluate(tree, xx);
          if (yy < y1 - 0.4 && yy > y0 + 0.4) { lx = [xx, yy]; break; }
        }
        if (lx) s.push('<text x="' + Math.min(X(lx[0]) - 4, W - 60) + '" y="' + (Y(lx[1]) - 8) + '" class="flabel" fill="' + col + '" text-anchor="end">' + spec.labels[i] + '</text>');
      }
    });
    (spec.points || []).forEach(function (p) {
      s.push('<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4" fill="#111"/>');
      if (p[2]) s.push('<text x="' + (X(p[0]) + 7) + '" y="' + (Y(p[1]) + 15) + '" class="plabel">' + p[2] + '</text>');
    });
    if (spec.tag) s.push('<text x="10" y="24" class="gtag">' + spec.tag + '</text>');
    s.push('</svg>');
    return s.join('');
  }
  plot.cid = 0;
  global.Plot = plot;
})(window);
