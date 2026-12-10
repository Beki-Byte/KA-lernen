window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: 'elehre',
  order: 1,
  title: 'Grundlagen E-Lehre',
  short: 'Ladung, Strom, Spannung, Widerstand, Leistung, Energie, Schaltungen, Elektrostatik',
  icon: '🔋',
  color: '#1d4fa0',
  ytSearch: 'Stromstärke Spannung Reihenschaltung Parallelschaltung einfach erklärt',
  sims: [{ id: 'erechnen', title: 'Rechentrainer' }],

  learn: [
    {
      title: 'Größen, Einheiten, Formeln',
      html: `
<div class="table-wrap"><table>
<tr><th>Größe</th><th>Zeichen</th><th>Einheit</th><th>Bedeutung</th></tr>
<tr><td>Ladung</td><td>Q</td><td>C (Coulomb)</td><td>z. B. negativ geladene Elektronen e⁻</td></tr>
<tr><td>Stromstärke</td><td>I</td><td>A (Ampere)</td><td>wie viel Ladung pro Sekunde durch den Leiter fließt</td></tr>
<tr><td>Spannung</td><td>U</td><td>V (Volt)</td><td>„Antrieb“ des Stroms: <b>Potenzialunterschied</b> U = Δφ, z. B. zwischen Plus- und Minuspol</td></tr>
<tr><td>Widerstand</td><td>R</td><td>Ω (Ohm)</td><td>wie stark ein Bauteil den Strom hemmt</td></tr>
<tr><td>Leistung</td><td>P</td><td>W (Watt)</td><td>umgewandelte Energie pro Sekunde</td></tr>
<tr><td>Energie</td><td>E</td><td>J (Joule), kWh</td><td>übertragene / umgewandelte Energie</td></tr>
</table></div>
<div class="formula">I = Q / t &nbsp;&nbsp;·&nbsp;&nbsp; R = U / I &nbsp;&nbsp;·&nbsp;&nbsp; P = U · I &nbsp;&nbsp;·&nbsp;&nbsp; E = P · t</div>
<h3>Umstellen</h3>
<div class="table-wrap"><table>
<tr><th>Formel</th><th>umgestellt</th></tr>
<tr><td>P = U · I</td><td>I = P / U &nbsp;·&nbsp; U = P / I</td></tr>
<tr><td>R = U / I</td><td>U = R · I &nbsp;·&nbsp; I = U / R</td></tr>
<tr><td>E = P · t</td><td>P = E / t &nbsp;·&nbsp; t = E / P</td></tr>
<tr><td>I = Q / t</td><td>Q = I · t</td></tr>
</table></div>
<div class="merke"><b>Einheiten umrechnen:</b> 1 kW = 1000 W · 1 h = 3600 s · <b>1 kWh = 1000 W · 3600 s = 3 600 000 J = 3600 kJ</b>. Für kWh: Leistung in <b>kW</b> und Zeit in <b>h</b> einsetzen!</div>
<div class="example">Toaster 900 W an 230 V: I = P / U = 900 W / 230 V ≈ <b>3,9 A</b>.<br>
Glühlampe 40 W, 1500 h: E = 0,04 kW · 1500 h = <b>60 kWh</b> = 216 000 kJ. LED 6 W: 0,006 kW · 1500 h = 9 kWh.<br>
Ersparnis: 51 kWh · 0,42 €/kWh ≈ <b>21,42 €</b> pro Jahr.</div>`
    },
    {
      title: 'Der Stromkreis',
      html: `
<ul>
<li>Strom fließt nur in einem <b>geschlossenen</b> Stromkreis: Quelle (+/−) → Leitung → Verbraucher → zurück zur Quelle.</li>
<li><b>Leiter</b> (Metalle, Graphit, Salzwasser) haben frei bewegliche Ladungsträger. <b>Isolatoren</b> (Kunststoff, Glas, Luft, Gummi) nicht.</li>
<li><b>Physikalische Stromrichtung</b>: Elektronen fließen vom <b>Minuspol zum Pluspol</b>. <b>Technische Stromrichtung</b> (historisch): von <b>+ nach −</b>.</li>
<li><b>Strom wird nicht verbraucht.</b> Die Elektronen fließen im Kreis (Modell: <b>Fahrradkette</b> überträgt die Bewegung, ohne „verbraucht“ zu werden). „Stromverbrauch“ meint: <b>Energie</b> wird umgewandelt (in Licht, Wärme, Bewegung), und dafür bezahlt man.</li>
<li><b>Kabel</b>: Jede Leitung ist einzeln isoliert, damit sie sich nicht berühren → kein <b>Kurzschluss</b>. Die äußere Hülle schützt zusätzlich vor Beschädigung und <b>Stromschlag</b>.</li>
<li><b>Schmelzsicherung</b>: ein dünner Draht in einem Gehäuse. Wird der Strom zu groß (z. B. Kurzschluss), wird der Draht heiß und <b>schmilzt</b> → der Stromkreis ist unterbrochen → Schutz vor Überhitzung und Brand.</li>
</ul>`
    },
    {
      title: 'Reihen- und Parallelschaltung',
      html: `
<div class="table-wrap"><table>
<tr><th></th><th>Reihenschaltung</th><th>Parallelschaltung</th></tr>
<tr><td><b>Stromstärke</b></td><td>überall <b>gleich</b>: I = I₁ = I₂</td><td>teilt sich auf: I = I₁ + I₂</td></tr>
<tr><td><b>Spannung</b></td><td>teilt sich auf: U = U₁ + U₂</td><td>überall <b>gleich</b>: U = U₁ = U₂</td></tr>
<tr><td>Eine Lampe wird herausgedreht</td><td>Kreis unterbrochen → <b>alle aus</b></td><td>die anderen <b>leuchten weiter</b> (Strom wird kleiner)</td></tr>
<tr><td>Logik</td><td>UND-Schaltung</td><td>ODER-Schaltung</td></tr>
</table></div>
<div class="merke"><b>Amperemeter</b> (A) wird immer <b>in Reihe</b> geschaltet (der Strom muss durch). <b>Voltmeter</b> (V) wird immer <b>parallel</b> zum Bauteil geschaltet (misst den Unterschied zwischen zwei Punkten).</div>
<div class="example">Zwei <b>gleiche</b> Lampen in Reihe an 8 V → an jeder Lampe <b>4 V</b>.<br>Zwei gleiche Lampen parallel an U₀ → an jeder Lampe die <b>volle</b> Spannung U₀.<br>Parallel: 1 A und 2 A in den Zweigen → Gesamtstrom <b>3 A</b>.</div>`
    },
    {
      title: 'Elektrostatik',
      html: `
<ul>
<li>Atome bestehen aus dem <b>Atomkern</b> mit positiv geladenen <b>Protonen</b> (fest) und der Hülle mit negativ geladenen <b>Elektronen</b> (frei beweglich).</li>
<li><b>Gleichnamige</b> Ladungen stoßen sich ab, <b>ungleichnamige</b> ziehen sich an.</li>
<li><b>Reibungselektrizität</b>: Beim Reiben werden Elektronen übertragen. Wer Elektronen bekommt, ist negativ, wer welche abgibt, positiv.</li>
<li>Ein <b>ungeladener</b> Körper besteht trotzdem aus geladenen Teilchen, hat aber <b>gleich viele</b> positive und negative Ladungen. Sie gleichen sich aus, deshalb merkt man nichts.</li>
<li><b>Influenz</b>: Ein geladener Körper verschiebt die Elektronen in einem anderen Körper, ohne ihn zu berühren. Deshalb zieht ein geladener Ballon auch ungeladene Alufolie an.</li>
<li><b>Elektroskop</b>: Die Ladung verteilt sich auf Metallstab und Zeiger. Beide sind gleich geladen und <b>stoßen sich ab</b> → der Zeiger schlägt aus. Je mehr Ladung, desto größer der Ausschlag. Nähert man von oben einen <b>positiven</b> Körper, werden Elektronen nach oben gezogen. Unten bleibt ein Elektronenmangel (+) → der Zeiger schlägt aus (Influenz).</li>
<li><b>Lackieren</b>: Werkstück und Lacktröpfchen werden entgegengesetzt aufgeladen → der Lack wird <b>angezogen</b> und gelangt auch an Kanten und Rückseiten. Weniger Verlust, gleichmäßige Schicht.</li>
</ul>`
    }
  ],

  videos: [
    { id: 'Ie_cM20yDM4', title: 'Strom und Spannung in Reihen- und Parallelschaltung – Merkübersicht', desc: 'Kurz und kompakt.' },
    { id: '74LF1ndzG3k', title: 'Spannung und Stromstärke in Reihen- und Parallelschaltungen', desc: 'Mit Messungen erklärt.' },
    { id: 'Do-GGIJ9Jpc', title: 'Parallelschaltung – einfach und anschaulich erklärt', desc: 'Animation mit zwei Glühlampen.' }
  ],

  tasks: [
    {
      title: 'A4: „Stromverbrauch“',
      src: 'Wiederholung E-Lehre',
      html: `<p>Im Alltag spricht man oft vom „Stromverbrauch“. <b>Erkläre</b>, was man damit eigentlich meint. Erkläre mit einer geeigneten Modellvorstellung, warum Strom nicht verbraucht wird.</p>`,
      solution: `<p>Gemeint ist, dass <b>elektrische Energie</b> umgewandelt wird (z. B. in Licht und Wärme), und dafür bezahlt man.</p>
<p><b>Modell Fahrradkette:</b> Die Kette (= Elektronen) läuft im Kreis und überträgt die Bewegung (= Energie) vom Pedal (= Batterie) zum Hinterrad (= Lampe). Die Kette wird dabei nicht verbraucht. Genauso fließen die Elektronen im geschlossenen Stromkreis immer weiter: Es kommen genauso viele zurück, wie losgeflossen sind. Gleich bleibt also die Stromstärke, umgewandelt wird nur die Energie.</p>`
    },
    {
      title: 'A2: Warum ist ein Kabel doppelt isoliert?',
      src: 'Wiederholung E-Lehre',
      html: `<p>Ein Stromkabel enthält mindestens zwei Leitungen. Jede Leitung ist einzeln isoliert. Zusätzlich sind sie noch von einer Hülle aus Kunststoff umgeben. <b>Erkläre</b>, warum beides wichtig ist.</p>`,
      solution: `<p>Die <b>einzelne Isolierung</b> verhindert, dass sich Hin- und Rückleitung berühren. Sonst würde der Strom am Gerät vorbeifließen → <b>Kurzschluss</b> (sehr großer Strom, Hitze, Brandgefahr).</p>
<p>Die <b>äußere Hülle</b> schützt die Leitungen vor Beschädigung (Knicken, Scheuern) und den Menschen vor einer Berührung mit den Leitern → Schutz vor <b>Stromschlag</b>.</p>`
    },
    {
      title: 'A5: Tabelle Größen',
      src: 'Wiederholung E-Lehre',
      html: `<p>Vervollständige die Tabelle mit Größe, Formelzeichen, Einheit und Beschreibung für: Ladung, Stromstärke, Spannung.</p>`,
      solution: `<div class="table-wrap"><table><tr><th>Größe</th><th>Symbol</th><th>Einheit</th><th>Beschreibung</th></tr>
<tr><td>Ladung</td><td>Q</td><td>1 C (Coulomb)</td><td>z. B. negativ geladene Elektronen</td></tr>
<tr><td>Stromstärke</td><td>I</td><td>1 A (Ampere)</td><td>Ladung pro Zeit: I = Q / t</td></tr>
<tr><td>Spannung</td><td>U</td><td>1 V (Volt)</td><td>Antrieb: Potenzialunterschied Δφ, U = Δφ</td></tr></table></div>`
    },
    {
      title: 'A6/A7: Spannungen und Ströme',
      src: 'Wiederholung E-Lehre',
      html: `<p>a) Zwei gleiche Lampen sind in Reihe an U₀ = 8 V angeschlossen. Wie groß sind U₁ und U₂?<br>b) Zwei gleiche Lampen sind parallel an U₀ angeschlossen. Welche Spannung liegt an jeder Lampe?<br>c) Parallelschaltung: In den Zweigen fließen 1 A und 2 A. Wie groß ist der Gesamtstrom? Was passiert, wenn die Lampe rechts herausgedreht wird?</p>`,
      solution: `<p>a) Reihe: Die Spannung teilt sich auf. U₁ = U₂ = 8 V / 2 = <b>4 V</b>.<br>
b) Parallel: An jeder Lampe liegt die <b>volle Spannung U₀</b>.<br>
c) I = 1 A + 2 A = <b>3 A</b>. Wird die rechte Lampe herausgedreht, fließt in ihrem Zweig kein Strom mehr. Die andere Lampe leuchtet weiter mit gleichem Strom, der <b>Gesamtstrom sinkt</b> um den Strom dieses Zweigs.</p>`
    },
    {
      title: 'A8: Messgeräte richtig einzeichnen',
      src: 'Wiederholung E-Lehre',
      html: `<p>Du willst Spannung und Stromstärke messen. Wie schaltest du ein Amperemeter (A) und ein Voltmeter (V)?</p>`,
      solution: `<p><b>Amperemeter</b> immer <b>in Reihe</b> zum Bauteil (der zu messende Strom muss durch das Messgerät fließen).<br><b>Voltmeter</b> immer <b>parallel</b> zum Bauteil (es misst den Potenzialunterschied zwischen den beiden Anschlüssen).</p>`
    },
    {
      title: 'A16: Toaster',
      src: 'Elektrische Energieübertragung',
      html: `<p>Ein Toaster hat eine Leistung von 900 W und wird an einer Steckdose mit 230 V betrieben. Berechne die Stromstärke des Toasters.</p>`,
      solution: `<div class="calc">geg.: P = 900 W, U = 230 V   ges.: I
P = U · I  →  I = P / U = 900 W / 230 V ≈ 3,9 A</div><p class="answer">Durch den Toaster fließen ca. 3,9 A.</p>`
    },
    {
      title: 'A17: Glühlampe gegen LED',
      src: 'Elektrische Energieübertragung',
      html: `<p>Eine Glühlampe mit 40 W und eine LED-Lampe mit 6 W leuchten etwa gleich hell.<br>a) Vergleiche die bei einer jährlichen Leuchtdauer von 1500 Stunden jeweils benötigte elektrische Energie in kWh und kJ.<br>b) Berechne mit 0,42 €/kWh die „Stromkosten“, die sich im Jahr sparen lassen.</p>`,
      solution: `<div class="calc">a) Glühlampe: E = 0,040 kW · 1500 h = 60 kWh
             = 60 · 3600 kJ = 216 000 kJ
   LED:       E = 0,006 kW · 1500 h = 9 kWh
             = 9 · 3600 kJ = 32 400 kJ
b) Ersparnis: 60 kWh − 9 kWh = 51 kWh
   51 kWh · 0,42 €/kWh = 21,42 €</div><p class="answer">Mit der LED spart man pro Jahr ca. 21,42 €.</p>`
    },
    {
      title: 'A14: Schmelzsicherung',
      src: 'Elektrische Schaltungen',
      html: `<p>Erkläre, wie eine Schmelzsicherung aufgebaut ist und wie ihr Schutz funktioniert.</p>`,
      solution: `<p><b>Aufbau:</b> ein dünner Schmelzdraht in einem Keramik- oder Glaskörper (mit Sand gefüllt), in Reihe im Stromkreis.</p>
<p><b>Funktion:</b> Wird der Strom zu groß (Überlast, Kurzschluss), erwärmt sich der dünne Draht stark (Wärmewirkung des Stroms) und <b>schmilzt durch</b>. Dadurch wird der Stromkreis <b>unterbrochen</b>, bevor sich die Leitungen gefährlich erhitzen und ein Brand entsteht.</p>`
    },
    {
      title: 'A20/A21: Ungeladener Körper & Elektroskop',
      src: 'Elektrostatik',
      html: `<p>a) Auch ein ungeladener Körper besteht aus geladenen Teilchen. Beschreibe mit Fachbegriffen, warum davon normalerweise nichts zu merken ist.<br>b) Beschreibe die Funktionsweise eines Elektroskops.<br>c) Was zeigt das Elektroskop, wenn man einen positiv geladenen Gegenstand von oben nähert (ohne Berührung)?</p>`,
      solution: `<p>a) Er enthält <b>gleich viele Protonen (+) und Elektronen (−)</b>. Die Ladungen gleichen sich aus, der Körper ist nach außen <b>elektrisch neutral</b>.</p>
<p>b) Bringt man Ladung auf den Metallteller, verteilt sie sich über Stab und Zeiger. Beide sind <b>gleichnamig</b> geladen und <b>stoßen sich ab</b> → der Zeiger schlägt aus. Mehr Ladung → größerer Ausschlag.</p>
<p>c) Der positive Gegenstand zieht die frei beweglichen <b>Elektronen nach oben</b> in den Teller. Unten (Stab und Zeiger) bleibt ein Elektronenmangel, also positive Ladung. Stab und Zeiger stoßen sich ab → <b>Ausschlag</b> (Influenz). Entfernt man den Gegenstand, geht der Zeiger zurück.</p>`
    }
  ],

  quiz: [
    { q: 'In welcher Einheit misst man die <b>Ladung</b>?', a: ['Coulomb (C)', 'Ampere (A)', 'Volt (V)', 'Watt (W)'], c: 0, e: 'Q in C.' },
    { q: 'Welche Formel ist richtig?', a: ['P = U · I', 'P = U / I', 'P = I / U', 'P = U + I'], c: 0, e: 'Leistung = Spannung · Stromstärke.' },
    { q: '1 kWh sind …', a: ['3600 kJ', '1000 J', '3600 J', '60 kJ'], c: 0, e: '1000 W · 3600 s = 3 600 000 J = 3600 kJ.' },
    { q: 'Wie ist die Stromstärke in einer <b>Reihenschaltung</b>?', a: ['Überall gleich', 'Sie teilt sich auf', 'Sie ist 0', 'Sie verdoppelt sich'], c: 0, e: 'In Reihe teilt sich die Spannung, der Strom ist überall gleich.' },
    { q: 'Wie ist die Spannung in einer <b>Parallelschaltung</b>?', a: ['An jedem Zweig gleich', 'Sie teilt sich auf', 'Sie ist 0', 'Sie addiert sich'], c: 0, e: 'Parallel: U gleich, I teilt sich.' },
    { q: 'Wie schaltet man ein <b>Amperemeter</b>?', a: ['In Reihe', 'Parallel', 'Egal', 'Gar nicht'], c: 0, e: 'Der Strom muss durch das Messgerät.' },
    { q: 'In welche Richtung fließen die <b>Elektronen</b>?', a: ['Vom Minuspol zum Pluspol', 'Vom Pluspol zum Minuspol', 'Sie fließen nicht', 'Hin und her'], c: 0, e: 'Physikalische Stromrichtung: − → +.' },
    { q: 'Warum wird Strom <b>nicht verbraucht</b>?', a: ['Die Elektronen fließen im Kreis, nur die Energie wird umgewandelt', 'Weil Strom unendlich ist', 'Weil Kabel Strom speichern', 'Doch, er wird verbraucht'], c: 0, e: 'Modell Fahrradkette.' },
    { q: 'Ein 2000-W-Föhn läuft 30 min. Wie viel Energie?', a: ['1 kWh', '60 kWh', '2 kWh', '0,5 kWh'], c: 0, e: '2 kW · 0,5 h = 1 kWh.' },
    { q: 'Was macht eine <b>Schmelzsicherung</b> bei zu großem Strom?', a: ['Der Draht schmilzt und unterbricht den Kreis', 'Sie erhöht die Spannung', 'Sie speichert den Strom', 'Sie leuchtet'], c: 0, e: 'Schutz vor Überhitzung und Brand.' },
    { q: 'Gleichnamige Ladungen …', a: ['stoßen sich ab', 'ziehen sich an', 'heben sich auf', 'merken nichts voneinander'], c: 0, e: '+ und + bzw. − und − stoßen sich ab.' },
    { q: 'Was ist <b>Influenz</b>?', a: ['Ladungsverschiebung in einem Körper durch einen geladenen Körper in der Nähe', 'Eine Krankheit', 'Reibung zweier Körper', 'Magnetisierung von Eisen'], c: 0, e: 'Ohne Berührung werden Elektronen verschoben.' }
  ]
});
