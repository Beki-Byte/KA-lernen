window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: 'trafo',
  order: 6,
  title: 'Der Transformator',
  short: 'Aufbau, Funktion, U- und I-Übersetzung, Leistung, Fernübertragung',
  icon: '🔁',
  color: '#d6457a',
  ytSearch: 'Transformator einfach erklärt Windungszahl Spannung Stromstärke',
  sims: [{ id: 'trafo', title: 'Trafo-Rechentrainer' }],

  learn: [
    {
      title: 'Aufbau',
      html: `
<figure class="figure svgc"><svg viewBox="0 0 320 160" style="max-width:360px" role="img" aria-label="Aufbau eines Transformators">
<rect x="90" y="20" width="140" height="120" fill="none" stroke="#777" stroke-width="18"/>
<g stroke="#b06a00" stroke-width="3" fill="none">${[0,1,2,3,4,5,6].map(function(i){return '<ellipse cx="90" cy="'+(42+i*12)+'" rx="18" ry="5"/>';}).join('')}</g>
<g stroke="#1d4fa0" stroke-width="3" fill="none">${[0,1,2].map(function(i){return '<ellipse cx="230" cy="'+(66+i*12)+'" rx="18" ry="5"/>';}).join('')}</g>
<path d="M72 42 H20 M72 114 H20" class="stroke" stroke-width="2"/><path d="M248 66 H300 M248 90 H300" class="stroke" stroke-width="2"/>
<text x="10" y="82" font-size="11">U<tspan dy="3" font-size="8">P</tspan></text><text x="296" y="82" font-size="11">U<tspan dy="3" font-size="8">S</tspan></text>
<text x="60" y="155" font-size="11">Primärspule</text><text x="200" y="155" font-size="11">Sekundärspule</text><text x="125" y="13" font-size="11">Eisenkern</text>
</svg><figcaption>Hier: Sekundärspule mit weniger Windungen → Spannung wird heruntertransformiert</figcaption></figure>
<p>Ein Transformator (Trafo) besteht aus <b>zwei Spulen</b>, die auf einen <b>gemeinsamen, geschlossenen Eisenkern</b> gewickelt sind. Diese Spulen sind <b>elektrisch nicht miteinander verbunden</b>.</p>
<ul>
<li><b>Primärspule</b>: Hier wird die Eingangsspannung (<b>Primärspannung U<sub>P</sub></b>) angelegt. Windungszahl n<sub>P</sub> (auch N<sub>P</sub> oder n₁).</li>
<li><b>Sekundärspule</b>: Hier wird die veränderte (transformierte) <b>Sekundärspannung U<sub>S</sub></b> abgegriffen. Windungszahl n<sub>S</sub> (auch n₂).</li>
</ul>
<p>Anwendung: z. B. 230 V Netzspannung auf ungefährliche 10–20 V für eine Modellbahn oder 5 V für ein Handy-Netzteil herabsetzen.</p>`
    },
    {
      title: 'So funktioniert ein Transformator',
      html: `
<ol>
<li>An die Primärspule wird eine <b>Wechselspannung</b> angeschlossen (Primärspannung).</li>
<li>Es entsteht ein Magnetfeld, das sich <b>ständig verändert</b>.</li>
<li>Der gemeinsame <b>Eisenkern verstärkt</b> das magnetische Feld und <b>überträgt</b> es auf die Sekundärspule.</li>
<li>Durch die Magnetfeldänderungen wird in der Sekundärspule eine <b>Wechselspannung induziert</b>.</li>
</ol>
<div class="table-wrap"><table>
<tr><th>Sekundärspule hat …</th><th>Sekundärspannung</th></tr>
<tr><td>gleich viele Windungen</td><td>gleich groß</td></tr>
<tr><td><b>weniger</b> Windungen</td><td>wird <b>verringert</b> (heruntertransformiert)</td></tr>
<tr><td><b>mehr</b> Windungen</td><td>wird <b>erhöht</b> (hochtransformiert)</td></tr>
</table></div>
<div class="warn"><b>Nur mit Wechselspannung!</b> Bei Gleichspannung ist das Magnetfeld konstant → keine Änderung → in der Sekundärspule wird <b>keine</b> Spannung induziert (nur kurz beim Ein- und Ausschalten).</div>`
    },
    {
      title: 'Die Transformatorgesetze',
      html: `
<div class="formula">U<sub>P</sub> / U<sub>S</sub> = n<sub>P</sub> / n<sub>S</sub><small><b>Spannungsübersetzung</b> (idealer, <b>unbelasteter</b> Trafo): Die Spannungen verhalten sich <b>wie</b> die Windungszahlen.</small></div>
<div class="formula">I<sub>P</sub> / I<sub>S</sub> = n<sub>S</sub> / n<sub>P</sub><small><b>Stromstärkeübersetzung</b> (idealer, <b>belasteter</b> Trafo): Die Ströme verhalten sich <b>umgekehrt</b> wie die Windungszahlen.</small></div>
<p><b>Erklärung (energetisch):</b> Im Idealfall gibt die Sekundärspule genauso viel Energie ab, wie die Primärspule erhält. Die Leistungen im Primär- und Sekundärstromkreis sind also gleich:</p>
<div class="formula">P<sub>P</sub> = P<sub>S</sub> → U<sub>P</sub> · I<sub>P</sub> = U<sub>S</sub> · I<sub>S</sub> → I<sub>P</sub> / I<sub>S</sub> = U<sub>S</sub> / U<sub>P</sub> = n<sub>S</sub> / n<sub>P</sub></div>
<h3>Umgestellte Formeln</h3>
<div class="table-wrap"><table>
<tr><th>gesucht</th><th>Formel</th></tr>
<tr><td>U<sub>S</sub></td><td>U<sub>S</sub> = U<sub>P</sub> · n<sub>S</sub> / n<sub>P</sub></td></tr>
<tr><td>U<sub>P</sub></td><td>U<sub>P</sub> = U<sub>S</sub> · n<sub>P</sub> / n<sub>S</sub></td></tr>
<tr><td>n<sub>S</sub></td><td>n<sub>S</sub> = n<sub>P</sub> · U<sub>S</sub> / U<sub>P</sub></td></tr>
<tr><td>n<sub>P</sub></td><td>n<sub>P</sub> = n<sub>S</sub> · U<sub>P</sub> / U<sub>S</sub></td></tr>
<tr><td>I<sub>S</sub></td><td>I<sub>S</sub> = I<sub>P</sub> · n<sub>P</sub> / n<sub>S</sub> &nbsp; (oder U<sub>P</sub>·I<sub>P</sub> / U<sub>S</sub>)</td></tr>
<tr><td>I<sub>P</sub></td><td>I<sub>P</sub> = I<sub>S</sub> · n<sub>S</sub> / n<sub>P</sub> &nbsp; (oder U<sub>S</sub>·I<sub>S</sub> / U<sub>P</sub>)</td></tr>
</table></div>
<div class="tip"><b>Trick:</b> Erst das <b>Übersetzungsverhältnis</b> ausrechnen, z. B. n<sub>P</sub> : n<sub>S</sub> = 2000 : 50 = 40 : 1. Dann gilt: Spannung <b>÷ 40</b>, Stromstärke <b>· 40</b> (oder umgekehrt in die andere Richtung). Kontrolle: Wird die Spannung kleiner, muss der Strom größer werden!</div>`
    },
    {
      title: 'Energie und Fernübertragung',
      html: `
<ul>
<li>Ein Trafo kann die Spannung <b>oder</b> die Stromstärke erhöhen, aber <b>nie beides</b> (Energieerhaltung: P<sub>P</sub> = P<sub>S</sub>). Er erzeugt keine Energie, er wandelt nur Spannung und Strom um.</li>
<li>Reale Trafos haben <b>Verluste</b> (Erwärmung der Spulen und des Eisenkerns) → P<sub>S</sub> &lt; P<sub>P</sub>.</li>
<li><b>Fernübertragung</b>: Im Kraftwerk wird die Spannung <b>hochtransformiert</b> (z. B. 380 000 V). Bei gleicher Leistung wird die <b>Stromstärke klein</b> → in den langen Leitungen entsteht viel <b>weniger Wärme</b> (weniger Verluste). Vor Ort wird wieder auf 230 V heruntertransformiert.</li>
</ul>
<div class="example"><b>Lauffen–Frankfurt (1891):</b> Generator: 55 V, 44 kW. Hochtransformiert 1 : 160 → U = 55 V · 160 = <b>8800 V</b>. Stromstärke I = P / U = 44 000 W / 8800 V = <b>5 A</b> statt 800 A vorher.</div>`
    }
  ],

  videos: [
    { id: '75ZqBm3fU3w', title: 'Transformator einfach erklärt', desc: 'Aufbau und Funktion.' },
    { id: 'oTDR8fy7gto', title: 'Spannungs- und Stromübertragung – Transformatoren', desc: 'Einfach und anschaulich.' },
    { id: 'FBLZ-SRQrNg', title: 'Transformatorgleichung', desc: 'Versuch mit 1000, 500 und 250 Windungen.' },
    { id: 'ejAt21cLWDU', title: 'Spannungsübersetzung am Transformator', desc: 'Lernvideo für Klasse 9.' }
  ],

  tasks: [
    {
      title: 'Aufgabe 5: Trafo-Tabelle',
      src: 'Übungen KA 1',
      html: `<p>Berechne die fehlenden Größen (bei Spannungsangaben unbelastet, bei Stromstärkeangaben belastet).</p>
<div class="table-wrap"><table><tr><th></th><th>N<sub>P</sub></th><th>N<sub>S</sub></th><th>U<sub>P</sub> in V</th><th>U<sub>S</sub> in V</th><th>I<sub>P</sub> in A</th><th>I<sub>S</sub> in A</th></tr>
<tr><td>a)</td><td>2000</td><td>50</td><td>…</td><td>230</td><td>0,2</td><td>…</td></tr>
<tr><td>b)</td><td>500</td><td>…</td><td>230</td><td>6,00</td><td>…</td><td>5,0</td></tr>
<tr><td>c)</td><td>200</td><td>…</td><td>40,0</td><td>2000</td><td>2,0</td><td>…</td></tr>
<tr><td>d)</td><td>…</td><td>250</td><td>380</td><td>100</td><td>…</td><td>0,5</td></tr></table></div>`,
      solution: `<div class="calc">a) U_P = U_S · N_P/N_S = 230 V · 2000/50 = 230 V · 40 = 9200 V
   I_S = I_P · N_P/N_S = 0,2 A · 40 = 8 A
b) N_S = N_P · U_S/U_P = 500 · 6/230 ≈ 13
   I_P = I_S · N_S/N_P = 5 A · 13,04/500 ≈ 0,13 A
c) N_S = N_P · U_S/U_P = 200 · 2000/40 = 10 000
   I_S = I_P · N_P/N_S = 2 A · 200/10 000 = 0,04 A
d) N_P = N_S · U_P/U_S = 250 · 380/100 = 950
   I_P = I_S · N_S/N_P = 0,5 A · 250/950 ≈ 0,13 A</div>
<p class="small">Probe a): P = 9200 V · 0,2 A = 1840 W = 230 V · 8 A ✓</p>`
    },
    {
      title: 'Aufgabe 7: Trafo nur mit Wechselspannung',
      src: 'Übungen KA 1',
      html: `<p>a) Ein Transformator kann nur mit Wechselspannung betrieben werden. Erkläre.<br>b) Bei einem Transformator ist U₁ = 36 V, n₁ = 1200 und n₂ = 300. Berechne U₂.</p>`,
      solution: `<p><b>a)</b> In der Sekundärspule wird nur dann eine Spannung induziert, wenn sich das Magnetfeld <b>ändert</b>. Wechselspannung erzeugt in der Primärspule ein ständig wechselndes Magnetfeld. Bei Gleichspannung ist das Feld <b>konstant</b> → keine Änderung → keine Induktion (nur kurz beim Ein-/Ausschalten).</p>
<div class="calc">b) U₂ = U₁ · n₂ / n₁ = 36 V · 300 / 1200 = 9 V</div>`
    },
    {
      title: 'Aufgabe 8: Handy-Netzteil',
      src: 'Übungen KA 1',
      html: `<p>Ein Netzteil eines Smartphones hat eine Sekundärspannung von 5 V. Berechne das Verhältnis von Primärwindungszahl zu Sekundärwindungszahl.</p>`,
      solution: `<div class="calc">U_P = 230 V (Steckdose), U_S = 5 V
n_P / n_S = U_P / U_S = 230 V / 5 V = 46
→ n_P : n_S = 46 : 1</div><p class="answer">Die Primärspule hat 46-mal so viele Windungen wie die Sekundärspule.</p>`
    },
    {
      title: 'Aufgabe 9: Lauffen–Frankfurt',
      src: 'Übungen KA 1',
      html: `<p>Die erste Fernübertragung von elektrischer Energie erfolgte von Lauffen am Neckar nach Frankfurt. Jeder der drei Generatoren des Wasserkraftwerks lieferte eine Spannung von 55 V bei einer Leistung von 44 kW. Die Spannungen wurden im Verhältnis 1 : 160 hochtransformiert. Berechne Spannung und Stromstärke in der Fernleitung.</p>`,
      solution: `<div class="calc">U_S = 55 V · 160 = 8800 V
I_S = P / U_S = 44 000 W / 8800 V = 5 A
(zum Vergleich vorher: I = 44 000 W / 55 V = 800 A)</div>
<p class="answer">In der Fernleitung: 8800 V und 5 A (pro Generator; alle drei zusammen 15 A). Die Stromstärke ist 160-mal kleiner, deshalb gibt es kaum Wärmeverluste.</p>`
    },
    {
      title: 'Aufgabe 10: Alle Energieprobleme lösen?',
      src: 'Übungen KA 1',
      html: `<p>„Mit einem Trafo kann ich ja Spannungen und Stromstärke erhöhen und alle Energieprobleme der Welt lösen!“ Nimm Stellung.</p>`,
      solution: `<p>Die Aussage ist <b>falsch</b>. Ein Trafo kann die Spannung <b>oder</b> die Stromstärke erhöhen, aber <b>nicht beides gleichzeitig</b>. Beim idealen Trafo gilt P<sub>P</sub> = P<sub>S</sub>, also U<sub>P</sub> · I<sub>P</sub> = U<sub>S</sub> · I<sub>S</sub>. Wird die Spannung erhöht, sinkt die Stromstärke im gleichen Verhältnis.</p>
<p>Ein Trafo <b>erzeugt keine Energie</b>, er wandelt nur um (<b>Energieerhaltung</b>). In der Realität geht sogar ein Teil als <b>Wärme</b> verloren (P<sub>S</sub> &lt; P<sub>P</sub>). Nützlich ist er trotzdem, z. B. für die verlustarme Fernübertragung, aber Energieprobleme löst er nicht.</p>`
    },
    {
      title: 'Beschriften und Funktion erklären',
      src: 'AB 6 Der Transformator',
      html: `<p>a) Beschrifte einen Transformator mit: Eisenkern, Primärspule, Sekundärspule, Primärspannung, Sekundärspannung.<br>b) Erkläre in der richtigen Reihenfolge, wie ein Transformator funktioniert.</p>`,
      solution: `<p><b>a)</b> Links die <b>Primärspule</b> mit der angelegten <b>Primärspannung U<sub>P</sub></b>, rechts die <b>Sekundärspule</b>, an der die <b>Sekundärspannung U<sub>S</sub></b> abgegriffen wird, beide auf dem geschlossenen <b>Eisenkern</b>.</p>
<p><b>b)</b> An die Primärspule wird eine <b>Wechselspannung</b> angeschlossen (Primärspannung). Es entsteht ein Magnetfeld, das sich <b>ständig verändert</b>. Der gemeinsame Eisenkern <b>verstärkt</b> das magnetische Feld und <b>überträgt</b> es auf die Sekundärspule. Durch die Magnetfeldänderungen wird in der Sekundärspule eine <b>Wechselspannung induziert</b>. Haben beide Spulen gleich viele Windungen, ist die induzierte Spannung gleich groß. Hat die Sekundärspule weniger Windungen, wird die Sekundärspannung verringert. Hat sie mehr Windungen, wird sie erhöht.</p>`
    }
  ],

  quiz: [
    { q: 'Welche Formel gilt für die <b>Spannung</b> am Trafo?', a: ['U_P / U_S = n_P / n_S', 'U_P / U_S = n_S / n_P', 'U_P · U_S = n_P · n_S', 'U_P = U_S'], c: 0, e: 'Spannungen verhalten sich wie die Windungszahlen.' },
    { q: 'Welche Formel gilt für die <b>Stromstärke</b> am Trafo?', a: ['I_P / I_S = n_S / n_P', 'I_P / I_S = n_P / n_S', 'I_P = I_S', 'I_P · I_S = n_P'], c: 0, e: 'Umgekehrt zu den Windungszahlen!' },
    { q: 'n_P = 1200, n_S = 300, U_P = 36 V. U_S = ?', a: ['9 V', '144 V', '36 V', '4 V'], c: 0, e: '36 V · 300/1200 = 9 V.' },
    { q: 'Die Sekundärspule hat <b>mehr</b> Windungen. Was passiert?', a: ['Spannung wird erhöht, Strom verringert', 'Spannung und Strom werden erhöht', 'Spannung wird verringert', 'Nichts'], c: 0, e: 'P bleibt gleich.' },
    { q: 'Warum funktioniert ein Trafo <b>nicht</b> mit Gleichspannung?', a: ['Das Magnetfeld ist konstant, also gibt es keine Induktion', 'Gleichspannung ist zu schwach', 'Der Eisenkern schmilzt', 'Doch, er funktioniert'], c: 0, e: 'Induktion braucht Änderung.' },
    { q: 'Wozu dient der <b>Eisenkern</b>?', a: ['Er verstärkt das Magnetfeld und überträgt es auf die Sekundärspule', 'Er leitet den Strom von Spule zu Spule', 'Er kühlt den Trafo', 'Er isoliert die Spulen'], c: 0, e: 'Die Spulen sind elektrisch nicht verbunden.' },
    { q: 'Warum transformiert man für Fernleitungen <b>hoch</b>?', a: ['Kleine Stromstärke → weniger Wärmeverluste', 'Damit mehr Energie entsteht', 'Weil hohe Spannung ungefährlich ist', 'Damit der Strom schneller fließt'], c: 0, e: 'Weniger Strom = weniger Erwärmung der Leitung.' },
    { q: 'Ideal gilt beim Trafo …', a: ['P_P = P_S', 'U_P = U_S', 'I_P = I_S', 'n_P = n_S'], c: 0, e: 'Energieerhaltung.' },
    { q: 'Netzteil 230 V → 5 V. Verhältnis n_P : n_S = ?', a: ['46 : 1', '1 : 46', '5 : 230', '225 : 1'], c: 0, e: '230 / 5 = 46.' },
    { q: 'Ist die Spule mit der Eingangsspannung die …', a: ['Primärspule', 'Sekundärspule', 'Tertiärspule', 'Eisenspule'], c: 0, e: 'Primär = Eingang, sekundär = Ausgang.' }
  ]
});
