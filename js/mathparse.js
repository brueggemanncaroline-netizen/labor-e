/* Kleiner Termparser für Schülereingaben
 * - erlaubt implizite Multiplikation (5e^x, 2x, 3(x+1))
 * - e ist die eulersche Zahl, x und t sind Variablen
 * - Exponent ohne Klammer: e^2x wird als e^(2x) gelesen, e^-x als e^(-x)
 * - Dezimalkomma wird akzeptiert
 */
(function (global) {
  'use strict';

  function normalize(s) {
    s = String(s || '');
    // nur den Teil hinter dem letzten "=" werten (z. B. "f'(x) = 5e^x")
    if (s.indexOf('=') >= 0) s = s.slice(s.lastIndexOf('=') + 1);
    return s
      .replace(/[·×∙⋅*]/g, '*')
      .replace(/[−–—]/g, '-')
      .replace(/[÷:]/g, '/')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/ℯ/g, 'e')
      .replace(/(\d),(\d)/g, '$1.$2')
      .replace(/\s+/g, '')
      .toLowerCase();
  }

  var FUNCS = ['exp', 'ln', 'sqrt'];
  var VARS = ['x', 't', 's'];

  function tokenize(s) {
    var tokens = [], i = 0;
    while (i < s.length) {
      var c = s[i];
      if (/[0-9.]/.test(c)) {
        var j = i;
        while (j < s.length && /[0-9.]/.test(s[j])) j++;
        var numStr = s.slice(i, j);
        if ((numStr.match(/\./g) || []).length > 1) throw new Error('Zahl „' + numStr + '“ verstehe ich nicht.');
        tokens.push({ t: 'num', v: parseFloat(numStr) });
        i = j; continue;
      }
      if (/[a-z]/.test(c)) {
        var matched = false;
        for (var k = 0; k < FUNCS.length; k++) {
          if (s.substr(i, FUNCS[k].length) === FUNCS[k]) {
            tokens.push({ t: 'fn', v: FUNCS[k] }); i += FUNCS[k].length; matched = true; break;
          }
        }
        if (matched) continue;
        if (c === 'e') { tokens.push({ t: 'e' }); i++; continue; }
        if (VARS.indexOf(c) >= 0) { tokens.push({ t: 'var', v: c }); i++; continue; }
        throw new Error('Das Zeichen „' + c + '“ kenne ich nicht. Erlaubt sind x, e, Zahlen und + − · / ^ ( ).');
      }
      if ('+-*/^()'.indexOf(c) >= 0) { tokens.push({ t: c }); i++; continue; }
      throw new Error('Das Zeichen „' + c + '“ kenne ich nicht.');
    }
    return tokens;
  }

  function Parser(tokens) { this.tk = tokens; this.p = 0; }
  Parser.prototype.peek = function () { return this.tk[this.p]; };
  Parser.prototype.next = function () { return this.tk[this.p++]; };
  Parser.prototype.expect = function (t) {
    var n = this.next();
    if (!n || n.t !== t) throw new Error(t === ')' ? 'Es fehlt eine schließende Klammer „)“.' : 'Unerwartetes Ende der Eingabe.');
    return n;
  };
  function startsFactor(tok) {
    return tok && (tok.t === 'num' || tok.t === 'var' || tok.t === 'e' || tok.t === '(' || tok.t === 'fn');
  }
  Parser.prototype.parseExpr = function () {
    var node = this.parseTerm();
    while (this.peek() && (this.peek().t === '+' || this.peek().t === '-')) {
      var op = this.next().t;
      node = { k: 'bin', op: op, a: node, b: this.parseTerm() };
    }
    return node;
  };
  Parser.prototype.parseTerm = function () {
    var node = this.parseUnary();
    for (;;) {
      var tok = this.peek();
      if (tok && (tok.t === '*' || tok.t === '/')) {
        this.next();
        node = { k: 'bin', op: tok.t, a: node, b: this.parseUnary() };
      } else if (startsFactor(tok)) {
        node = { k: 'bin', op: '*', a: node, b: this.parsePower(), implicit: true };
      } else break;
    }
    return node;
  };
  Parser.prototype.parseUnary = function () {
    var tok = this.peek();
    if (tok && tok.t === '-') { this.next(); return { k: 'neg', a: this.parseUnary() }; }
    if (tok && tok.t === '+') { this.next(); return this.parseUnary(); }
    return this.parsePower();
  };
  Parser.prototype.parsePower = function () {
    var base = this.parsePrimary();
    if (this.peek() && this.peek().t === '^') {
      this.next();
      return { k: 'pow', a: base, b: this.parseExponent(base.k === 'e') };
    }
    return base;
  };
  // Exponent: (…) oder ein "Monom" wie 2x, -0.5x, x
  // Nur bei e^… gilt die Monom-Regel (e^2x = e^(2x)); bei x^2e^x ist der Exponent nur die 2.
  Parser.prototype.parseExponent = function (isE) {
    var tok = this.peek();
    if (!tok) throw new Error('Nach „^“ fehlt der Exponent.');
    if (tok.t === '-') { this.next(); return { k: 'neg', a: this.parseExponent(isE) }; }
    if (tok.t === '+') { this.next(); return this.parseExponent(isE); }
    if (tok.t === '(') return this.parsePrimary();
    var node = this.parsePrimary();
    if (!isE) return node;
    // implizite Faktoren (2x, 0.5t) gehören noch zum Exponenten, ein weiteres e nicht
    while (this.peek() && this.peek().t === 'var' && node.k !== 'var') {
      node = { k: 'bin', op: '*', a: node, b: this.parsePrimary(), implicit: true };
    }
    if (this.peek() && this.peek().t === '^') {
      this.next();
      node = { k: 'pow', a: node, b: this.parseExponent(node.k === 'e') };
    }
    return node;
  };
  Parser.prototype.parsePrimary = function () {
    var tok = this.next();
    if (!tok) throw new Error('Die Eingabe ist unvollständig.');
    if (tok.t === 'num') return { k: 'num', v: tok.v };
    if (tok.t === 'var') return { k: 'var', v: tok.v };
    if (tok.t === 'e') return { k: 'e' };
    if (tok.t === '(') { var n = this.parseExpr(); this.expect(')'); return { k: 'par', a: n }; }
    if (tok.t === 'fn') {
      if (!this.peek() || this.peek().t !== '(') throw new Error('Nach „' + tok.v + '“ muss eine Klammer folgen.');
      this.next(); var arg = this.parseExpr(); this.expect(')');
      return { k: 'fn', f: tok.v, a: arg };
    }
    throw new Error('An der Stelle „' + tok.t + '“ fehlt eine Zahl oder Variable.');
  };

  function parse(str) {
    var s = normalize(str);
    if (!s) throw new Error('leer');
    var p = new Parser(tokenize(s));
    var node = p.parseExpr();
    if (p.p < p.tk.length) {
      var t = p.tk[p.p].t;
      throw new Error(t === ')' ? 'Da ist eine Klammer „)“ zu viel.' : 'Die Eingabe verstehe ich nicht ganz.');
    }
    return node;
  }

  function evaluate(n, v) {
    switch (n.k) {
      case 'num': return n.v;
      case 'var': return v;
      case 'e': return Math.E;
      case 'par': return evaluate(n.a, v);
      case 'neg': return -evaluate(n.a, v);
      case 'pow': return Math.pow(evaluate(n.a, v), evaluate(n.b, v));
      case 'fn':
        var a = evaluate(n.a, v);
        return n.f === 'exp' ? Math.exp(a) : n.f === 'ln' ? Math.log(a) : Math.sqrt(a);
      case 'bin':
        var x = evaluate(n.a, v), y = evaluate(n.b, v);
        return n.op === '+' ? x + y : n.op === '-' ? x - y : n.op === '*' ? x * y : x / y;
    }
    return NaN;
  }

  function fmtNum(v) { return String(v).replace('.', '{,}'); }
  function isNumLike(n) { return n.k === 'num' || (n.k === 'neg' && n.a.k === 'num'); }
  function strip(n) { return n.k === 'par' ? n.a : n; }

  function toTex(n) {
    switch (n.k) {
      case 'num': return fmtNum(n.v);
      case 'var': return n.v;
      case 'e': return 'e';
      case 'par': return '\\left(' + toTex(n.a) + '\\right)';
      case 'neg': return '-' + toTex(n.a);
      case 'fn':
        if (n.f === 'sqrt') return '\\sqrt{' + toTex(n.a) + '}';
        return '\\' + (n.f === 'exp' ? 'exp' : 'ln') + '\\left(' + toTex(n.a) + '\\right)';
      case 'pow':
        var base = toTex(n.a);
        if (n.a.k === 'bin' || n.a.k === 'neg') base = '\\left(' + base + '\\right)';
        return base + '^{' + toTex(strip(n.b)) + '}';
      case 'bin':
        if (n.op === '/') return '\\dfrac{' + toTex(strip(n.a)) + '}{' + toTex(strip(n.b)) + '}';
        var a = toTex(n.a), b = toTex(n.b);
        if (n.op === '*') {
          var needDot = isNumLike(n.b) || (n.b.k === 'pow' && n.b.a.k === 'num') || n.b.k === 'neg';
          if (n.a.k === 'bin' && (n.a.op === '+' || n.a.op === '-')) a = '\\left(' + a + '\\right)';
          if (n.b.k === 'bin' && (n.b.op === '+' || n.b.op === '-')) b = '\\left(' + b + '\\right)';
          if (n.b.k === 'neg') b = '\\left(' + b + '\\right)';
          return a + (needDot ? ' \\cdot ' : ' ') + b;
        }
        if (n.op === '-' && n.b.k === 'bin' && (n.b.op === '+' || n.b.op === '-')) b = '\\left(' + b + '\\right)';
        if (n.b.k === 'neg') b = '\\left(' + b + '\\right)';
        return a + ' ' + n.op + ' ' + b;
    }
    return '?';
  }

  var SAMPLE = [-1.37, -0.61, -0.2, 0.33, 0.71, 1.18, 1.53];

  function equivalent(a, b) {
    var ta = typeof a === 'string' ? parse(a) : a;
    var tb = typeof b === 'string' ? parse(b) : b;
    var valid = 0;
    for (var i = 0; i < SAMPLE.length; i++) {
      var va = evaluate(ta, SAMPLE[i]), vb = evaluate(tb, SAMPLE[i]);
      var fa = isFinite(va), fb = isFinite(vb);
      if (fa !== fb) return false;
      if (!fa) continue;
      valid++;
      if (Math.abs(va - vb) > 1e-6 * Math.max(1, Math.abs(va), Math.abs(vb))) return false;
    }
    return valid >= 3;
  }

  global.MathParse = { parse: parse, evaluate: evaluate, toTex: toTex, equivalent: equivalent, normalize: normalize };
})(typeof window !== 'undefined' ? window : globalThis);
