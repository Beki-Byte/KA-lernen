window.TOPICS = window.TOPICS || [];
(function () {
  var graph = '<figure class="figure svgc"><svg viewBox="0 0 320 120" style="max-width:380px" role="img" aria-label="Spannung beim Durchqueren eines Magnetfelds">' +
    '<line x1="20" y1="60" x2="310" y2="60" class="stroke" stroke-width="1.2"/><line x1="20" y1="8" x2="20" y2="112" class="stroke" stroke-width="1.2"/>' +
    '<text x="300" y="76" font-size="11">t</text><text x="25" y="16" font-size="11">U</text>' +
    '<path d="M20 60 H60 V25 H110 V60 H190 V95 H240 V60 H305" fill="none" stroke="#1d4fa0" stroke-width="3"/>' +
    '<text x="62" y="19" font-size="10">Eintritt</text><text x="125" y="54" font-size="10">ganz im Feld: 0 V</text><text x="192" y="110" font-size="10">Austritt</text>' +
    '</svg><figcaption>Spule wird mit konstanter Geschwindigkeit durch ein begrenztes Magnetfeld bewegt</figcaption></figure>';
  var sinus = '<figure class="figure svgc"><svg viewBox="0 0 320 120" style="max-width:380px" role="img" aria-label="Wechselspannung und Gleichspannung">' +
    '<line x1="20" y1="60" x2="310" y2="60" class="stroke" stroke-width="1.2"/><line x1="20" y1="8" x2="20" y2="112" class="stroke" stroke-width="1.2"/>' +
    '<path d="M20 60 C 45 0, 75 0, 100 60 S 155 120, 180 60 S 235 0, 260 60 S 290 110, 300 85" fill="none" stroke="#e08a00" stroke-width="3"/>' +
    '<line x1="20" y1="35" x2="300" y2="35" stroke="#1d4fa0" stroke-width="3" stroke-dasharray="7 4"/>' +
    '<text x="230" y="28" font-size="11" fill="#1d4fa0">DC (Gleichspannung)</text><text x="110" y="112" font-size="11" fill="#e08a00">AC (Wechselspannung)</text>' +
    '</svg></figure>';

  window.TOPICS.push({
    id: 'induktion',
    order: 3,
    title: 'Elektromagnetische Induktion',
    short: 'Induktion durch Bewegung und ohne Bewegung, Wechsel- und Gleichspannung',
    icon: '🌀',
    color: '#7a5af5',
    ytSearch: 'elektromagnetische Induktion einfach erklärt Spule Magnet',
    sims: [{ id: 'induktion', title: 'Spannung: ja oder nein?' }],

    learn: [
      {
        title: 'Die Grundregel',
        html: `
<div class="merke" style="font-size:1.05rem">Ändert sich das <b>Magnetfeld in einer Spule</b>, wird zwischen den Spulenenden eine <b>Spannung induziert</b>. Ist das Magnetfeld <b>konstant</b>, gibt es <b>keine</b> Induktionsspannung.</div>
<h3>1.1 Induktion durch Bewegung</h3>
<p><b>Versuch:</b> Ein Stabmagnet wird in einer Spule hin- und herbewegt.<br><b>Beobachtung:</b> Das Messgerät schlägt aus und zeigt eine Spannung an. Je nach Bewegungsrichtung ändert sich das <b>Vorzeichen</b>.<br><b>Erklärung:</b> Bewegen sich Magnet und Spule <b>relativ zueinander</b>, ändert sich das Magnetfeld in der Spule und eine Spannung wird induziert. Je <b>schneller</b> die Bewegung, desto größer die Spannung.</p>
<h3>1.2 Induktion ohne Bewegung</h3>
<p><b>Versuch:</b> Ein Elektromagnet steht vor einer Induktionsspule.<br><b>Beobachtung:</b> Beim <b>Anschalten</b> der Spannungsversorgung zeigt das Messgerät eine Spannung an. Beim <b>Ausschalten</b> wird erneut eine Spannung angezeigt, aber mit <b>umgekehrtem Vorzeichen</b>.<br><b>Erklärung:</b> Beim Ein- und Ausschalten baut sich das Magnetfeld auf bzw. ab, es <b>ändert</b> sich also → Spannung. Solange der Strom konstant fließt, ist das Feld konstant → <b>keine</b> Spannung.</p>`
      },
      {
        title: 'Wovon hängt die Induktionsspannung ab?',
        html: `
<div class="formula">Die Induktionsspannung ist umso größer, je …<small>1. <b>größer</b> die Änderung des Magnetfelds (stärkerer Magnet, Eisenkern) · 2. <b>schneller</b> die Änderung des Magnetfelds ist · 3. <b>mehr Windungen</b> die das Magnetfeld umgebende Spule hat</small></div>
<p class="note">Kurz: U<sub>ind</sub> ~ Windungszahl · Änderung des Magnetfelds / Zeit.</p>
<h3>Alle Möglichkeiten, eine Spannung zu induzieren</h3>
<ul>
<li>Magnet in die Spule hinein- oder herausbewegen (oder die Spule über den Magneten)</li>
<li>Magnet oder Spule <b>drehen</b> (Generator)</li>
<li>Elektromagnet <b>ein- oder ausschalten</b></li>
<li><b>Stromstärke</b> im Elektromagneten verändern</li>
<li><b>Wechselspannung</b> an die Feldspule anlegen (Trafo)</li>
<li><b>Eisenkern</b> hineinschieben oder herausziehen</li>
<li>Spulen gegeneinander <b>bewegen</b></li>
</ul>
<div class="warn">Magnet <b>ruht</b> in der Spule oder konstanter Gleichstrom → <b>keine</b> Spannung! Auch wenn Magnet und Spule <b>gleich schnell in dieselbe Richtung</b> fahren, entsteht keine Spannung (keine Relativbewegung).</div>`
      },
      {
        title: 'Spule durch ein Magnetfeld',
        html: `
${graph}
<ul>
<li><b>Eintritt</b>: Das Magnetfeld in der Spule nimmt zu → Spannung (z. B. positiv). Bei konstanter Geschwindigkeit ist sie konstant.</li>
<li><b>Ganz im Feld</b> (homogen): keine Änderung → <b>0 V</b>.</li>
<li><b>Austritt</b>: Das Feld nimmt ab → Spannung mit <b>umgekehrtem Vorzeichen</b>.</li>
<li><b>Schneller</b> bewegen → Spannung <b>größer</b>, die Abschnitte werden <b>kürzer</b>.</li>
<li>Ist die <b>Spule größer als das Feld</b>, liegt das Feld eine Zeit lang ganz in der Spule → auch dann 0 V. Der Verlauf bleibt +, 0, −.</li>
</ul>`
      },
      {
        title: 'Wechselspannung und Gleichspannung',
        html: `
${sinus}
<ul>
<li><b>Wechselspannung (AC, Alternating Current)</b>: Wird eine Spule und ein Magnet <b>gleichmäßig relativ zueinander bewegt</b> (z. B. gedreht), ist die entstehende Spannung nicht konstant. Sie wechselt ständig zwischen <b>positiven und negativen Werten</b>. Steckdose: 230 V, 50 Hz.</li>
<li><b>Gleichspannung (DC, Direct Current)</b>: Der Strom fließt <b>immer in dieselbe Richtung</b>. Die Elektronen wandern immer vom Minuspol zum Pluspol (Batterie, Akku, Netzteil-Ausgang).</li>
</ul>`
      }
    ],

    videos: [
      { id: 'CkYO5RMsZuo', title: 'Elektromagnetische Induktion – einfach und anschaulich (physikdigital)', desc: 'Stabmagnet und Spule.' },
      { id: 'L7SQLu3myes', title: 'Elektromagnetische Induktion Teil 2', desc: 'Magnet bewegt sich auf Spule zu.' },
      { id: '5xBa7KCmsY8', title: 'Elektrische Induktion', desc: 'Prinzip mit Animation.' },
      { id: '4_hw5lh1IV8', title: 'AC vs. DC – Gleichstrom und Wechselstrom einfach erklärt', desc: 'Der Unterschied kurz erklärt.' }
    ],

    tasks: [
      {
        title: 'Aufgabe 2a: Fünf Möglichkeiten',
        src: 'Übungen KA 1',
        html: `<p>Versuchsaufbau: Netzgerät an der linken Spule, rechte Spule am Messgerät, beide auf einem Eisenkern. <b>Beschreibe</b> fünf Möglichkeiten, wie man damit eine Spannung induzieren kann. <b>Erkläre</b> jeweils, warum eine Spannung induziert wird.</p>`,
        solution: `<ol><li><b>Einschalten</b> des Netzgeräts</li><li><b>Ausschalten</b> des Netzgeräts (umgekehrtes Vorzeichen)</li><li><b>Spannung/Stromstärke</b> am Netzgerät verändern</li><li><b>Eisenkern</b> herausziehen/hineinschieben oder die Spulen gegeneinander <b>bewegen</b></li><li><b>Wechselspannung</b> anlegen bzw. umpolen</li></ol>
<p><b>Erklärung</b> (gilt für alle): Das Magnetfeld der linken Spule <b>ändert sich</b>. Der Eisenkern leitet es in die rechte Spule, also ändert sich auch dort das Magnetfeld → es wird eine Spannung induziert.</p>`
      },
      {
        title: 'Aufgabe 2b: Wechselspannung überträgt sich',
        src: 'Übungen KA 1',
        html: `<p>Die linke Spule wird an eine Wechselspannung angeschlossen. <b>Begründe</b>, warum in der rechten Spule ebenfalls eine Wechselspannung induziert wird.</p>`,
        solution: `<p>Durch die Wechselspannung fließt ein Strom, der ständig Stärke und Richtung wechselt. Das Magnetfeld der linken Spule <b>ändert sich ständig</b> und polt sich immer wieder um. Über den Eisenkern ändert sich das Feld auch in der rechten Spule ständig → dort wird eine Spannung induziert, die ebenfalls ständig ihr Vorzeichen wechselt: eine <b>Wechselspannung</b>.</p>`
      },
      {
        title: 'Aufgabe 6: Spule durch ein Magnetfeld',
        src: 'Übungen KA 1',
        html: `<p>Eine Spule wird mit einer konstanten Geschwindigkeit von 10 cm/s durch ein Magnetfeld bewegt.<br>a) Beschreibe, wie sich die Anzeige des Spannungsmessgeräts ändert.<br>b) Skizziere den zeitlichen Verlauf der Spannung.<br>c) Wie ändert sich der Verlauf, wenn die Spule schneller durch das Magnetfeld bewegt wird?<br>d) Die Spule ist nun 20 cm und der Bereich des Magnetfeldes 10 cm hoch. Beantworte die Fragen von a).</p>`,
        solution: `<p><b>a)</b> Beim <b>Eintreten</b> nimmt das Magnetfeld in der Spule zu → konstante Spannung (z. B. +). Ist die Spule <b>ganz im Feld</b> → keine Änderung → <b>0 V</b>. Beim <b>Austreten</b> nimmt das Feld ab → gleich große Spannung mit <b>umgekehrtem Vorzeichen</b>.</p>
<p><b>b)</b> Rechteck-Verlauf: 0 → + (Eintritt) → 0 → − (Austritt) → 0 (siehe Grafik im Lernteil).</p>
<p><b>c)</b> Schnellere Änderung → Spannung <b>betragsmäßig größer</b>, dafür sind die Zeitabschnitte <b>kürzer</b>.</p>
<p><b>d)</b> Bei 10 cm/s: 1 s lang wandert das Feld in die Spule → Spannung. 1 s lang liegt das Feld ganz <b>in</b> der Spule → keine Änderung, 0 V. 1 s lang verlässt die Spule das Feld → Spannung mit umgekehrtem Vorzeichen.</p>`
      },
      {
        title: 'AB Induktion: Bild 1 und 2',
        src: 'AB Die elektromagnetische Induktion',
        html: `<p>Ein Stabmagnet wird auf unterschiedliche Weise vor einer Spule bewegt (hin und her, gedreht, parallel zur Spule verschoben …), bzw. eine Spule wird auf unterschiedliche Weise in einem Magnetfeld bewegt. Woran erkennst du jeweils, ob eine Spannung induziert wird?</p>`,
        solution: `<p>Frage dich immer: <b>Ändert sich das Magnetfeld, das durch die Spule geht?</b></p>
<ul><li>Magnet nähert sich oder entfernt sich, dreht sich vor der Öffnung → <b>ja</b>.</li>
<li>Spule wird in einem <b>homogenen</b> Feld nur parallel verschoben und bleibt ganz im Feld → das Feld in der Spule bleibt gleich → <b>nein</b>.</li>
<li>Spule wird gedreht, aus dem Feld heraus- oder hineinbewegt → <b>ja</b>.</li></ul>`
      },
      {
        title: 'AB Induktion: Bild 3 (zwei Spulen auf Eisenkern)',
        src: 'AB Die elektromagnetische Induktion',
        html: `<p>Auf einem Eisenkern sitzen zwei Spulen. Die linke hat einen Schalter und eine Batterie, die rechte ein Messgerät. Erläutere, wie man in der rechten Spule eine Spannung induzieren kann (mehrere Möglichkeiten).</p>`,
        solution: `<p>1. <b>Schalter schließen</b> → das Magnetfeld entsteht (Änderung) → kurzer Ausschlag.<br>2. <b>Schalter öffnen</b> → das Feld bricht zusammen → Ausschlag in die andere Richtung.<br>3. Schalter schnell hintereinander öffnen und schließen.<br>4. Eisenkern bzw. Spulen bewegen.<br>Bleibt der Schalter geschlossen, fließt ein konstanter Gleichstrom → <b>keine</b> Spannung.</p>`
      }
    ],

    quiz: [
      { q: 'Wann wird in einer Spule eine Spannung induziert?', a: ['Wenn sich das Magnetfeld in der Spule ändert', 'Wenn ein Magnet ruhig in der Spule liegt', 'Wenn die Spule warm wird', 'Immer, wenn ein Magnet in der Nähe ist'], c: 0, e: 'Nur Änderung zählt.' },
      { q: 'Was passiert mit dem Vorzeichen, wenn man den Magneten in die andere Richtung bewegt?', a: ['Es kehrt sich um', 'Es bleibt gleich', 'Die Spannung wird 0', 'Die Spannung verdoppelt sich'], c: 0, e: 'Hinein: +, heraus: − (oder umgekehrt).' },
      { q: 'Was erhöht die Induktionsspannung <b>nicht</b>?', a: ['Den Magneten ruhig liegen lassen', 'Mehr Windungen', 'Schnellere Bewegung', 'Stärkerer Magnet'], c: 0, e: 'Ohne Änderung gibt es keine Spannung.' },
      { q: 'Beim Ausschalten eines Elektromagneten …', a: ['wird eine Spannung mit umgekehrtem Vorzeichen induziert', 'passiert nichts', 'wird dieselbe Spannung wie beim Einschalten induziert', 'explodiert die Spule'], c: 0, e: 'Das Feld nimmt ab statt zu.' },
      { q: 'Eine Spule ist ganz in einem homogenen Magnetfeld und bewegt sich weiter. Die Spannung ist …', a: ['0 V', 'maximal', 'negativ', 'positiv'], c: 0, e: 'Das Feld in der Spule ändert sich nicht.' },
      { q: 'Was bedeutet <b>AC</b>?', a: ['Wechselspannung (Alternating Current)', 'Gleichspannung (Direct Current)', 'Ampere-Coulomb', 'Akkustrom'], c: 0, e: 'DC = Direct Current = Gleichspannung.' },
      { q: 'Bei Gleichspannung fließen die Elektronen …', a: ['immer in dieselbe Richtung (− → +)', 'hin und her', 'gar nicht', 'von + nach −'], c: 0, e: 'DC: eine Richtung.' },
      { q: 'Spule wird schneller durch das Feld bewegt. Was passiert?', a: ['Höhere Spannung, kürzere Zeit', 'Niedrigere Spannung, längere Zeit', 'Gleiche Spannung', 'Keine Spannung mehr'], c: 0, e: 'Schnellere Änderung → mehr Spannung.' }
    ]
  });
})();
