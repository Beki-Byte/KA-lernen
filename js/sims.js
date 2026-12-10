/* ===========================================================
   Physik KA-Training – Interaktive Trainer
   =========================================================== */
(function () {
  'use strict';

  var SIMS = {};
  SIMS._cleanup = function () {};
  SIMS.renderFigures = function () {};

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function fmt(n, d) {
    if (d === undefined) d = 2;
    var f = Math.pow(10, d);
    return (Math.round(n * f) / f).toString().replace('.', ',');
  }
  function num(s) { return parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); }
  function closeTo(a, b) { return Math.abs(a - b) <= Math.max(0.011, Math.abs(b) * 0.02); }

  /* ---------- Generischer Zuordnungs-Trainer ---------- */
  function classifier(host, cfg) {
    var items = cfg.keepOrder ? cfg.items.slice() : shuffle(cfg.items);
    var idx = 0, score = 0;
    function show() {
      if (idx >= items.length) return finish();
      var it = items[idx], choices = it.choices || cfg.choices;
      host.innerHTML = '<div class="card fade-in" style="max-width:760px">' +
        (cfg.intro ? '<p class="muted small" style="margin-top:0">' + cfg.intro + '</p>' : '') +
        '<div class="quiz-progress"><span>' + (idx + 1) + ' von ' + items.length + '</span><span>✓ ' + score + '</span></div>' +
        '<div class="progress-bar" style="margin:0 0 14px"><span style="width:' + Math.round(idx / items.length * 100) + '%"></span></div>' +
        '<div class="cls-item">' + (it.label ? '<small>' + it.label + '</small>' : '') + it.t + '</div>' +
        '<p style="margin:0 0 8px;font-weight:600">' + (it.q || cfg.question) + '</p>' +
        '<div class="' + (cfg.long ? 'options' : 'choice-grid') + '">' + choices.map(function (c) {
          return '<button type="button" class="option" data-c="' + encodeURIComponent(c) + '">' + c + '</button>';
        }).join('') + '</div><div id="clsFb"></div></div>';
    }
    function finish() {
      host.innerHTML = '<div class="card fade-in" style="max-width:760px;text-align:center">' +
        '<div class="score-big">' + score + '/' + items.length + '</div>' +
        '<p style="font-size:1.05rem;margin-top:10px">' + (score === items.length ? 'Perfekt! 🏆' : score >= items.length * 0.7 ? 'Gut gemacht! 👍' : 'Schau dir die Erklärungen nochmal an. 💪') + '</p>' +
        '<button type="button" class="btn primary" data-restart>🔄 Nochmal</button></div>';
    }
    host.onclick = function (e) {
      if (e.target.closest('[data-restart]')) { classifier(host, cfg); return; }
      if (e.target.closest('[data-next]')) { idx++; show(); return; }
      var b = e.target.closest('.option');
      if (!b || b.disabled) return;
      var it = items[idx], chosen = decodeURIComponent(b.getAttribute('data-c')), ok = chosen === it.a;
      if (ok) score++;
      var bs = host.querySelectorAll('.option');
      for (var i = 0; i < bs.length; i++) {
        bs[i].disabled = true;
        if (decodeURIComponent(bs[i].getAttribute('data-c')) === it.a) bs[i].classList.add('correct');
      }
      if (!ok) b.classList.add('wrong');
      host.querySelector('#clsFb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ Richtig!' : '✗ Richtig wäre: ' + it.a) + '</b> ' + (it.e || '') + '</div>' +
        '<div class="quiz-nav"><button type="button" class="btn primary" data-next>' + (idx + 1 < items.length ? 'Weiter →' : 'Ergebnis') + '</button></div>';
    };
    show();
  }

  /* ---------- Generischer Rechen-Trainer ---------- */
  function numTrainer(host, gens, formulaHtml) {
    var score = 0, total = 0, cur;
    function show() {
      cur = pick(gens)();
      host.innerHTML = '<div class="card" style="max-width:700px">' +
        '<div class="quiz-progress"><span>Richtig: ' + score + ' / ' + total + '</span><span class="small">Komma oder Punkt erlaubt</span></div>' +
        (formulaHtml ? '<div class="formula" style="font-size:1rem">' + formulaHtml + '</div>' : '') +
        '<p class="quiz-q">' + cur.q + '</p>' +
        '<form class="answer-row" id="ntForm"><input type="text" inputmode="decimal" id="ntIn" placeholder="Ergebnis" autocomplete="off" aria-label="Ergebnis"> <b>' + cur.unit + '</b> <button class="btn primary" type="submit">Prüfen</button></form>' +
        '<details style="margin-top:10px"><summary class="btn small">💡 Tipp: welche Formel?</summary><p style="margin-top:8px">' + cur.tip + '</p></details>' +
        '<div id="ntFb"></div></div>';
      host.querySelector('#ntForm').onsubmit = function (e) {
        e.preventDefault();
        var v = num(host.querySelector('#ntIn').value);
        if (isNaN(v)) return;
        var ok = closeTo(v, cur.ans);
        total++; if (ok) score++;
        host.querySelector('#ntFb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ Richtig!' : '✗ Leider falsch. Richtig: ' + fmt(cur.ans, 3) + ' ' + cur.unit) + '</b><div class="calc">' + cur.sol + '</div></div>' +
          '<div class="quiz-nav"><button type="button" class="btn primary" id="ntNext">Nächste Aufgabe →</button></div>';
        host.querySelector('#ntForm button').disabled = true;
        host.querySelector('#ntNext').onclick = show;
      };
    }
    show();
  }

  /* ---------- 1) E-Lehre Rechentrainer ---------- */
  SIMS.erechnen = function (host) {
    numTrainer(host, [
      function () { var P = pick([60, 100, 460, 690, 900, 1150, 2000, 2300]), U = 230, I = P / U;
        return { q: 'Ein Gerät hat eine Leistung von <b>' + P + ' W</b> und wird an <b>' + U + ' V</b> betrieben. Berechne die Stromstärke.', unit: 'A', ans: I,
          tip: 'P = U · I → I = P / U', sol: 'I = P / U = ' + P + ' W / ' + U + ' V ≈ ' + fmt(I, 2) + ' A' }; },
      function () { var P = pick([6, 9, 11, 40, 60, 100, 1500, 2000]), t = pick([2, 5, 10, 100, 1000, 1500]), E = P * t / 1000;
        return { q: 'Eine Lampe mit <b>' + P + ' W</b> leuchtet <b>' + t + ' h</b>. Wie viel Energie wird umgewandelt (in kWh)?', unit: 'kWh', ans: E,
          tip: 'E = P · t, dabei P in kW (W durch 1000) und t in h', sol: 'P = ' + P + ' W = ' + fmt(P / 1000, 3) + ' kW\nE = P · t = ' + fmt(P / 1000, 3) + ' kW · ' + t + ' h = ' + fmt(E, 3) + ' kWh' }; },
      function () { var E = pick([9, 21, 51, 60, 120, 350]), pr = pick([0.32, 0.35, 0.40, 0.42]), K = E * pr;
        return { q: 'Es werden <b>' + E + ' kWh</b> umgewandelt. 1 kWh kostet <b>' + fmt(pr, 2) + ' €</b>. Wie hoch sind die „Stromkosten“?', unit: '€', ans: K,
          tip: 'Kosten = Energie in kWh · Preis pro kWh', sol: 'Kosten = ' + E + ' kWh · ' + fmt(pr, 2) + ' €/kWh = ' + fmt(K, 2) + ' €' }; },
      function () { var U = pick([4.5, 6, 9, 12, 230]), I = pick([0.1, 0.2, 0.5, 1, 2]), R = U / I;
        return { q: 'An einem Bauteil liegen <b>' + fmt(U, 1) + ' V</b>, es fließen <b>' + fmt(I, 1) + ' A</b>. Wie groß ist der Widerstand?', unit: 'Ω', ans: R,
          tip: 'R = U / I', sol: 'R = U / I = ' + fmt(U, 1) + ' V / ' + fmt(I, 1) + ' A = ' + fmt(R, 2) + ' Ω' }; },
      function () { var I = pick([0.2, 0.5, 1, 2, 3]), t = pick([10, 30, 60, 120]), Q = I * t;
        return { q: 'Durch einen Leiter fließt <b>' + t + ' s</b> lang ein Strom von <b>' + fmt(I, 1) + ' A</b>. Wie viel Ladung ist geflossen?', unit: 'C', ans: Q,
          tip: 'I = Q / t → Q = I · t', sol: 'Q = I · t = ' + fmt(I, 1) + ' A · ' + t + ' s = ' + fmt(Q, 1) + ' C' }; },
      function () { var U = pick([6, 8, 9, 12, 230]), n = pick([2, 3]);
        return { q: '<b>' + n + ' gleiche Lampen</b> sind <b>in Reihe</b> an <b>' + U + ' V</b> angeschlossen. Welche Spannung liegt an jeder Lampe?', unit: 'V', ans: U / n,
          tip: 'Reihe: U = U₁ + U₂ + … (teilt sich auf)', sol: 'U₁ = ' + U + ' V / ' + n + ' = ' + fmt(U / n, 2) + ' V' }; },
      function () { var U = pick([4.5, 6, 9, 12, 230]);
        return { q: '<b>3 gleiche Lampen</b> sind <b>parallel</b> an <b>' + fmt(U, 1) + ' V</b> angeschlossen. Welche Spannung liegt an jeder Lampe?', unit: 'V', ans: U,
          tip: 'Parallel: Die Spannung ist überall gleich', sol: 'Parallel: U₁ = U₂ = U₃ = U = ' + fmt(U, 1) + ' V' }; },
      function () { var I1 = pick([0.2, 0.5, 1, 1.5]), I2 = pick([0.3, 1, 2, 2.5]);
        return { q: 'Parallelschaltung: Durch Lampe 1 fließen <b>' + fmt(I1, 1) + ' A</b>, durch Lampe 2 <b>' + fmt(I2, 1) + ' A</b>. Wie groß ist der Gesamtstrom?', unit: 'A', ans: I1 + I2,
          tip: 'Parallel: I = I₁ + I₂', sol: 'I = ' + fmt(I1, 1) + ' A + ' + fmt(I2, 1) + ' A = ' + fmt(I1 + I2, 1) + ' A' }; },
      function () { var E = pick([9, 60, 2.5, 0.5]);
        return { q: 'Rechne <b>' + fmt(E, 1) + ' kWh</b> in <b>kJ</b> um.', unit: 'kJ', ans: E * 3600,
          tip: '1 kWh = 1000 W · 3600 s = 3 600 000 J = 3600 kJ', sol: fmt(E, 1) + ' kWh · 3600 kJ/kWh = ' + fmt(E * 3600, 0) + ' kJ' }; }
    ], 'I = Q / t &nbsp;·&nbsp; R = U / I &nbsp;·&nbsp; P = U · I &nbsp;·&nbsp; E = P · t');
  };

  /* ---------- 2) Trafo Rechentrainer ---------- */
  SIMS.trafo = function (host) {
    function pair() {
      var p = pick([[1200, 300], [2000, 50], [500, 1000], [200, 10000], [600, 30], [1000, 250], [400, 1600], [920, 20], [300, 1200]]);
      return { np: p[0], ns: p[1] };
    }
    numTrainer(host, [
      function () { var w = pair(), up = pick([12, 24, 36, 230, 400]), us = up * w.ns / w.np;
        return { q: 'Transformator: n<sub>P</sub> = <b>' + w.np + '</b>, n<sub>S</sub> = <b>' + w.ns + '</b>, U<sub>P</sub> = <b>' + up + ' V</b>. Berechne U<sub>S</sub> (unbelastet).', unit: 'V', ans: us,
          tip: 'U<sub>P</sub>/U<sub>S</sub> = n<sub>P</sub>/n<sub>S</sub> → U<sub>S</sub> = U<sub>P</sub> · n<sub>S</sub> / n<sub>P</sub>', sol: 'U_S = U_P · n_S / n_P = ' + up + ' V · ' + w.ns + ' / ' + w.np + ' = ' + fmt(us, 2) + ' V' }; },
      function () { var w = pair(), up = pick([230, 400, 12]), us = up * w.ns / w.np;
        return { q: 'n<sub>P</sub> = <b>' + w.np + '</b>, U<sub>P</sub> = <b>' + up + ' V</b>, U<sub>S</sub> = <b>' + fmt(us, 2) + ' V</b>. Wie viele Windungen hat die Sekundärspule?', unit: 'Windungen', ans: w.ns,
          tip: 'n<sub>S</sub> = n<sub>P</sub> · U<sub>S</sub> / U<sub>P</sub>', sol: 'n_S = n_P · U_S / U_P = ' + w.np + ' · ' + fmt(us, 2) + ' V / ' + up + ' V = ' + w.ns }; },
      function () { var w = pair(), ip = pick([0.1, 0.2, 0.5, 1, 2]), is = ip * w.np / w.ns;
        return { q: 'Belasteter Trafo: n<sub>P</sub> = <b>' + w.np + '</b>, n<sub>S</sub> = <b>' + w.ns + '</b>, I<sub>P</sub> = <b>' + fmt(ip, 1) + ' A</b>. Berechne I<sub>S</sub>.', unit: 'A', ans: is,
          tip: 'Strom <b>umgekehrt</b>: I<sub>P</sub>/I<sub>S</sub> = n<sub>S</sub>/n<sub>P</sub> → I<sub>S</sub> = I<sub>P</sub> · n<sub>P</sub> / n<sub>S</sub>', sol: 'I_S = I_P · n_P / n_S = ' + fmt(ip, 1) + ' A · ' + w.np + ' / ' + w.ns + ' = ' + fmt(is, 3) + ' A' }; },
      function () { var w = pair(), is = pick([0.5, 1, 2, 5, 10]), ip = is * w.ns / w.np;
        return { q: 'Belasteter Trafo: n<sub>P</sub> = <b>' + w.np + '</b>, n<sub>S</sub> = <b>' + w.ns + '</b>, I<sub>S</sub> = <b>' + fmt(is, 1) + ' A</b>. Berechne I<sub>P</sub>.', unit: 'A', ans: ip,
          tip: 'I<sub>P</sub> = I<sub>S</sub> · n<sub>S</sub> / n<sub>P</sub>', sol: 'I_P = I_S · n_S / n_P = ' + fmt(is, 1) + ' A · ' + w.ns + ' / ' + w.np + ' = ' + fmt(ip, 3) + ' A' }; },
      function () { var us = pick([5, 6, 10, 12, 23, 46]), up = 230;
        return { q: 'Ein Netzteil macht aus <b>230 V</b> eine Sekundärspannung von <b>' + us + ' V</b>. Berechne das Verhältnis n<sub>P</sub> : n<sub>S</sub> (gib nur die Zahl vor dem „: 1“ ein).', unit: ': 1', ans: up / us,
          tip: 'n<sub>P</sub> : n<sub>S</sub> = U<sub>P</sub> : U<sub>S</sub>', sol: 'n_P : n_S = 230 V : ' + us + ' V = ' + fmt(up / us, 2) + ' : 1' }; },
      function () { var up = pick([55, 110, 230]), ip = pick([2, 4, 10, 800]), k = pick([10, 20, 160]), us = up * k, is = up * ip / us;
        return { q: 'Ideal: U<sub>P</sub> = <b>' + up + ' V</b>, I<sub>P</sub> = <b>' + ip + ' A</b>. Die Spannung wird auf <b>' + us + ' V</b> hochtransformiert. Wie groß ist I<sub>S</sub>?', unit: 'A', ans: is,
          tip: 'P<sub>P</sub> = P<sub>S</sub> → U<sub>P</sub>·I<sub>P</sub> = U<sub>S</sub>·I<sub>S</sub> → I<sub>S</sub> = U<sub>P</sub>·I<sub>P</sub> / U<sub>S</sub>', sol: 'I_S = U_P · I_P / U_S = ' + up + ' V · ' + ip + ' A / ' + us + ' V = ' + fmt(is, 3) + ' A' }; },
      function () { var P = pick([44000, 22000, 11000, 5500]), u1 = pick([55, 110]), k = pick([100, 160, 200]), u2 = u1 * k, i2 = P / u2;
        return { q: 'Ein Generator liefert <b>' + P / 1000 + ' kW</b> bei <b>' + u1 + ' V</b>. Die Spannung wird im Verhältnis <b>1 : ' + k + '</b> hochtransformiert. Wie groß ist die Stromstärke in der Fernleitung?', unit: 'A', ans: i2,
          tip: 'Erst U<sub>S</sub> = U<sub>P</sub> · ' + k + ', dann I = P / U', sol: 'U_S = ' + u1 + ' V · ' + k + ' = ' + u2 + ' V\nI = P / U = ' + P + ' W / ' + u2 + ' V = ' + fmt(i2, 3) + ' A' }; }
    ], 'U<sub>P</sub>/U<sub>S</sub> = n<sub>P</sub>/n<sub>S</sub> &nbsp;·&nbsp; I<sub>P</sub>/I<sub>S</sub> = n<sub>S</sub>/n<sub>P</sub> &nbsp;·&nbsp; U<sub>P</sub>·I<sub>P</sub> = U<sub>S</sub>·I<sub>S</sub>');
  };

  /* ---------- 3) Lorentzkraft-Trainer ---------- */
  var D = {
    R: { v: [1, 0, 0], name: 'nach rechts', sym: '→' }, L: { v: [-1, 0, 0], name: 'nach links', sym: '←' },
    U: { v: [0, 1, 0], name: 'nach oben', sym: '↑' }, Dn: { v: [0, -1, 0], name: 'nach unten', sym: '↓' },
    O: { v: [0, 0, 1], name: 'aus dem Blatt heraus', sym: '⊙' }, I: { v: [0, 0, -1], name: 'ins Blatt hinein', sym: '⊗' }
  };
  var KEYS = ['R', 'L', 'U', 'Dn', 'O', 'I'];
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function keyOf(vec) {
    for (var i = 0; i < KEYS.length; i++) { var k = D[KEYS[i]].v; if (k[0] === vec[0] && k[1] === vec[1] && k[2] === vec[2]) return KEYS[i]; }
    return 'none';
  }
  function arrow(x1, y1, x2, y2, cls, hcls) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = 9;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + cls + '"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - s * Math.cos(a - 0.45)) + ',' + (y2 - s * Math.sin(a - 0.45)) + ' ' + (x2 - s * Math.cos(a + 0.45)) + ',' + (y2 - s * Math.sin(a + 0.45)) + '" class="' + hcls + '"/>';
  }
  function lorentzSVG(bk, vk, electron) {
    var s = '<svg viewBox="0 0 240 240" class="svgc" role="img" aria-label="Magnetfeld und Teilchen">';
    if (bk === 'O' || bk === 'I') {
      for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) {
        var x = 28 + i * 46, y = 28 + j * 46;
        if (Math.abs(x - 120) < 30 && Math.abs(y - 120) < 30) continue;
        s += bk === 'O' ? '<circle cx="' + x + '" cy="' + y + '" r="4" class="lz-field"/>'
          : '<path d="M' + (x - 6) + ',' + (y - 6) + 'L' + (x + 6) + ',' + (y + 6) + 'M' + (x + 6) + ',' + (y - 6) + 'L' + (x - 6) + ',' + (y + 6) + '" class="lz-field" stroke-width="2.5"/>';
      }
    } else {
      var b = D[bk].v;
      for (var k = 0; k < 4; k++) {
        var off = 30 + k * 60;
        if (b[0] !== 0) { var y1 = off; s += arrow(b[0] > 0 ? 15 : 225, y1, b[0] > 0 ? 225 : 15, y1, 'lz-field', 'lz-field'); }
        else { var x1 = off; s += arrow(x1, b[1] > 0 ? 225 : 15, x1, b[1] > 0 ? 15 : 225, 'lz-field', 'lz-field'); }
      }
    }
    var v = D[vk].v;
    if (vk === 'O' || vk === 'I') {
      s += '<circle cx="120" cy="120" r="17" fill="none" class="lz-v"/>';
      s += vk === 'O' ? '<circle cx="120" cy="120" r="4" class="lz-vh"/>' : '<path d="M108,108L132,132M132,108L108,132" class="lz-v" stroke-width="3"/>';
      s += '<circle cx="146" cy="96" r="10" class="lz-p" fill="' + (electron ? '#3b82f6' : '#ef6c3a') + '"/><text x="146" y="101" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">' + (electron ? '−' : '+') + '</text>';
    } else {
      s += arrow(120, 120, 120 + v[0] * 70, 120 - v[1] * 70, 'lz-v', 'lz-vh');
      s += '<circle cx="120" cy="120" r="11" class="lz-p" fill="' + (electron ? '#3b82f6' : '#ef6c3a') + '"/><text x="120" y="125" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">' + (electron ? '−' : '+') + '</text>';
    }
    return s + '</svg>';
  }
  SIMS.lorentz = function (host) {
    var score = 0, total = 0;
    function round() {
      var bk = pick(KEYS), vk, electron = Math.random() < 0.55;
      if (Math.random() < 0.12) vk = Math.random() < 0.5 ? bk : keyOf(D[bk].v.map(function (x) { return -x; }));
      else { do { vk = pick(KEYS); } while (keyOf(cross(D[vk].v, D[bk].v)) === 'none'); }
      var c = cross(D[vk].v, D[bk].v);
      if (electron) c = c.map(function (x) { return -x; });
      var fk = keyOf(c);
      var opts = ['U', 'Dn', 'L', 'R', 'O', 'I', 'none'];
      host.innerHTML = '<div class="sim split"><div><div class="sim-stage lz-stage">' + lorentzSVG(bk, vk, electron) + '</div>' +
        '<p class="small" style="margin-top:8px"><b>Feld:</b> ' + D[bk].sym + ' ' + D[bk].name + ' · <b>Bewegung</b> (grün): ' + D[vk].sym + ' ' + D[vk].name + ' · <b>Teilchen:</b> ' + (electron ? '🔵 Elektron (−)' : '🟠 Proton (+)') + '</p></div>' +
        '<div class="card"><div class="quiz-progress"><span>Richtig: ' + score + ' / ' + total + '</span></div>' +
        '<p class="quiz-q">In welche Richtung wirkt die <b>Lorentzkraft</b>?</p>' +
        '<div class="dir-grid">' + opts.map(function (k) {
          return '<button type="button" class="option" data-k="' + k + '">' + (k === 'none' ? '✋ keine Kraft' : D[k].sym + ' ' + D[k].name.replace('nach ', '').replace(' heraus', '').replace(' hinein', '')) + '</button>';
        }).join('') + '</div><div id="lzFb"></div></div></div>';
      host.onclick = function (e) {
        if (e.target.closest('[data-next]')) { round(); return; }
        var b = e.target.closest('[data-k]'); if (!b || b.disabled) return;
        var ok = b.getAttribute('data-k') === fk;
        total++; if (ok) score++;
        var bs = host.querySelectorAll('[data-k]');
        for (var i = 0; i < bs.length; i++) { bs[i].disabled = true; if (bs[i].getAttribute('data-k') === fk) bs[i].classList.add('correct'); }
        if (!ok) b.classList.add('wrong');
        var expl = fk === 'none'
          ? 'Die Bewegung ist <b>parallel</b> zu den Feldlinien → es wirkt <b>keine</b> Lorentzkraft.'
          : (electron ? '<b>Elektron → linke Hand.</b> ' : '<b>Proton → rechte Hand.</b> ') +
            'Daumen ' + D[vk].sym + ' (' + D[vk].name + '), Zeigefinger ' + D[bk].sym + ' (Feld ' + D[bk].name + ') → Mittelfinger zeigt ' + D[fk].sym + ' <b>' + D[fk].name + '</b>.';
        host.querySelector('#lzFb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ Richtig!' : '✗ Leider falsch.') + '</b> ' + expl + '</div>' +
          '<div class="quiz-nav"><button type="button" class="btn primary" data-next>Nächste Aufgabe →</button></div>';
      };
    }
    round();
  };

  /* ---------- 4) Induktion ja/nein ---------- */
  SIMS.induktion = function (host) {
    classifier(host, {
      choices: ['Ja, Spannung', 'Nein, keine Spannung'],
      question: 'Wird in der Spule eine Spannung induziert?',
      intro: 'Grundregel: Nur wenn sich das Magnetfeld in der Spule ändert, wird eine Spannung induziert.',
      items: [
        { t: 'Ein Stabmagnet wird in die Spule hineingeschoben.', a: 'Ja, Spannung', e: 'Das Magnetfeld in der Spule wird stärker.' },
        { t: 'Ein Stabmagnet liegt ruhig in der Spule.', a: 'Nein, keine Spannung', e: 'Konstantes Magnetfeld → keine Änderung.' },
        { t: 'Der Magnet bleibt liegen, die Spule wird über den Magneten gezogen.', a: 'Ja, Spannung', e: 'Es kommt nur auf die relative Bewegung an.' },
        { t: 'Magnet und Spule bewegen sich gleich schnell in dieselbe Richtung.', a: 'Nein, keine Spannung', e: 'Keine Relativbewegung → das Feld in der Spule ändert sich nicht.' },
        { t: 'Der Strom im Elektromagneten vor der Spule wird eingeschaltet.', a: 'Ja, Spannung', e: 'Das Magnetfeld baut sich auf (Änderung).' },
        { t: 'Durch den Elektromagneten fließt seit Minuten ein konstanter Gleichstrom.', a: 'Nein, keine Spannung', e: 'Konstantes Feld → keine Induktion. Deshalb funktioniert ein Trafo nicht mit Gleichspannung.' },
        { t: 'Der Strom im Elektromagneten wird ausgeschaltet.', a: 'Ja, Spannung', e: 'Das Feld bricht zusammen → Spannung mit umgekehrtem Vorzeichen.' },
        { t: 'An die Primärspule eines Trafos wird Wechselspannung angelegt (Sekundärspule betrachtet).', a: 'Ja, Spannung', e: 'Das Feld ändert sich ständig → Wechselspannung wird induziert.' },
        { t: 'Der Eisenkern wird aus der stromdurchflossenen Spule herausgezogen (Nachbarspule betrachtet).', a: 'Ja, Spannung', e: 'Das Magnetfeld wird schwächer → Änderung.' },
        { t: 'Eine Spule bewegt sich gleichmäßig durch ein homogenes Magnetfeld und ist gerade komplett im Feld.', a: 'Nein, keine Spannung', e: 'Ganz im Feld ändert sich nichts → 0 V. Nur beim Ein- und Austreten gibt es Spannung.' },
        { t: 'Eine Spule dreht sich im Magnetfeld eines Generators.', a: 'Ja, Spannung', e: 'Durch das Drehen ändert sich das Feld in der Spule ständig → Wechselspannung.' },
        { t: 'Die Membran eines Mikrofons schwingt, die Spule bewegt sich im Feld des Dauermagneten.', a: 'Ja, Spannung', e: 'Bewegung → Feldänderung → Wechselspannung im Takt des Schalls.' }
      ]
    });
  };

  /* ---------- 5) Motor & Generator Begriffe ---------- */
  SIMS.motorgen = function (host) {
    classifier(host, {
      long: true,
      question: 'Was ist richtig?',
      items: [
        { t: 'Kommutator', a: 'Polt den Strom nach jeder halben Umdrehung um', choices: shuffle(['Polt den Strom nach jeder halben Umdrehung um', 'Feststehender Magnet', 'Sich drehender Elektromagnet', 'Verbindet Primär- und Sekundärspule']), e: 'Zwei leitende Halbringe. Ohne ihn würde der Rotor nach einer halben Drehung stehen bleiben (hin und her pendeln).' },
        { t: 'Stator', a: 'Feststehender Magnet', choices: shuffle(['Feststehender Magnet', 'Sich drehender Elektromagnet', 'Polt den Strom um', 'Schleifkontakt']), e: 'Dauer- oder Elektromagnet, der sich nicht bewegt.' },
        { t: 'Rotor', a: 'Sich drehender Elektromagnet', choices: shuffle(['Sich drehender Elektromagnet', 'Feststehender Magnet', 'Eisenkern des Trafos', 'Polwender']), e: 'Spule auf der Achse.' },
        { t: 'Elektromotor', a: 'Elektrische → mechanische Energie (Lorentzkraft)', choices: shuffle(['Elektrische → mechanische Energie (Lorentzkraft)', 'Mechanische → elektrische Energie (Induktion)', 'Wechselspannung → Gleichspannung', 'Spannung hoch, Strom runter']), e: 'Prinzip: Lorentzkraft auf den stromdurchflossenen Leiter.' },
        { t: 'Generator', a: 'Mechanische → elektrische Energie (Induktion)', choices: shuffle(['Mechanische → elektrische Energie (Induktion)', 'Elektrische → mechanische Energie (Lorentzkraft)', 'Erhöht die Spannung', 'Speichert Energie']), e: 'Der Generator ist ein umgekehrter Elektromotor.' },
        { t: 'Wechselstromgenerator (mit Schleifringen)', a: 'Spannung wechselt zwischen + und − (Sinus)', choices: shuffle(['Spannung wechselt zwischen + und − (Sinus)', 'Spannung bleibt immer positiv („Hügel“)', 'Spannung ist konstant', 'Keine Spannung']), e: 'Die Spule dreht sich, das Feld in ihr ändert sich ständig, auch die Richtung.' },
        { t: 'Gleichstromgenerator (mit Kommutator)', a: 'Spannung bleibt immer positiv („Hügel“)', choices: shuffle(['Spannung bleibt immer positiv („Hügel“)', 'Spannung wechselt zwischen + und − (Sinus)', 'Spannung ist 0', 'Spannung steigt immer weiter']), e: 'Der Kommutator polt nach jeder halben Umdrehung um → pulsierende Gleichspannung.' },
        { t: 'Motor mit Dauermagnet: Die Stromrichtung wird umgekehrt.', a: 'Der Motor dreht sich andersherum', choices: shuffle(['Der Motor dreht sich andersherum', 'Die Drehrichtung bleibt gleich', 'Der Motor bleibt stehen', 'Der Motor dreht doppelt so schnell']), e: 'Nur der Rotor polt sich um, der Stator bleibt → umgekehrte Drehrichtung.' },
        { t: 'Hauptschlussmotor: Die Stromrichtung wird umgekehrt.', a: 'Die Drehrichtung bleibt gleich', choices: shuffle(['Die Drehrichtung bleibt gleich', 'Der Motor dreht sich andersherum', 'Der Motor bleibt stehen', 'Der Motor überhitzt']), e: 'Stator und Rotor polen sich beide um → gleiche Drehrichtung (läuft auch mit Wechselstrom).' },
        { t: 'Mikrofon', a: 'Funktioniert wie ein Generator', choices: shuffle(['Funktioniert wie ein Generator', 'Funktioniert wie ein Motor', 'Funktioniert wie ein Trafo', 'Funktioniert wie ein Elektroskop']), e: 'Schall → Bewegung der Spule → Induktion.' },
        { t: 'Lautsprecher', a: 'Funktioniert wie ein Motor', choices: shuffle(['Funktioniert wie ein Motor', 'Funktioniert wie ein Generator', 'Funktioniert wie eine Sicherung', 'Funktioniert wie ein Trafo']), e: 'Strom in der Spule → Lorentzkraft → Membran schwingt.' }
      ]
    });
  };

  window.SIMS = SIMS;
})();
