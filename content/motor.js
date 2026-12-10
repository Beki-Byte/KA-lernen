window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: 'motor',
  order: 5,
  title: 'Elektromotor & Generator',
  short: 'Stator, Rotor, Kommutator, Wechsel- und Gleichstromgenerator, Mikrofon, Lautsprecher',
  icon: '⚙️',
  color: '#2e8b57',
  ytSearch: 'Elektromotor Generator Kommutator einfach erklärt',
  sims: [{ id: 'motorgen', title: 'Begriffe-Trainer' }],

  learn: [
    {
      title: 'Motor und Generator im Vergleich',
      html: `
<div class="table-wrap"><table>
<tr><th></th><th>Elektromotor</th><th>Generator</th></tr>
<tr><td>Energieumwandlung</td><td>elektrische Energie → <b>mechanische</b> Energie (Arbeit)</td><td>mechanische Energie → <b>elektrische</b> Energie</td></tr>
<tr><td>Physikalisches Prinzip</td><td><b>Lorentzkraft</b> auf stromdurchflossene Leiter im Magnetfeld</td><td><b>Induktion</b>: Leiter/Spule wird im Magnetfeld bewegt</td></tr>
<tr><td>Beispiele</td><td>Bohrmaschine, E-Auto, Ventilator</td><td>Kraftwerk, Fahrraddynamo, Windrad</td></tr>
</table></div>
<div class="merke">Der <b>Generator</b> ist ein <b>umgekehrter Elektromotor</b>: Schickt man Strom hinein, dreht er sich (Motor). Dreht man ihn von außen, liefert er Spannung (Generator).</div>`
    },
    {
      title: 'Aufbau des Elektromotors',
      html: `
<ul>
<li><b>Stator</b>: der <b>feststehende</b> Magnet (Dauermagnet oder Elektromagnet).</li>
<li><b>Rotor</b> (Anker): die sich <b>drehende</b> Spule, also ein Elektromagnet auf der Achse.</li>
<li><b>Kommutator</b> (Polwender): besteht aus <b>zwei leitenden Halbringen</b>. Er <b>polt den Strom im Rotor nach jeder halben Umdrehung um</b>.</li>
<li><b>Schleifkontakte</b> (Bürsten): verbinden die sich drehende Spule mit der Stromquelle.</li>
</ul>
<h3>Funktionsweise</h3>
<p>Fließt Strom durch die Spule des Rotors, wirkt im Magnetfeld des Stators auf die Leiter die <b>Lorentzkraft</b>: auf einer Seite nach oben, auf der anderen nach unten → es entsteht ein <b>Drehmoment</b>, und der Rotor dreht sich. (Anders gesagt: Der Rotor ist ein Elektromagnet, seine Pole werden von den ungleichnamigen Statorpolen angezogen.)</p>
<p>Ohne Umpolung würde der Rotor nach einer halben Drehung stehen bleiben bzw. zurückpendeln. Deshalb polt der <b>Kommutator</b> die Stromrichtung nach jeder halben Umdrehung um. Dadurch kehren sich die Lorentzkräfte ebenfalls um, sodass das Drehmoment immer in die <b>gleiche Richtung</b> wirkt → dauerhafte Drehung.</p>
<h3>Stromrichtung und Drehrichtung</h3>
<ul>
<li><b>Motor mit Dauermagnet</b>: Stromrichtung umkehren → die Pole des Rotors kehren sich um, der Stator bleibt → der Motor dreht <b>andersherum</b>.</li>
<li><b>Hauptschlussmotor</b>: Statt des Dauermagneten wird ein Elektromagnet verwendet, <b>in Reihe</b> mit der Rotorspule geschaltet. Stromrichtung umkehren → <b>Stator und Rotor</b> polen sich um → Drehrichtung <b>bleibt gleich</b>. Er läuft deshalb auch mit Wechselstrom (Universalmotor).</li>
</ul>`
    },
    {
      title: 'Generator: Wechsel- und Gleichstrom',
      html: `
<p>Eine Spule (Drahtschleife) wird im Magnetfeld <b>gedreht</b>. Dabei ändert sich das Magnetfeld in der Spule ständig → es wird eine Spannung <b>induziert</b>.</p>
<div class="table-wrap"><table>
<tr><th>Wechselstromgenerator</th><th>Gleichstromgenerator</th></tr>
<tr><td>Abgriff über <b>Schleifringe</b>. Die Stromrichtung ändert sich bei jeder halben Umdrehung → Spannung geht auch in den <b>Minusbereich</b> → <b>Sinuskurve</b>.</td><td>Abgriff über einen <b>Kommutator</b>, der nach jeder halben Umdrehung umpolt → die Spannung bleibt immer <b>positiv</b> („Hügel“) → <b>pulsierende Gleichspannung</b>.</td></tr>
</table></div>
<figure class="figure svgc"><svg viewBox="0 0 320 110" style="max-width:380px" role="img" aria-label="Wechsel- und Gleichstromgenerator">
<line x1="10" y1="55" x2="150" y2="55" class="stroke"/><path d="M10 55 C 25 10, 45 10, 60 55 S 95 100, 110 55 S 135 10, 150 40" fill="none" stroke="#e08a00" stroke-width="2.5"/>
<text x="20" y="105" font-size="11">Wechselstromgenerator</text>
<line x1="170" y1="85" x2="310" y2="85" class="stroke"/><path d="M170 85 C 185 30, 205 30, 220 85 C 235 30, 255 30, 270 85 C 285 30, 300 30, 310 60" fill="none" stroke="#1d4fa0" stroke-width="2.5"/>
<text x="180" y="105" font-size="11">Gleichstromgenerator</text></svg></figure>
<p>Im Kraftwerk dreht eine Turbine (Wasser, Dampf, Wind) den Generator. Oft dreht sich dort der Magnet (Elektromagnet) in feststehenden Spulen, das Prinzip ist dasselbe.</p>`
    },
    {
      title: 'Mikrofon und Lautsprecher',
      html: `
<p>Beide haben denselben Aufbau: eine <b>Membran</b>, die fest mit einer <b>Spule</b> verbunden ist, die in das Feld eines <b>Dauermagneten</b> ragt.</p>
<ul>
<li><b>Mikrofon</b> (Generatorprinzip): Schall bringt die Membran zum <b>Schwingen</b> → die Spule bewegt sich im Magnetfeld hin und her → das Magnetfeld in der Spule ändert sich ständig → es wird eine <b>Wechselspannung</b> im Takt des Schalls induziert.</li>
<li><b>Lautsprecher</b> (Motorprinzip): Ein Wechselstrom fließt durch die Spule → im Magnetfeld wirkt die <b>Lorentzkraft</b> mal in die eine, mal in die andere Richtung → die Spule und damit die Membran schwingen → Schall.</li>
<li>Weil der Aufbau gleich ist, kann man einen Lautsprecher auch als <b>Mikrofon</b> benutzen: Spricht man hinein, bewegt sich die Spule und es wird eine Spannung induziert.</li>
</ul>`
    }
  ],

  videos: [
    { id: 'wPv6dZ9hHbY', title: 'Wie funktioniert ein Elektromotor? Gleichstrommotor erklärt', desc: 'Mit Kommutator.' },
    { id: 'hMrz_Nx999E', title: 'Der Kommutator des Elektromotors', desc: 'Warum umgepolt werden muss.' },
    { id: 'OVpuhZL08pY', title: 'Wie funktioniert ein Generator? Versuch zur Erzeugung von Wechselstrom', desc: 'Mit Experiment.' },
    { id: '7M-WS_xiPHI', title: 'Von 0° bis 360°: So entsteht Wechselspannung', desc: 'Sinuskurve Schritt für Schritt.' }
  ],

  tasks: [
    {
      title: 'Aufgabe 3: Generator und Elektromotor',
      src: 'Übungen KA 1',
      html: `<p>a) Beschreibe die Funktionsweise eines Generators.<br>b) Beschreibe die Funktionsweise eines Elektromotors.</p>`,
      solution: `<p><b>a)</b> Ein Generator wandelt <b>mechanische in elektrische Energie</b> um. Eine Spule wird im Magnetfeld gedreht (oder ein Magnet in einer Spule). Dadurch ändert sich das Magnetfeld in der Spule ständig, und es wird eine Spannung <b>induziert</b>. Über Schleifringe abgegriffen entsteht eine <b>Wechselspannung</b>, mit einem Kommutator eine (pulsierende) <b>Gleichspannung</b>.</p>
<p><b>b)</b> Ein Elektromotor wandelt <b>elektrische in mechanische Energie</b> um. Strom fließt durch die Spule des Rotors. Im Magnetfeld des Stators wirkt auf die Leiter die <b>Lorentzkraft</b> (auf beiden Seiten in entgegengesetzte Richtungen) → Drehmoment → der Rotor dreht sich. Der <b>Kommutator</b> polt den Strom nach jeder halben Umdrehung um, damit das Drehmoment immer in dieselbe Richtung wirkt.</p>`
    },
    {
      title: 'Aufgabe 4: Mikrofon und Lautsprecher',
      src: 'Übungen KA 1',
      html: `<p>a) Bei vielen Mikrofonen ist eine bewegliche Membran fest mit einer Spule verbunden. Sie ragt in das Feld eines Dauermagneten hinein. Erkläre, wie der Schall, der die Membran zum Mitschwingen bringt, eine Wechselspannung zwischen den Spulenenden bewirkt.<br>b) Erkläre, wieso man einen Lautsprecher auch als Mikrofon benutzen könnte.</p>`,
      solution: `<p><b>a)</b> Der Schall bringt die Membran zum <b>Schwingen</b>. Die fest verbundene Spule bewegt sich dadurch im Feld des Dauermagneten hin und her. So <b>ändert sich das Magnetfeld in der Spule</b> ständig → es wird eine Spannung induziert. Weil sich die Bewegungsrichtung ständig umkehrt, wechselt auch das Vorzeichen → <b>Wechselspannung</b> im Takt des Schalls.</p>
<p><b>b)</b> Ein Lautsprecher hat <b>denselben Aufbau</b> (Membran, Spule, Dauermagnet). Spricht man hinein, bewegt der Schall Membran und Spule im Magnetfeld → es wird eine Spannung induziert. Der Lautsprecher arbeitet dann umgekehrt, wie ein Generator.</p>`
    },
    {
      title: 'AB Elektromotor: Bauteile und Stromrichtung',
      src: 'AB Der Elektromotor',
      html: `<p>a) Erläutere die Funktion von Rotor, Stator, Kommutator und Schleifkontakt.<br>b) Gib begründet an, welchen Einfluss die Stromrichtung auf den Motor (mit Dauermagnet) hat.<br>c) Bei einem Hauptschlussmotor wird statt des Permanentmagneten ein Elektromagnet verwendet, der in Reihe mit der Rotorspule geschaltet ist. Welchen Einfluss hat hier die Stromrichtung?</p>`,
      solution: `<p><b>a)</b> <b>Stator</b>: feststehender Magnet. <b>Rotor</b>: sich drehender Elektromagnet. <b>Kommutator</b>: zwei leitende Halbringe, sorgt für die <b>Umpolung</b> nach jeder halben Umdrehung. <b>Schleifkontakte</b>: verbinden die drehende Spule mit der Stromquelle.</p>
<p><b>b)</b> Ändert sich die Stromrichtung, ändert sich auch die magnetische Polung des <b>Rotors</b>. Der Stator bleibt unverändert. Somit dreht sich der Rotor <b>andersherum</b>.</p>
<p><b>c)</b> Eine Änderung der Stromrichtung führt bei diesem Motor <b>sowohl im Rotor als auch im Stator</b> zu einem Wechsel der Pole. Somit ist die Drehrichtung <b>nicht</b> von der Stromrichtung abhängig.</p>`
    },
    {
      title: 'AB Generator: Wechsel- und Gleichstromgenerator',
      src: 'AB Der Generator',
      html: `<p>1. Erkläre die Wirkungsweise eines Wechselstromgenerators und skizziere den t-U-Verlauf.<br>2. Beschreibe die Wirkungsweise eines Gleichstromgenerators und skizziere den t-U-Verlauf.</p>`,
      solution: `<p><b>1.</b> Die Drahtschleife dreht sich im Magnetfeld → das Magnetfeld in ihr ändert sich ständig → Spannung wird induziert. Bei jeder halben Umdrehung ändert sich die Stromrichtung. Über <b>Schleifringe</b> abgegriffen, geht die Spannung deshalb auch in den <b>Minusbereich</b> → <b>Sinuskurve</b>.</p>
<p><b>2.</b> Gleicher Aufbau, aber mit <b>Kommutator</b>. Er polt nach jeder halben Umdrehung um, die Stromrichtung bleibt also immer gleich. Man kommt <b>nicht in den Minusbereich</b> → aneinandergereihte positive „Hügel“ (pulsierende Gleichspannung).</p>`
    },
    {
      title: 'Elektromotor: Drehrichtung mit der Drei-Finger-Regel',
      src: 'Heft',
      html: `<p>a) Wie kann man die Drehrichtung eines Elektromotors überprüfen?<br>b) Warum muss die Stromrichtung nach jeder halben Umdrehung umgepolt werden?</p>`,
      solution: `<p><b>a)</b> Mit der <b>Drei-Finger-Regel der linken Hand</b> bestimmt man die Lorentzkraft auf beide Seiten der Spule. Ergibt sich auf der rechten Seite z. B. eine Kraft nach oben und auf der linken nach unten, entsteht ein Drehmoment, z. B. gegen den Uhrzeigersinn.</p>
<p><b>b)</b> Nach einer halben Umdrehung haben die Seiten der Spule getauscht. Bliebe der Strom gleich, würden die Kräfte die Spule zurückdrehen. Durch das <b>Umpolen</b> kehren sich die Lorentzkräfte ebenfalls um, sodass das Drehmoment immer in die gleiche Richtung wirkt → dauerhafte Drehung.</p>`
    }
  ],

  quiz: [
    { q: 'Welches Prinzip nutzt der <b>Elektromotor</b>?', a: ['Lorentzkraft', 'Induktion', 'Elektrostatik', 'Reibung'], c: 0, e: 'Generator = Induktion.' },
    { q: 'Was macht der <b>Kommutator</b>?', a: ['Er polt den Strom nach jeder halben Umdrehung um', 'Er erzeugt das Magnetfeld', 'Er misst die Spannung', 'Er kühlt den Motor'], c: 0, e: 'Zwei Halbringe als Polwender.' },
    { q: 'Was ist der <b>Stator</b>?', a: ['Der feststehende Magnet', 'Die sich drehende Spule', 'Der Schleifkontakt', 'Die Achse'], c: 0, e: 'Rotor = dreht sich.' },
    { q: 'Ein Generator wandelt …', a: ['mechanische in elektrische Energie um', 'elektrische in mechanische Energie um', 'Wärme in Licht um', 'Spannung in Strom um'], c: 0, e: 'Umgekehrter Motor.' },
    { q: 'Welche Spannung liefert ein Generator mit <b>Schleifringen</b>?', a: ['Wechselspannung', 'Gleichspannung', 'Keine', 'Konstante Spannung'], c: 0, e: 'Mit Kommutator: pulsierende Gleichspannung.' },
    { q: 'Motor mit Dauermagnet, Strom wird umgepolt. Folge?', a: ['Er dreht andersherum', 'Er dreht gleich weiter', 'Er bleibt stehen', 'Er wird schneller'], c: 0, e: 'Nur der Rotor polt sich um.' },
    { q: 'Warum dreht sich ein <b>Hauptschlussmotor</b> bei Umpolung gleich weiter?', a: ['Stator und Rotor polen sich beide um', 'Weil er keinen Kommutator hat', 'Weil er einen Dauermagneten hat', 'Weil er keinen Strom braucht'], c: 0, e: 'Stator-Elektromagnet in Reihe mit dem Rotor.' },
    { q: 'Ein Mikrofon funktioniert nach dem Prinzip …', a: ['des Generators (Induktion)', 'des Motors (Lorentzkraft)', 'der Sicherung', 'des Elektroskops'], c: 0, e: 'Schall bewegt die Spule → Spannung.' },
    { q: 'Wozu dienen die <b>Schleifkontakte</b>?', a: ['Sie verbinden die drehende Spule mit dem Stromkreis', 'Sie bremsen den Motor', 'Sie verstärken das Magnetfeld', 'Sie messen die Drehzahl'], c: 0, e: 'Auch Bürsten genannt.' }
  ]
});
