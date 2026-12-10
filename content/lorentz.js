window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: 'lorentz',
  order: 4,
  title: 'Die Lorentzkraft',
  short: 'Kraft auf bewegte Ladungen im Magnetfeld, Drei-Finger-Regel der linken Hand',
  icon: '🖐️',
  color: '#e08a00',
  ytSearch: 'Lorentzkraft Drei-Finger-Regel linke Hand erklärt',
  sims: [{ id: 'lorentz', title: 'Drei-Finger-Trainer' }],

  learn: [
    {
      title: 'Was ist die Lorentzkraft?',
      html: `
<p><b>Versuch Leiterschaukel:</b> Eine Leiterschaukel wird zwischen die Schenkel eines Hufeisenmagneten gebracht. Fließt Strom durch sie, wird sie ausgelenkt. Die Richtung der Auslenkung hängt von der <b>Stromrichtung</b> und der <b>Magnetfeldrichtung</b> ab.</p>
<div class="merke">Auf <b>bewegte Ladungen</b> in einem Magnetfeld wirkt eine Kraft, die sowohl <b>senkrecht zur Richtung des Magnetfelds</b> als auch <b>senkrecht zur Bewegungs- bzw. Stromrichtung</b> ist: die <b>Lorentzkraft</b>. Die Kraft auf das Leiterstück ist die Summe der vielen kleinen Kräfte, die jeweils auf die bewegten Ladungsträger im Magnetfeld wirken.</div>`
    },
    {
      title: 'Drei-Finger-Regel der linken Hand',
      html: `
<div class="formula">LINKE Hand (für Elektronen / physikalische Stromrichtung)<small>
<b>Daumen</b> = Ursache: Bewegungsrichtung der Elektronen (physikalische Stromrichtung, − → +)<br>
<b>Zeigefinger</b> = Richtung der Magnetfeldlinien (von N nach S)<br>
<b>Mittelfinger</b> = Richtung der Lorentzkraft<br>
Alle drei Finger stehen senkrecht aufeinander.</small></div>
<ul>
<li>Für <b>positive Teilchen</b> (Protonen) oder die <b>technische Stromrichtung</b> (+ → −) nimmt man die <b>rechte</b> Hand. Oder man nimmt die linke Hand und dreht die Kraft um.</li>
<li>Symbole: <b>⊙ (Punkt)</b> = aus dem Blatt heraus, zum Betrachter (wie eine Pfeilspitze). <b>⊗ (Kreuz)</b> = ins Blatt hinein, vom Betrachter weg (wie die Federn eines Pfeils).</li>
<li>Feldlinien beim Hufeisenmagnet: <b>außerhalb</b> eines Magneten von <b>N nach S</b> (zwischen den Schenkeln also vom N-Schenkel zum S-Schenkel), <b>innerhalb</b> von S nach N.</li>
</ul>
<div class="example"><b>So gehst du vor:</b><br>
1. Welches Teilchen? Elektron oder physikalische Stromrichtung → <b>linke</b> Hand. Proton oder technische Stromrichtung → <b>rechte</b> Hand.<br>
2. <b>Daumen</b> in Bewegungsrichtung.<br>
3. <b>Zeigefinger</b> in Feldrichtung (N → S, bzw. ⊙ zu dir, ⊗ von dir weg).<br>
4. <b>Mittelfinger</b> zeigt die Kraft. Ruhig das Blatt drehen und die Hand wirklich hinhalten!</div>`
    },
    {
      title: 'Wichtige Regeln',
      html: `
<ul>
<li>Bewegung <b>parallel</b> zu den Feldlinien → <b>keine</b> Lorentzkraft.</li>
<li>Die Kraft ist am größten, wenn Bewegung und Feld <b>senkrecht</b> zueinander stehen.</li>
<li>Die Lorentzkraft steht immer <b>senkrecht zur Bewegung</b>. Sie ändert nur die <b>Richtung</b>, nicht den Betrag der Geschwindigkeit.</li>
<li><b>Bahnen</b> im homogenen Feld: Bewegung ⟂ Feld → <b>Kreisbahn</b> · schräg zum Feld → <b>Schraubenbahn</b> · parallel → <b>geradeaus</b>.</li>
<li><b>Fadenstrahlrohr</b>: Ein Elektronenstrahl wird durch ein homogenes Magnetfeld senkrecht zur Bahn auf eine <b>Kreisbahn</b> gezwungen.</li>
<li>Kehrt man <b>Strom oder Magnetfeld</b> um, kehrt sich die Kraft um. Kehrt man <b>beides</b> um, bleibt sie gleich.</li>
<li>Elektron und Proton mit gleicher Bewegung im gleichen Feld → Kräfte zeigen <b>entgegengesetzt</b>.</li>
</ul>`
    }
  ],

  videos: [
    { id: '-7yACtUspxU', title: 'Lorentzkraft – Drei-Finger-Regel der linken Hand', desc: 'Am Versuch „Rollender Stab“ erklärt.' },
    { id: '2QSKfPIlZ08', title: 'Drei-Finger-Regel (UVW-Regel) einfach erklärt', desc: 'Richtung der Lorentzkraft bestimmen.' },
    { id: 'mippa3FCc9I', title: 'Physik: Linke-Hand-Regel Lorentzkraft', desc: 'Kurz und knapp.' },
    { id: 'GgyW1QcC3QA', title: 'Lorentzkraft in der Braunschen Röhre', desc: 'Ablenkung eines Elektronenstrahls.' }
  ],

  tasks: [
    {
      title: 'Fadenstrahlrohr',
      src: 'AB Aufgaben zur Lorentz-Kraft, Nr. 1',
      html: `<p>In einem Fadenstrahlrohr wird ein Elektronenstrahl erzeugt, der unabgelenkt lotrecht nach oben steigt. Durch ein Magnetfeld wird der Strahl auf eine Kreisbahn abgelenkt (im Bild nach rechts).<br>a) Gib die Ursache für die Ablenkung an.<br>b) Gib die Art und die Richtung des Magnetfeldes an und begründe deine Antwort.<br>c) Wie ändert sich die Geschwindigkeit der Elektronen?</p>`,
      solution: `<p><b>a)</b> Die <b>Lorentzkraft</b>, die auf die bewegten Elektronen im Magnetfeld wirkt.</p>
<p><b>b)</b> Ein <b>homogenes</b> Magnetfeld <b>senkrecht</b> zur Papierebene (zur Bahnebene). Linke Hand (Elektronen): Daumen nach oben (Bewegung), Mittelfinger nach rechts (Kraft zur Kreismitte) → der Zeigefinger zeigt <b>in das Blatt hinein (⊗)</b>.</p>
<p><b>c)</b> Der <b>Betrag</b> der Geschwindigkeit bleibt gleich, nur die Richtung ändert sich. Die Lorentzkraft wirkt immer senkrecht zur Bewegung.</p>
<p class="note">Biegt der Strahl in deinem Bild nach links ab, zeigt das Feld aus dem Blatt heraus (⊙).</p>`
    },
    {
      title: 'Richtung der Lorentzkraft (drei Skizzen)',
      src: 'AB Aufgaben zur Lorentz-Kraft, Nr. 2',
      html: `<p>a) Bestimme jeweils die Richtung der Lorentzkraft:<br>1: Feld ⊙ (aus der Papierebene), Teilchen bewegt sich nach links.<br>2: Feld ⊗ (in die Papierebene), Teilchen bewegt sich nach rechts oben.<br>3: Feldlinien nach rechts, Teilchen bewegt sich schräg nach rechts unten.<br>b) Auf welchen Bahnen würden sich die Teilchen bei genügend großer Ausdehnung des homogenen Magnetfelds bewegen?</p>`,
      solution: `<div class="table-wrap"><table><tr><th>Skizze</th><th>Proton (+) → rechte Hand</th><th>Elektron (−) → linke Hand</th></tr>
<tr><td>1</td><td>F nach <b>oben</b></td><td>F nach <b>unten</b></td></tr>
<tr><td>2</td><td>F nach <b>links oben</b></td><td>F nach <b>rechts unten</b></td></tr>
<tr><td>3</td><td>F <b>aus dem Blatt</b> (⊙)</td><td>F <b>ins Blatt</b> (⊗)</td></tr></table></div>
<p><b>b)</b> 1 und 2: Bewegung senkrecht zum Feld → <b>Kreisbahn</b>. 3: Die Bewegung hat einen Anteil parallel zum Feld → <b>Schraubenbahn</b>.</p>
<p class="note">Schau auf deinem Blatt nach, welches Teilchen gezeichnet ist (Elektron oder Proton), und nimm die passende Spalte.</p>`
    },
    {
      title: 'Teilchen, Kraft, Bahn bestimmen',
      src: 'AB Aufgaben zur Lorentz-Kraft, Nr. 3',
      html: `<p>a) Feld ⊙, Teilchen bewegt sich nach links, die Lorentzkraft zeigt nach oben. Welches Ladungsvorzeichen?<br>c) Feldlinien nach rechts, Teilchen bewegt sich nach rechts. Richtung der Lorentzkraft?<br>d) Feldlinien nach oben, Teilchen bewegt sich nach links. Richtung der Lorentzkraft, Teilchenbahn?</p>`,
      solution: `<p><b>a)</b> Linke Hand (Elektron) ergibt: Daumen links, Zeigefinger zu dir → Mittelfinger nach <b>unten</b>. Die Kraft zeigt aber nach oben → es ist ein <b>positives</b> Teilchen (Proton). Bahn: Kreis.</p>
<p><b>c)</b> Bewegung <b>parallel</b> zum Feld → <b>keine</b> Lorentzkraft, das Teilchen fliegt geradeaus.</p>
<p><b>d)</b> Proton: Kraft <b>ins Blatt</b> (⊗). Elektron: Kraft <b>aus dem Blatt</b> (⊙). Bahn: Kreis senkrecht zu den Feldlinien.</p>`
    },
    {
      title: 'Hufeisenmagnet und Leiter',
      src: 'Übungen Lorentzkraft',
      html: `<p>Zwischen den Schenkeln eines Hufeisenmagneten (oben N, unten S) liegt ein Leiter. Der Strom (Elektronen) fließt aus dem Blatt heraus (⊙). In welche Richtung wird der Leiter bewegt?</p>`,
      solution: `<p>Feld zwischen den Schenkeln von <b>N nach S</b> → nach <b>unten</b>. Linke Hand: Daumen zu dir (⊙), Zeigefinger nach unten → Mittelfinger zeigt nach <b>links</b>. Der Leiter wird nach links bewegt.</p>
<p class="note">Merke: Außerhalb des Magneten laufen die Feldlinien von N nach S, innerhalb von S nach N.</p>`
    }
  ],

  quiz: [
    { q: 'Welche Hand nimmt man für <b>Elektronen</b>?', a: ['Die linke', 'Die rechte', 'Egal', 'Beide'], c: 0, e: 'Linke Hand = physikalische Stromrichtung.' },
    { q: 'Wofür steht der <b>Zeigefinger</b>?', a: ['Magnetfeldrichtung (N → S)', 'Bewegungsrichtung', 'Kraft', 'Spannung'], c: 0, e: 'Daumen = Ursache (Bewegung), Zeigefinger = Feld, Mittelfinger = Kraft.' },
    { q: 'Was bedeutet das Symbol <b>⊗</b>?', a: ['Ins Blatt hinein', 'Aus dem Blatt heraus', 'Nach oben', 'Kein Feld'], c: 0, e: '⊙ = heraus, ⊗ = hinein.' },
    { q: 'Ein Elektron fliegt parallel zu den Feldlinien. Die Lorentzkraft ist …', a: ['0', 'maximal', 'nach oben gerichtet', 'doppelt so groß'], c: 0, e: 'Parallel → keine Kraft.' },
    { q: 'Wie ändert die Lorentzkraft die Geschwindigkeit eines Teilchens?', a: ['Nur die Richtung, nicht den Betrag', 'Sie macht es schneller', 'Sie bremst es ab', 'Gar nicht'], c: 0, e: 'Kraft immer ⟂ zur Bewegung.' },
    { q: 'Welche Bahn hat ein Teilchen, das sich senkrecht zu einem homogenen Feld bewegt?', a: ['Kreisbahn', 'Gerade', 'Parabel', 'Zickzack'], c: 0, e: 'Schräg → Schraubenbahn.' },
    { q: 'Elektron fliegt nach rechts, Feld zeigt ins Blatt (⊗). Wohin zeigt die Kraft?', a: ['Nach unten', 'Nach oben', 'Nach links', 'Aus dem Blatt'], c: 0, e: 'Linke Hand: Daumen rechts, Zeigefinger ins Blatt → Mittelfinger nach unten.' },
    { q: 'Strom UND Magnetfeld werden umgekehrt. Die Kraft …', a: ['zeigt in dieselbe Richtung wie vorher', 'kehrt sich um', 'wird 0', 'verdoppelt sich'], c: 0, e: 'Zweimal umgekehrt = gleich.' },
    { q: 'Die Lorentzkraft wirkt auf …', a: ['bewegte Ladungen im Magnetfeld', 'ruhende Ladungen', 'jeden Magneten', 'Holz'], c: 0, e: 'Die Ladungen müssen sich bewegen.' }
  ]
});
