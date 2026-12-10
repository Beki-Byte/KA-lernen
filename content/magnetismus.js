window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: 'magnetismus',
  order: 2,
  title: 'Magnetismus & Elektromagnet',
  short: 'Pole, Feldlinien, Elementarmagnete, Spule, Linke-Hand-Regel für Spulen',
  icon: '🧲',
  color: '#c0392b',
  ytSearch: 'Magnetfeld einer Spule Elektromagnet einfach erklärt',

  learn: [
    {
      title: 'Dauermagnete',
      html: `
<ul>
<li>Jeder Magnet hat einen <b>Nordpol (N)</b> und einen <b>Südpol (S)</b>. Man kann sie nicht trennen: Bricht man einen Magneten durch, hat jedes Stück wieder N und S.</li>
<li><b>Gleichnamige</b> Pole stoßen sich ab (N–N, S–S), <b>ungleichnamige</b> ziehen sich an (N–S).</li>
<li><b>Ferromagnetische Stoffe</b>: Eisen, Nickel, Kobalt werden angezogen und lassen sich magnetisieren.</li>
<li><b>Modell Elementarmagnete</b>: In ferromagnetischen Stoffen gibt es viele winzige Magnete. Unmagnetisiert liegen sie durcheinander, beim <b>Magnetisieren richten sie sich aus</b>.</li>
</ul>
<h3>Magnetfeld und Feldlinien</h3>
<figure class="figure svgc"><svg viewBox="0 0 300 140" style="max-width:340px" role="img" aria-label="Feldlinien eines Stabmagneten">
<rect x="100" y="55" width="50" height="30" fill="#c0392b"/><rect x="150" y="55" width="50" height="30" fill="#2a6fbf"/>
<text x="125" y="76" text-anchor="middle" fill="#fff" font-weight="700">N</text><text x="175" y="76" text-anchor="middle" fill="#fff" font-weight="700">S</text>
<g class="stroke" fill="none" stroke-width="1.5">
<path d="M100 62 C 60 20, 240 20, 200 62"/><path d="M100 78 C 60 120, 240 120, 200 78"/>
<path d="M100 66 C 30 -10, 270 -10, 200 66"/><path d="M100 74 C 30 150, 270 150, 200 74"/>
</g>
<polygon points="150,31 142,27 142,35" class="fill"/><polygon points="150,109 142,105 142,113" class="fill"/>
</svg><figcaption>Feldlinien außen von N nach S</figcaption></figure>
<div class="merke">Feldlinien verlaufen <b>außerhalb</b> des Magneten von <b>N nach S</b> und <b>innerhalb</b> von <b>S nach N</b>. Sie sind geschlossen und schneiden sich nie. Wo sie dicht liegen, ist das Feld stark. Zwischen den Schenkeln eines Hufeisenmagneten ist das Feld <b>homogen</b> (parallele, gleich dichte Linien).</div>`
    },
    {
      title: 'Elektromagnet: Spule mit Strom',
      html: `
<ul>
<li>Jeder <b>stromdurchflossene Leiter</b> ist von einem Magnetfeld umgeben (kreisförmige Feldlinien).</li>
<li>Eine <b>Spule</b> (aufgewickelter Draht) mit Strom hat ein Magnetfeld wie ein <b>Stabmagnet</b>. Im Inneren ist das Feld nahezu homogen.</li>
<li>Ein <b>Eisenkern</b> verstärkt das Magnetfeld stark (die Elementarmagnete richten sich aus).</li>
<li>Das Feld wird stärker bei: <b>mehr Strom</b>, <b>mehr Windungen</b>, <b>Eisenkern</b>.</li>
<li>Strom aus → Feld weg (anders als beim Dauermagneten). Stromrichtung umkehren → <b>Pole tauschen</b>.</li>
</ul>
<div class="formula">Linke-Hand-Regel für Spulen<small>Linke Hand umgreift die Spule so, dass die Finger in <b>Elektronenflussrichtung</b> (− → +) zeigen → der <b>Daumen zeigt zum Nordpol</b>.<br>Mit der technischen Stromrichtung (+ → −) nimmt man die <b>rechte</b> Hand.</small></div>`
    },
    {
      title: 'Elektrizität und Magnetismus im Vergleich',
      html: `
<div class="table-wrap"><table>
<tr><th>Eigenschaft</th><th>Elektrizität</th><th>Magnetismus</th></tr>
<tr><td>Wirkung</td><td>+ und − ziehen sich an, gleiche stoßen sich ab</td><td>N und S ziehen sich an, gleiche stoßen sich ab</td></tr>
<tr><td>Feld</td><td>elektrisches Feld um Ladungen (Feldlinien von + nach −)</td><td>Magnetfeld (Feldlinien außen von N nach S)</td></tr>
<tr><td>Ursache</td><td>elektrische Ladungen</td><td>Elementarmagnete bzw. bewegte Ladungen (Strom)</td></tr>
<tr><td>Modellvorstellung</td><td><b>Positiv</b> geladene Protonen im Atomkern sind fest. <b>Negativ</b> geladene Elektronen sind in Leitern frei beweglich.</td><td>In ferromagnetischen Stoffen (Eisen, Nickel, Kobalt) richten sich beim Magnetisieren kleine <b>Elementarmagnete</b> aus.</td></tr>
<tr><td>Trennbar?</td><td>ja: einzelne + oder − Ladungen</td><td>nein: immer N <b>und</b> S</td></tr>
</table></div>`
    }
  ],

  videos: [
    { id: '8xXb4hK2_rw', title: 'Der Elektromagnet (einfach und kurz erklärt)', desc: 'Spule + Eisenkern + Strom.' },
    { id: 'Jbi7wB1KfPM', title: 'Magnetfeld einer Spule – ohne Formel gut erklärt', desc: 'Mit der Linke-Hand-Regel.' },
    { id: 'TdhBgf4YiFg', title: 'Elektromagnetismus: Grundlagen Magnetismus', desc: 'Pole, Feldlinien, Elementarmagnete.' }
  ],

  tasks: [
    {
      title: 'A22: Elektrizität und Magnetismus vergleichen',
      src: 'Wiederholung E-Lehre',
      html: `<p>Vergleiche Elektrizität und Magnetismus hinsichtlich Wirkung, Feld, Ursache und Modellvorstellung. Ergänze: „___ geladene Protonen im Atomkern sind fest. ___ sind in ___ frei beweglich.“ und „In ferromagnetischen Stoffen (___) richten sich beim Magnetisieren kleine ___ aus.“</p>`,
      solution: `<p><b>Positiv</b> geladene Protonen im Atomkern sind fest. <b>Negativ geladene Elektronen</b> sind in <b>Leitern (Metallen)</b> frei beweglich.</p>
<p>In ferromagnetischen Stoffen (<b>Eisen, Nickel, Kobalt</b>) richten sich beim Magnetisieren kleine <b>Elementarmagnete</b> aus.</p>
<p>Wirkung: Bei beiden ziehen sich ungleiche Ladungen bzw. Pole an, gleiche stoßen sich ab. Feld: elektrisches Feld um Ladungen bzw. Magnetfeld von N nach S. Ursache: elektrische Ladungen bzw. Elementarmagnete und bewegte Ladungen.</p>`
    },
    {
      title: 'Pole einer Spule bestimmen',
      src: 'Übung',
      html: `<p><b>Beschreibe</b>, wie du mit der Linke-Hand-Regel den Nordpol einer stromdurchflossenen Spule bestimmst. Was ändert sich, wenn du mit der technischen Stromrichtung arbeitest?</p>`,
      solution: `<p><b>Vorgehen:</b> Linke Hand an die Spule legen, die vier Finger zeigen in Richtung der Elektronenbewegung um die Spule herum. Der abgespreizte <b>Daumen</b> zeigt dann zum <b>Nordpol</b>.</p>
<p>Wichtig ist nur das Vorgehen. In der KA hast du eine Zeichnung: Folge mit den Fingern dem Elektronenfluss, dann zeigt der Daumen nach N. Mit technischer Stromrichtung (+ → −) nimm die rechte Hand.</p>`
    },
    {
      title: 'Elektromagnet verstärken',
      src: 'Übung',
      html: `<p>Nenne drei Möglichkeiten, das Magnetfeld eines Elektromagneten zu verstärken. Was passiert, wenn man die Stromrichtung umkehrt?</p>`,
      solution: `<p>1. <b>Stromstärke erhöhen</b> · 2. <b>mehr Windungen</b> · 3. einen <b>Eisenkern</b> in die Spule stecken.</p><p>Wird die Stromrichtung umgekehrt, <b>tauschen Nord- und Südpol</b> die Plätze.</p>`
    }
  ],

  quiz: [
    { q: 'Wie verlaufen die Feldlinien <b>außerhalb</b> eines Magneten?', a: ['Von N nach S', 'Von S nach N', 'Im Kreis um den Magneten', 'Gar nicht'], c: 0, e: 'Innen von S nach N.' },
    { q: 'Welche Stoffe sind <b>ferromagnetisch</b>?', a: ['Eisen, Nickel, Kobalt', 'Kupfer, Aluminium, Gold', 'Holz, Glas, Kunststoff', 'Alle Metalle'], c: 0, e: 'Kupfer und Aluminium werden nicht angezogen.' },
    { q: 'Was passiert beim Magnetisieren nach dem Modell?', a: ['Die Elementarmagnete richten sich aus', 'Es entstehen neue Atome', 'Elektronen verschwinden', 'Der Stoff wird geladen'], c: 0, e: 'Modell der Elementarmagnete.' },
    { q: 'Was verstärkt das Feld einer Spule <b>nicht</b>?', a: ['Kupferkern', 'Eisenkern', 'mehr Windungen', 'mehr Strom'], c: 0, e: 'Nur ferromagnetische Kerne (Eisen) verstärken.' },
    { q: 'Linke Hand, Finger in Elektronenrichtung um die Spule: der Daumen zeigt …', a: ['zum Nordpol', 'zum Südpol', 'zum Pluspol', 'nach oben'], c: 0, e: 'Linke-Hand-Regel für Spulen.' },
    { q: 'Was passiert, wenn man einen Stabmagneten durchbricht?', a: ['Jedes Stück hat wieder N und S', 'Ein Stück ist N, das andere S', 'Der Magnetismus verschwindet', 'Beide werden Südpole'], c: 0, e: 'Magnetpole sind nicht trennbar.' },
    { q: 'Wie sieht das Feld im Inneren einer langen Spule aus?', a: ['Nahezu homogen (parallele Linien)', 'Es gibt kein Feld', 'Kreisförmig', 'Chaotisch'], c: 0, e: 'Wie zwischen den Schenkeln eines Hufeisenmagneten.' },
    { q: 'Stromrichtung im Elektromagneten wird umgekehrt. Was passiert?', a: ['Nord- und Südpol tauschen', 'Das Feld verschwindet', 'Das Feld wird doppelt so stark', 'Nichts'], c: 0, e: 'Pole hängen von der Stromrichtung ab.' }
  ]
});
