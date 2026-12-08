/* Inhalte des Lernpfads „Labor e“
 * Mathematik in $…$ (inline) bzw. $$…$$ (abgesetzt), gesetzt mit KaTeX.
 * R`…` = String.raw, damit Backslashes (\frac, \cdot …) erhalten bleiben.
 */
(function (global) {
  'use strict';
  var R = String.raw;

  var CODEWORT = 'ANTIDOT';

  var INTRO = R`
    <p><strong>Montag, 07:58 Uhr, Forschungszentrum „Labor e“.</strong> Du beginnst heute dein Praktikum in der Mikrobiologie.
    Kaum hast du deinen Laborkittel angezogen, heulen die Sirenen los.</p>
    <p>Im Inkubator wächst die Bakterienkultur <em>Bacillus rapidus</em> völlig unkontrolliert. Das Steuerungssystem
    ist abgestürzt und alle Türen sind verriegelt. Nur die Labor-KI <strong>E.V.A.</strong> (Exponentielle Versuchs-Assistenz) läuft noch.</p>
    <p>E.V.A. kann die Türen öffnen, aber nur, wenn jemand die mathematischen Prüfungen im jeweiligen Raum besteht.
    In jedem Raum erhältst du einen <strong>Buchstaben des Notfall-Codes</strong>. Mit dem vollständigen Codewort
    startest du im Kontrollraum das Gegenmittel.</p>
    <p class="hinweis-heft">📓 <strong>Leg dein Heft bereit.</strong> Bei den Heft-Checkpoints rechnest du schriftlich mit Rechenweg
    und vergleichst danach mit der Musterlösung.</p>`;

  var STATIONS = [
    /* ---------------------------------------------------------------- 1 */
    {
      id: 's1', nr: 1, title: 'Eingangsschleuse', icon: '🚪', letter: 'A', minutes: 10,
      topic: 'Wiederholung: exponentielles Wachstum',
      blocks: [
        { type: 'story', html: R`Willkommen! Ich bin E.V.A. Bevor ich dich in den Laborbereich lasse, prüfe ich, ob du die Grundlagen zum exponentiellen Wachstum noch beherrschst. Das ist Stoff aus der Mittelstufe und der EF.` },
        { type: 'info', title: 'Erinnerung', html: R`
          <p>Eine Funktion $f$ mit $f(x)=a\cdot b^x$ (mit $a\neq 0$, $b>0$, $b\neq 1$) heißt <strong>Exponentialfunktion</strong>.</p>
          <ul>
            <li>$a=f(0)$ ist der Anfangswert, also der Schnittpunkt mit der $y$-Achse $P(0/a)$.</li>
            <li>$b$ ist der <strong>Wachstumsfaktor</strong>: Pro Schritt wird der Bestand mit $b$ multipliziert.</li>
            <li>Bei einer Zunahme um $p\,\%$ gilt $b=1+\frac{p}{100}$, bei einer Abnahme um $p\,\%$ gilt $b=1-\frac{p}{100}$.</li>
          </ul>` },
        { type: 'task', kind: 'num', id: 's1-tab', title: 'Tabelle ergänzen',
          prompt: R`Die Tabelle beschreibt einen exponentiellen Vorgang.
            <table class="wtab"><tr><th>$n$</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>
            <tr><th>$B(n)$</th><td>2</td><td>6</td><td>18</td><td>?</td></tr></table>
            Welcher Wert gehört in die leere Zelle?`,
          label: R`B(3) =`, answer: 54, tol: 0,
          hints: [R`Bestimme zuerst den Faktor, mit dem man von einem Wert zum nächsten kommt: $6:2=\;?$`, R`Der Faktor ist $3$. Rechne also $18\cdot 3$.`] },
        { type: 'task', kind: 'mc', id: 's1-fkt', title: 'Die Kultur um 8 Uhr',
          prompt: R`Um 8:00 Uhr enthielt die Kultur 1000 Bakterien. Ihre Anzahl <strong>verdreifacht</strong> sich jede Stunde. Welcher Term beschreibt die Anzahl $N(t)$ nach $t$ Stunden?`,
          options: [
            { t: R`$N(t)=1000\cdot 3^t$`, ok: true, fb: R`Richtig: Anfangswert 1000, Wachstumsfaktor 3.` },
            { t: R`$N(t)=1000+3t$`, fb: R`Das ist lineares Wachstum: Pro Stunde kämen nur 3 Bakterien hinzu.` },
            { t: R`$N(t)=3\cdot 1000^t$`, fb: R`Hier sind Anfangswert und Wachstumsfaktor vertauscht.` },
            { t: R`$N(t)=1000\cdot t^3$`, fb: R`Das ist eine Potenzfunktion: Die Variable steht in der Basis statt im Exponenten.` }
          ] },
        { type: 'task', kind: 'mc', id: 's1-faktor', title: 'Wachstumsfaktor',
          prompt: R`Der Wert eines Laborgeräts nimmt jährlich um 20 % ab. Wie groß ist der Wachstumsfaktor $b$?`,
          options: [
            { t: R`$b=0{,}8$`, ok: true, fb: R`Genau: $b=1-\frac{20}{100}=0{,}8$. Nach einem Jahr sind noch 80 % übrig.` },
            { t: R`$b=0{,}2$`, fb: R`Dann blieben nur 20 % übrig. Es werden aber 20 % <em>abgezogen</em>.` },
            { t: R`$b=1{,}2$`, fb: R`Das wäre eine Zunahme um 20 %.` },
            { t: R`$b=-0{,}2$`, fb: R`Ein Wachstumsfaktor ist immer positiv.` }
          ] },
        { type: 'task', kind: 'select', id: 's1-eig', title: 'Verlauf erkennen',
          html: R`Für $f(x)=a\cdot b^x$ mit $a>0$ gilt: Ist $b>1$, so ist der Graph [[0]]. Ist $0\lt b\lt 1$, so ist der Graph [[1]]. Der Graph schneidet die $y$-Achse im Punkt [[2]].`,
          gaps: [
            { opts: ['streng monoton steigend', 'streng monoton fallend', 'konstant'], ok: 0 },
            { opts: ['streng monoton steigend', 'streng monoton fallend', 'konstant'], ok: 1 },
            { opts: ['P(0/a)', 'P(0/b)', 'P(0/1)', 'P(a/0)'], ok: 0 }
          ] }
      ],
      outro: R`Sauber! Die Eingangsschleuse öffnet sich. Weiter geht es ins Messlabor.`
    },

    /* ---------------------------------------------------------------- 2 */
    {
      id: 's2', nr: 2, title: 'Messlabor', icon: '🔬', letter: 'N', minutes: 20,
      topic: 'Ableitung von Exponentialfunktionen entdecken',
      blocks: [
        { type: 'story', html: R`Um das Wachstum zu stoppen, müssen wir wissen, wie <strong>schnell</strong> die Kultur wächst. Gesucht ist also die momentane Änderungsrate, die <strong>Ableitung</strong>. Das Problem: Für Exponentialfunktionen kennst du noch gar keine Ableitungsregel.` },
        { type: 'task', kind: 'mc', id: 's2-carla', title: 'Stolperstelle',
          prompt: R`Carla leitet $f(x)=5^x$ ab und schreibt: $f'(x)=x\cdot 5^{x-1}$. Hat sie recht?`,
          options: [
            { t: R`Ja, das ist die Potenzregel.`, fb: R`Vorsicht: Die Potenzregel $(x^n)'=n\cdot x^{n-1}$ gilt nur, wenn die <strong>Variable in der Basis</strong> steht und der Exponent eine feste Zahl ist. Bei $5^x$ ist es genau umgekehrt.` },
            { t: R`Nein. Bei $5^x$ steht die Variable im Exponenten, deshalb gilt die Potenzregel hier nicht.`, ok: true, fb: R`Richtig! Wir brauchen eine neue Regel. Die finden wir jetzt im Messlabor.` }
          ] },
        { type: 'ggb', id: 'ggb-mess', title: 'Messgerät: Funktion und Ableitung',
          html: R`<p>Das Messgerät zeigt den Graphen von $f(x)=b^x$ (blau) und den Graphen der Ableitung $f'$ (rot). Am Messpunkt $x=s$ wird das Verhältnis $q=\frac{f'(s)}{f(s)}$ angezeigt.</p>
            <ol><li>Stelle den Schieberegler auf $b=2$.</li>
            <li>Verschiebe den Messpunkt mit dem Regler $s$ und beobachte $q$.</li>
            <li>Wiederhole das für $b=3$.</li></ol>`,
          ggb: {
            view: [-3, 3.5, -1, 9],
            commands: [
              'b = Slider(1.2, 4, 0.01)', 'SetValue(b, 2)',
              's = Slider(-2, 2.5, 0.1)', 'SetValue(s, 1)',
              'f(x) = b^x', "g(x) = Derivative(f)",
              'P = (s, f(s))', 'Q = (s, g(s))',
              'q = g(s) / f(s)'
            ],
            colors: { f: [21, 101, 192], g: [198, 40, 40], P: [21, 101, 192], Q: [198, 40, 40] },
            fixed: ['f', 'g', 'P', 'Q', 'q']
          } },
        { type: 'task', kind: 'num', id: 's2-q2', title: 'Messwert 1',
          prompt: R`Welchen Wert hat $q$ für $b=2$? (Gib zwei Nachkommastellen an.)`,
          label: R`q \approx`, answer: 0.693, tol: 0.012,
          hints: [R`Stelle $b$ genau auf 2. Du kannst im Algebrafenster auch direkt auf die Zahl tippen und $2$ eintippen.`] },
        { type: 'task', kind: 'mc', id: 's2-konst', title: 'Beobachtung',
          prompt: R`Was passiert mit $q$, wenn du bei festem $b$ den Messpunkt $s$ verschiebst?`,
          options: [
            { t: R`$q$ bleibt immer gleich.`, ok: true, fb: R`Genau! Das Verhältnis von Ableitung und Funktion hängt <em>nicht</em> von der Stelle ab.` },
            { t: R`$q$ wird größer, je weiter rechts der Punkt liegt.`, fb: R`Schau noch einmal genau hin: $f(s)$ und $f'(s)$ werden zwar beide größer, ihr <em>Verhältnis</em> aber nicht.` },
            { t: R`$q$ ist immer gleich $s$.`, fb: R`Verschiebe $s$ einmal deutlich und vergleiche $q$ dabei mit $s$.` }
          ] },
        { type: 'task', kind: 'num', id: 's2-q3', title: 'Messwert 2',
          prompt: R`Welchen Wert hat $q$ für $b=3$? (zwei Nachkommastellen)`,
          label: R`q \approx`, answer: 1.0986, tol: 0.012 },
        { type: 'info', title: 'Erkenntnis aus dem Messlabor', html: R`
          <p>Für $f(x)=b^x$ gilt an <strong>jeder</strong> Stelle $\frac{f'(x)}{f(x)}=q$, also</p>
          $$f'(x)=q\cdot f(x)=q\cdot b^x.$$
          <p>Die Ableitung einer Exponentialfunktion ist also wieder eine Exponentialfunktion, nur mit dem Faktor $q$ gestreckt. Für $b=2$ ist $q\approx 0{,}69$ und $f'$ liegt <em>unter</em> $f$. Für $b=3$ ist $q\approx 1{,}10$ und $f'$ liegt <em>über</em> $f$.</p>` },
        { type: 'details', summary: 'Für Profis: Warum ist q konstant?', html: R`
          <p>Mit dem Differenzialquotienten und dem Potenzgesetz $b^{x+h}=b^x\cdot b^h$ gilt:</p>
          $$f'(x)=\lim_{h\to 0}\frac{b^{x+h}-b^x}{h}=\lim_{h\to 0}\frac{b^x\left(b^h-1\right)}{h}=b^x\cdot\lim_{h\to 0}\frac{b^h-1}{h}=b^x\cdot f'(0).$$
          <p>Der Faktor $q=f'(0)$ hängt also nur von der Basis $b$ ab, nicht von $x$.</p>` }
      ],
      outro: R`Hervorragende Messarbeit! Mir fällt etwas auf: Für $b=2$ ist $q\lt 1$, für $b=3$ ist $q>1$. Dazwischen muss es eine besondere Basis geben …`
    },

    /* ---------------------------------------------------------------- 3 */
    {
      id: 's3', nr: 3, title: 'Die geheime Basis', icon: '🔐', letter: 'T', minutes: 15,
      topic: 'Die eulersche Zahl e',
      blocks: [
        { type: 'story', html: R`Im Tresorraum liegt eine Notiz von Professor Euler: <em>„Es gibt eine Basis, deren Exponentialfunktion beim Ableiten sich selbst ergibt.“</em> Finde diese Basis, dann öffnet sich der Tresor.` },
        { type: 'task', kind: 'mc', id: 's3-bed', title: 'Was suchen wir?',
          prompt: R`Wir suchen eine Basis $b$ mit $q=1$. Was bedeutet das für $f$ und $f'$?`,
          options: [
            { t: R`$f'(x)=f(x)$ für alle $x$, die Graphen liegen genau übereinander.`, ok: true, fb: R`Richtig, denn $f'(x)=q\cdot f(x)=1\cdot f(x)$.` },
            { t: R`$f'(x)=1$ für alle $x$.`, fb: R`Dann wäre $f$ eine Gerade mit Steigung 1. Erinnere dich: $f'(x)=q\cdot f(x)$.` },
            { t: R`$f(x)=1$ für alle $x$.`, fb: R`Erinnere dich an die Erkenntnis aus dem Messlabor: $f'(x)=q\cdot f(x)$.` }
          ] },
        { type: 'ggb', id: 'ggb-basis', title: 'Suche nach der geheimen Basis',
          html: R`<p>Verändere $b$ so lange, bis der rote Graph von $f'$ genau auf dem blauen Graphen von $f$ liegt und $q=1$ ist. Tipp: Du kannst auf den Wert von $b$ tippen und ihn direkt eingeben.</p>`,
          ggb: {
            view: [-3, 3, -1, 8],
            commands: [
              'b = Slider(2, 3.5, 0.01)', 'SetValue(b, 2.3)',
              'f(x) = b^x', 'g(x) = Derivative(f)',
              'q = g(0) / f(0)'
            ],
            colors: { f: [21, 101, 192], g: [198, 40, 40] },
            fixed: ['f', 'g', 'q']
          } },
        { type: 'task', kind: 'num', id: 's3-b', title: 'Die geheime Basis',
          prompt: R`Für welchen Wert von $b$ ist $q=1$? Gib $b$ auf zwei Nachkommastellen an.`,
          label: R`b \approx`, answer: 2.718, tol: 0.012,
          hints: [R`Die gesuchte Basis liegt zwischen 2,5 und 3.`, R`Probiere Werte zwischen 2,70 und 2,75 und beobachte, wann $q$ von unter 1 auf über 1 springt.`] },
        { type: 'info', title: 'Wissen: Die natürliche Exponentialfunktion', html: R`
          <p>Die gesuchte Basis heißt <strong>eulersche Zahl</strong>
          $$e\approx 2{,}718281828\ldots$$
          Sie ist irrational, ihre Dezimaldarstellung bricht also nie ab und wird nicht periodisch. Benannt ist sie nach dem Schweizer Mathematiker Leonhard Euler (1707–1783).</p>
          <p>Die Funktion $f$ mit $f(x)=e^x$ heißt <strong>natürliche Exponentialfunktion</strong> (kurz: e-Funktion). Für sie gilt:</p>
          $$f(x)=e^x\quad\Rightarrow\quad f'(x)=e^x$$
          <p>Sie ist die einzige Exponentialfunktion, die beim Ableiten wieder sich selbst ergibt.</p>
          <p class="klein">In GeoGebra gibst du $e^x$ als <code>e^x</code> oder <code>exp(x)</code> ein.</p>` },
        { type: 'task', kind: 'num', id: 's3-e2', title: 'Rechnen mit e',
          prompt: R`Berechne $e^2$ mit GeoGebra und runde auf zwei Nachkommastellen.`,
          label: R`e^2 \approx`, answer: 7.389, tol: 0.006 },
        { type: 'task', kind: 'mc', id: 's3-irr', title: 'Kurz nachgedacht',
          prompt: R`Mira sagt: „Dann ist $e$ eben $2{,}72$.“ Was ist richtig?`,
          options: [
            { t: R`$2{,}72$ ist nur ein gerundeter Näherungswert, $e$ hat unendlich viele Nachkommastellen ohne Periode.`, ok: true, fb: R`Genau. Für exakte Rechnungen schreibt man daher einfach $e$.` },
            { t: R`Mira hat recht, $e=2{,}72$ ist exakt.`, fb: R`Dann wäre $e$ eine rationale Zahl. Schau noch einmal in den Wissenskasten.` },
            { t: R`$e$ ist eine periodische Dezimalzahl.`, fb: R`Periodische Dezimalzahlen sind rational. $e$ ist aber irrational.` }
          ] }
      ],
      outro: R`Der Tresor ist offen! Mit der e-Funktion haben wir jetzt das wichtigste Werkzeug. Im Archiv lernst du, wie man damit rechnet.`
    },

    /* ---------------------------------------------------------------- 4 */
    {
      id: 's4', nr: 4, title: 'Archiv', icon: '🗄️', letter: 'I', minutes: 20,
      topic: 'Ableitungen mit der e-Funktion',
      blocks: [
        { type: 'story', html: R`Im Archiv liegen die alten Wachstumsprotokolle. Die Modellfunktionen enthalten alle die e-Funktion. Leite sie ab, damit ich die Wachstumsgeschwindigkeiten berechnen kann.` },
        { type: 'info', title: 'Regeln', html: R`
          <p>Die bekannten Ableitungsregeln gelten weiterhin:</p>
          <ul>
            <li><strong>Faktorregel:</strong> $f(x)=c\cdot e^x\;\Rightarrow\; f'(x)=c\cdot e^x$</li>
            <li><strong>Summenregel:</strong> Jeder Summand wird einzeln abgeleitet, eine Konstante fällt weg.</li>
          </ul>
          <p class="klein"><strong>Eingabetipp:</strong> Schreibe $e^x$ als <code>e^x</code>. Steht im Exponenten mehr als ein Zeichen, setze Klammern, z. B. <code>e^(3x-2)</code>. Unter dem Eingabefeld siehst du, wie dein Term verstanden wird.</p>` },
        { type: 'task', kind: 'term', id: 's4-a', title: 'Protokoll A', prompt: R`$f(x)=5e^x$`, label: R`f'(x) =`, answer: '5e^x',
          wrongs: [{ a: 'e^x', fb: R`Der Faktor 5 bleibt beim Ableiten erhalten (Faktorregel).` }, { a: '5', fb: R`Die e-Funktion fällt beim Ableiten nicht weg: $(e^x)'=e^x$.` }] },
        { type: 'task', kind: 'term', id: 's4-b', title: 'Protokoll B', prompt: R`$f(x)=e^x+7$`, label: R`f'(x) =`, answer: 'e^x',
          wrongs: [{ a: 'e^x+7', fb: R`Die Konstante 7 fällt beim Ableiten weg.` }, { a: 'e^x+1', fb: R`Die Ableitung einer Konstanten ist 0.` }] },
        { type: 'task', kind: 'term', id: 's4-c', title: 'Protokoll C', prompt: R`$f(t)=-3e^t$`, label: R`f'(t) =`, answer: '-3e^t',
          wrongs: [{ a: '3e^t', fb: R`Achte auf das Vorzeichen: Der Faktor $-3$ bleibt erhalten.` }] },
        { type: 'task', kind: 'term', id: 's4-d', title: 'Protokoll D', prompt: R`$f(x)=8-e^x$`, label: R`f'(x) =`, answer: '-e^x',
          wrongs: [{ a: 'e^x', fb: R`Vor $e^x$ steht ein Minus. Das bleibt beim Ableiten erhalten.` }, { a: '8-e^x', fb: R`Die Konstante 8 fällt beim Ableiten weg.` }] },
        { type: 'task', kind: 'term', id: 's4-e', title: 'Protokoll E', prompt: R`$f(x)=3e^x-8x^2+2e^x-4x$`, label: R`f'(x) =`, answer: '5e^x-16x-4',
          hints: [R`Fasse zuerst zusammen: $3e^x+2e^x=5e^x$.`, R`Leite dann summandenweise ab: $(-8x^2)'=-16x$ und $(-4x)'=-4$.`] },
        { type: 'task', kind: 'mc', id: 's4-stolper', title: 'Stolperstelle',
          prompt: R`Severin und Clara leiten $f(x)=e^x-e$ ab.<br>Severin: $f'(x)=e^x-1$ &nbsp;&nbsp;&nbsp; Clara: $f'(x)=e^x-e$<br>Welche Ableitung ist richtig?`,
          options: [
            { t: R`Severin hat recht.`, fb: R`Severin hat $e$ wie die Variable $x$ behandelt. $e\approx 2{,}718$ ist aber eine feste Zahl.` },
            { t: R`Clara hat recht.`, fb: R`Clara hat $e$ wie $e^x$ behandelt. $e$ allein ist aber nur eine Konstante.` },
            { t: R`Beide liegen falsch: $f'(x)=e^x$.`, ok: true, fb: R`Richtig! $e$ ist eine Konstante und fällt beim Ableiten weg.` }
          ] },
        { type: 'task', kind: 'mc', id: 's4-112', title: 'Rekordverdächtig',
          prompt: R`Wie lautet die 112. Ableitung von $f(x)=e^x$?`,
          options: [
            { t: R`$f^{(112)}(x)=e^x$`, ok: true, fb: R`Genau. Egal wie oft du ableitest, $e^x$ bleibt $e^x$.` },
            { t: R`$f^{(112)}(x)=112\,e^x$`, fb: R`Beim Ableiten von $e^x$ entsteht kein Faktor. Leite zweimal hintereinander ab und schau, was passiert.` },
            { t: R`$f^{(112)}(x)=0$`, fb: R`Bei ganzrationalen Funktionen kommt irgendwann 0 heraus, bei $e^x$ nicht.` }
          ] },
        { type: 'task', kind: 'heft', id: 's4-heft', title: 'Heft-Checkpoint',
          prompt: R`Bestimme im Heft die erste und die zweite Ableitung mit Rechenweg:
            <br>a) $f(x)=\frac{1}{2}e^x+x^3$ &nbsp;&nbsp;&nbsp; b) $f(x)=4x-2e^x+e^2$`,
          solution: R`
            <p>a) $f'(x)=\frac{1}{2}e^x+3x^2$, &nbsp; $f''(x)=\frac{1}{2}e^x+6x$</p>
            <p>b) $f'(x)=4-2e^x$ (denn $e^2\approx 7{,}39$ ist eine Konstante), &nbsp; $f''(x)=-2e^x$</p>` }
      ],
      outro: R`Alle Protokolle sind ausgewertet. Als Nächstes scannen wir den Graphen der e-Funktion genauer.`
    },

    /* ---------------------------------------------------------------- 5 */
    {
      id: 's5', nr: 5, title: 'Eigenschaften-Scanner', icon: '📡', letter: 'D', minutes: 25,
      topic: 'Eigenschaften des Graphen von f(x) = eˣ',
      blocks: [
        { type: 'story', html: R`Der Scanner untersucht den Graphen der e-Funktion. Ich brauche ein vollständiges Profil: Wo verläuft er, wie steil ist er und wie verhält er sich am Rand?` },
        { type: 'ggb', id: 'ggb-scan', title: 'Scanner: Graph und Tangente',
          html: R`<p>Der Punkt $P$ liegt auf dem Graphen von $f(x)=e^x$. Mit dem Regler $s$ verschiebst du ihn. Angezeigt werden der Funktionswert $y_P=f(s)$ und die Tangentensteigung $m=f'(s)$.</p>`,
          ggb: {
            view: [-4, 3, -1.5, 7],
            commands: [
              's = Slider(-3, 2, 0.1)', 'SetValue(s, 1)',
              'f(x) = exp(x)', 'P = (s, f(s))',
              't = Tangent(P, f)',
              'y_P = f(s)', "m = f'(s)"
            ],
            colors: { f: [21, 101, 192], P: [21, 101, 192], t: [230, 81, 0] },
            fixed: ['f', 't', 'y_P', 'm']
          } },
        { type: 'task', kind: 'mc', id: 's5-tan', title: 'Was fällt dir auf?',
          prompt: R`Vergleiche $y_P$ und $m$ für verschiedene Werte von $s$.`,
          options: [
            { t: R`Die Tangentensteigung ist an jeder Stelle gleich dem Funktionswert.`, ok: true, fb: R`Genau, das ist die Bedeutung von $f'(x)=f(x)$: Der Graph ist überall genauso steil, wie er hoch ist.` },
            { t: R`Die Tangentensteigung ist immer 1.`, fb: R`Das gilt nur an der Stelle $s=0$. Verschiebe den Punkt.` },
            { t: R`Die Tangentensteigung ist immer kleiner als der Funktionswert.`, fb: R`Schau dir die Zahlen noch einmal genau an.` }
          ] },
        { type: 'task', kind: 'term', id: 's5-tang0', title: 'Tangente im y-Achsenabschnitt',
          prompt: R`Bestimme die Gleichung der Tangente an den Graphen von $f(x)=e^x$ an der Stelle $x=0$.`,
          label: R`t(x) =`, answer: 'x+1',
          hints: [R`Es gilt $f(0)=e^0=1$, der Berührpunkt ist also $P(0/1)$.`, R`Die Steigung ist $m=f'(0)=e^0=1$. Setze in $t(x)=m\cdot x+n$ ein.`],
          wrongs: [{ a: 'x', fb: R`Die Steigung stimmt, aber die Tangente muss durch $P(0/1)$ gehen.` }, { a: 'e^x', fb: R`Gesucht ist eine Gerade der Form $t(x)=mx+n$.` }] },
        { type: 'task', kind: 'select', id: 's5-profil', title: 'Das Profil des Graphen',
          html: R`<p>Nutze das Applet. Verschiebe dazu auch die Ansicht mit zwei Fingern.</p>
            <ul class="profil">
              <li>Definitionsbereich: [[0]]</li>
              <li>Wertebereich: [[1]]</li>
              <li>Schnittpunkt mit der $y$-Achse: [[2]]</li>
              <li>Nullstellen: [[3]]</li>
              <li>Monotonie: Der Graph ist [[4]].</li>
              <li>Krümmung: Der Graph ist [[5]].</li>
              <li>Für $x\to -\infty$ gilt: [[6]]</li>
              <li>Für $x\to +\infty$ gilt: [[7]]</li>
              <li>Waagerechte Asymptote: [[8]]</li>
            </ul>`,
          gaps: [
            { opts: ['alle reellen Zahlen ℝ', 'nur positive Zahlen', 'nur x ≥ 0'], ok: 0 },
            { opts: ['alle reellen Zahlen ℝ', 'alle positiven Zahlen (y > 0)', 'y ≥ 1'], ok: 1 },
            { opts: ['P(0/0)', 'P(0/1)', 'P(0/e)', 'P(1/0)'], ok: 1 },
            { opts: ['keine', 'x = 0', 'x = 1'], ok: 0 },
            { opts: ['streng monoton steigend', 'streng monoton fallend', 'erst fallend, dann steigend'], ok: 0 },
            { opts: ['linksgekrümmt', 'rechtsgekrümmt', 'erst rechts-, dann linksgekrümmt'], ok: 0 },
            { opts: ['f(x) → 0', 'f(x) → −∞', 'f(x) → 1'], ok: 0 },
            { opts: ['f(x) → +∞', 'f(x) → e', 'f(x) → 0'], ok: 0 },
            { opts: ['y = 0 (die x-Achse)', 'x = 0 (die y-Achse)', 'y = 1', 'keine'], ok: 0 }
          ] },
        { type: 'task', kind: 'heft', id: 's5-heft', title: 'Heft-Checkpoint: Begründen',
          prompt: R`Begründe im Heft mithilfe der Ableitungen, dass der Graph von $f(x)=e^x$
            <br>a) streng monoton steigend und linksgekrümmt ist,
            <br>b) keine Extrempunkte und keine Wendepunkte besitzt.`,
          solution: R`
            <p>Es gilt $f'(x)=e^x$ und $f''(x)=e^x$. Da $e^x>0$ für alle $x\in\mathbb{R}$ gilt, folgt:</p>
            <p>a) $f'(x)>0$ für alle $x$, also ist der Graph streng monoton steigend. Wegen $f''(x)>0$ für alle $x$ ist er linksgekrümmt.</p>
            <p>b) Die notwendige Bedingung $f'(x)=0$ ist nie erfüllt, weil $e^x=0$ keine Lösung hat. Also gibt es keine Extrempunkte. Ebenso hat $f''(x)=0$ keine Lösung, also gibt es keine Wendepunkte.</p>` },
        { type: 'info', title: 'Wissen: Eigenschaften der e-Funktion', html: R`
          <div class="zwei">
            <div>
              <ul>
                <li>$D=\mathbb{R}$, Wertebereich $W=\{y\mid y>0\}$</li>
                <li>Keine Nullstellen, Schnittpunkt mit der $y$-Achse $P(0/1)$</li>
                <li>Streng monoton steigend und linksgekrümmt, denn $f'(x)=f''(x)=e^x>0$</li>
                <li>Keine Extrem- und keine Wendepunkte</li>
                <li>$x\to-\infty$: $f(x)\to 0$, Asymptote $y=0$<br>$x\to+\infty$: $f(x)\to+\infty$</li>
                <li>An jeder Stelle gilt: Tangentensteigung = Funktionswert</li>
              </ul>
            </div>
            <div class="plot" data-plot='{"fns":["exp(x)"],"view":[-4,2.5,-1,6],"labels":["f"],"points":[[0,1,"P(0/1)"]]}'></div>
          </div>` }
      ],
      outro: R`Profil vollständig! Nächster Raum: die Spiegelkammer. Dort ist alles etwas verdreht …`
    },

    /* ---------------------------------------------------------------- 6 */
    {
      id: 's6', nr: 6, title: 'Spiegelkammer', icon: '🪞', letter: 'O', minutes: 25,
      topic: 'Spiegeln, Strecken, Verschieben',
      blocks: [
        { type: 'story', html: R`In der Spiegelkammer werden die Messkurven gespiegelt, gestreckt und verschoben. Die Sensoren liefern deshalb ganz unterschiedliche Graphen. Ordne sie richtig zu, sonst bleibt die Tür zu.` },
        { type: 'ggb', id: 'ggb-spiegel', title: 'Spiegelkammer',
          html: R`<p>Der graue Graph gehört zu $f(x)=e^x$, der blaue zu $g(x)=a\cdot e^{k\cdot(x-c)}+d$. Untersuche mit den Reglern:</p>
            <ol><li>Was bewirkt $a=-1$? Was bewirkt $k=-1$?</li>
            <li>Was bewirken $c$ und $d$? Achte auch auf die rote Asymptote.</li></ol>`,
          ggb: {
            view: [-5, 5, -5, 6],
            commands: [
              'a = Slider(-3, 3, 0.5)', 'SetValue(a, 1)',
              'k = Slider(-1, 1, 2)', 'SetValue(k, 1)',
              'c = Slider(-4, 4, 0.5)', 'SetValue(c, 0)',
              'd = Slider(-4, 4, 0.5)', 'SetValue(d, 0)',
              'f(x) = exp(x)',
              'g(x) = a exp(k (x - c)) + d',
              'h: y = d'
            ],
            colors: { f: [150, 150, 150], g: [21, 101, 192], h: [198, 40, 40] },
            dashed: ['h'],
            fixed: ['f', 'g', 'h']
          } },
        { type: 'info', title: 'Wissen: Transformationen', html: R`
          <table class="trafo">
            <tr><th>Funktionsterm</th><th>Veränderung des Graphen von $f(x)=e^x$</th></tr>
            <tr><td>$-e^x$</td><td>Spiegelung an der $x$-Achse</td></tr>
            <tr><td>$e^{-x}$</td><td>Spiegelung an der $y$-Achse</td></tr>
            <tr><td>$-e^{-x}$</td><td>Spiegelung an beiden Achsen (Punktspiegelung am Ursprung)</td></tr>
            <tr><td>$a\cdot e^x$</td><td>Streckung in $y$-Richtung mit dem Faktor $a$</td></tr>
            <tr><td>$e^{x-c}$</td><td>Verschiebung um $c$ in $x$-Richtung ($c>0$: nach rechts)</td></tr>
            <tr><td>$e^x+d$</td><td>Verschiebung um $d$ in $y$-Richtung, Asymptote $y=d$</td></tr>
          </table>` },
        { type: 'task', kind: 'match', id: 's6-match', title: 'Sensor-Zuordnung',
          prompt: R`Ordne jedem Graphen den passenden Funktionsterm zu.`,
          view: [-4, 4, -5, 5],
          graphs: ['-exp(x)', 'exp(-x)', 'exp(x+2)', '-exp(-x)', 'exp(x)-2'],
          choices: [R`e^{-x}`, R`-e^{x}`, R`-e^{-x}`, R`e^{x}-2`, R`e^{x+2}`],
          answer: [1, 0, 4, 2, 3],
          hints: [R`Achte zuerst darauf, ob der Graph steigt oder fällt und ob er oberhalb oder unterhalb seiner Asymptote liegt.`, R`Prüfe den Schnittpunkt mit der $y$-Achse: z. B. $e^{0+2}=e^2\approx 7{,}4$ und $e^0-2=-1$.`] },
        { type: 'task', kind: 'term', id: 's6-t1', title: 'Spiegeln und verschieben',
          prompt: R`Der Graph von $f(x)=e^x$ wird <strong>zuerst an der $x$-Achse gespiegelt</strong> und <strong>danach um 2 nach oben verschoben</strong>. Gib den Funktionsterm des neuen Graphen an.`,
          label: R`g(x) =`, answer: '-e^x+2',
          wrongs: [{ a: '-(e^x+2)', fb: R`Das ist die umgekehrte Reihenfolge: erst verschoben, dann gespiegelt.` }, { a: 'e^(-x)+2', fb: R`$e^{-x}$ ist die Spiegelung an der $y$-Achse.` }] },
        { type: 'task', kind: 'term', id: 's6-t2', title: 'Andere Reihenfolge',
          prompt: R`Nun umgekehrt: <strong>Zuerst um 2 nach oben verschieben</strong>, <strong>danach an der $x$-Achse spiegeln</strong>.`,
          label: R`h(x) =`, answer: '-e^x-2',
          hints: [R`Nach dem Verschieben lautet der Term $e^x+2$. Beim Spiegeln an der $x$-Achse wird der <em>ganze</em> Term mit $-1$ multipliziert.`],
          wrongs: [{ a: '-e^x+2', fb: R`Beim Spiegeln wird der ganze Term $e^x+2$ mit $-1$ multipliziert, also auch die 2.` }] },
        { type: 'task', kind: 'mc', id: 's6-asy', title: 'Asymptote',
          prompt: R`Welche waagerechte Asymptote hat der Graph von $g(x)=e^{x+2}-3$?`,
          options: [
            { t: R`$y=-3$`, ok: true, fb: R`Richtig: Die Verschiebung um 3 nach unten verschiebt auch die Asymptote.` },
            { t: R`$y=0$`, fb: R`Durch „$-3$“ wird der Graph mitsamt Asymptote nach unten verschoben.` },
            { t: R`$y=2$`, fb: R`Die 2 im Exponenten verschiebt den Graphen in $x$-Richtung. Eine Verschiebung nach links oder rechts ändert eine waagerechte Asymptote nicht.` },
            { t: R`$x=-2$`, fb: R`Die e-Funktion hat keine senkrechte Asymptote.` }
          ] },
        { type: 'task', kind: 'heft', id: 's6-heft', title: 'Heft-Checkpoint',
          prompt: R`Beschreibe im Heft, wie der Graph von $g(x)=e^{x+2}-3$ aus dem Graphen von $f(x)=e^x$ hervorgeht. Gib an, auf welchen Punkt der Punkt $P(0/1)$ abgebildet wird, und skizziere den Graphen von $g$.`,
          solution: R`
            <p>Der Graph von $f$ wird um 2 Einheiten <strong>nach links</strong> (denn $x+2=x-(-2)$) und um 3 Einheiten <strong>nach unten</strong> verschoben.</p>
            <p>$P(0/1)$ wird auf $P'(-2/-2)$ abgebildet. Die Asymptote ist $y=-3$.</p>
            <div class="plot" data-plot='{"fns":["exp(x)","exp(x+2)-3"],"view":[-5,2,-4,4],"labels":["f","g"],"asym":[-3],"points":[[0,1,"P"],[-2,-2,"P′"]]}'></div>` }
      ],
      outro: R`Alle Spiegel richtig ausgerichtet! Letzte Hürde vor dem Kontrollraum: der Turbo-Reaktor.`
    },

    /* ---------------------------------------------------------------- 7 */
    {
      id: 's7', nr: 7, title: 'Turbo-Reaktor', icon: '⚛️', letter: 'T', minutes: 30,
      topic: 'Kettenregel für lineare Terme',
      blocks: [
        { type: 'story', html: R`Achtung! Im Reaktor wächst die Kultur doppelt so schnell. Ihr Wachstum wird durch $f(x)=e^{2x}$ beschrieben. Zwei Praktikanten streiten sich über die Ableitung.` },
        { type: 'task', kind: 'mc', id: 's7-anna', title: 'Wer hat recht?',
          prompt: R`<strong>Anna:</strong> „Die Ableitung der e-Funktion ist wieder die e-Funktion, also gilt $f'(x)=e^{2x}$.“<br><strong>Leo:</strong> „Ich habe die Graphen von $f$ und $f'$ geplottet. Sie sind verschieden!“<br>Was meinst du?`,
          options: [
            { t: R`Anna hat recht, $(e^{2x})'=e^{2x}$.`, fb: R`Das gilt nur für $e^x$. Bei $e^{2x}$ ist der Graph in $x$-Richtung gestaucht und deshalb überall steiler. Prüfe es gleich im Applet.` },
            { t: R`Leo hat recht, $f'$ ist nicht gleich $f$.`, ok: true, fb: R`Richtig! Im Applet findest du heraus, wie $f'$ genau aussieht.` }
          ] },
        { type: 'ggb', id: 'ggb-turbo', title: 'Reaktor-Steuerung',
          html: R`<p>Das Applet zeigt $f(x)=e^{a x+b}$ (blau), die Ableitung $f'$ (rot) und das Verhältnis $q=\frac{f'(s)}{f(s)}$.</p>
            <ol><li>Stelle $a=2$ und $b=0$ ein und lies $q$ ab.</li>
            <li>Probiere andere Werte für $a$ (auch negative) und für $b$. Wovon hängt $q$ ab?</li></ol>`,
          ggb: {
            view: [-3, 3, -2, 8],
            commands: [
              'a = Slider(-3, 3, 0.1)', 'SetValue(a, 2)',
              'b = Slider(-3, 3, 0.5)', 'SetValue(b, 0)',
              's = Slider(-2, 2, 0.1)', 'SetValue(s, 0.5)',
              'f(x) = exp(a x + b)', 'g(x) = Derivative(f)',
              'P = (s, f(s))', 'Q = (s, g(s))',
              'q = g(s) / f(s)'
            ],
            colors: { f: [21, 101, 192], g: [198, 40, 40], P: [21, 101, 192], Q: [198, 40, 40] },
            fixed: ['f', 'g', 'P', 'Q', 'q']
          } },
        { type: 'task', kind: 'num', id: 's7-q', title: 'Messwert',
          prompt: R`Welchen Wert hat $q$ für $f(x)=e^{2x}$, also für $a=2$ und $b=0$?`,
          label: R`q =`, answer: 2, tol: 0.01 },
        { type: 'task', kind: 'mc', id: 's7-ab', title: 'Beobachtung',
          prompt: R`Wovon hängt $q$ ab?`,
          options: [
            { t: R`$q$ ist immer gleich $a$, also gleich dem Faktor vor $x$ im Exponenten. $b$ und $s$ haben keinen Einfluss.`, ok: true, fb: R`Genau! Damit gilt $f'(x)=a\cdot e^{ax+b}$.` },
            { t: R`$q$ ist gleich $a+b$.`, fb: R`Stelle $a$ fest ein und verändere nur $b$. Ändert sich $q$?` },
            { t: R`$q$ hängt von $s$ ab.`, fb: R`Verschiebe $s$ und beobachte $q$ genau.` }
          ] },
        { type: 'info', title: 'Satz: Kettenregel für lineare Terme', html: R`
          <p>Für die Funktion $f$ mit $f(x)=e^{ax+b}$ und $a\neq 0$ gilt:</p>
          $$f'(x)=a\cdot e^{ax+b}$$
          <p>Der Faktor $a$ ist die Ableitung des linearen Terms $ax+b$ im Exponenten, die sogenannte <strong>innere Ableitung</strong>.</p>
          <p><strong>Beispiel:</strong> $f(x)=5e^{-2x+7}$<br>
          $f'(x)=(-2)\cdot 5e^{-2x+7}=-10e^{-2x+7}$<br>
          $f''(x)=(-2)\cdot(-10)e^{-2x+7}=20e^{-2x+7}$</p>` },
        { type: 'task', kind: 'term', id: 's7-a', title: 'Reaktorkammer 1', prompt: R`$f(x)=e^{3x-2}$`, label: R`f'(x) =`, answer: '3e^(3x-2)',
          wrongs: [{ a: 'e^(3x-2)', fb: R`Die innere Ableitung fehlt: Der Faktor vor $x$ im Exponenten kommt als Faktor nach vorne.` }, { a: '3e^(3x)', fb: R`Der Exponent bleibt beim Ableiten unverändert, also $3x-2$.` }] },
        { type: 'task', kind: 'term', id: 's7-b', title: 'Reaktorkammer 2', prompt: R`$f(x)=-e^{12x}$`, label: R`f'(x) =`, answer: '-12e^(12x)',
          wrongs: [{ a: '12e^(12x)', fb: R`Das Minuszeichen vor $e^{12x}$ bleibt erhalten.` }, { a: '-e^(12x)', fb: R`Die innere Ableitung 12 fehlt.` }] },
        { type: 'task', kind: 'term', id: 's7-c', title: 'Reaktorkammer 3', prompt: R`$h(x)=2e^{-4x+5}$`, label: R`h'(x) =`, answer: '-8e^(-4x+5)',
          wrongs: [{ a: '8e^(-4x+5)', fb: R`Die innere Ableitung von $-4x+5$ ist $-4$, nicht $4$.` }, { a: '2e^(-4x+5)', fb: R`Die innere Ableitung $-4$ fehlt.` }, { a: '-4e^(-4x+5)', fb: R`Der Faktor 2 bleibt auch erhalten: $2\cdot(-4)=-8$.` }] },
        { type: 'task', kind: 'term', id: 's7-d', title: 'Reaktorkammer 4', prompt: R`$f(x)=4e^{0{,}5x}+8$`, label: R`f'(x) =`, answer: '2e^(0.5x)',
          wrongs: [{ a: '2e^(0.5x)+8', fb: R`Die Konstante 8 fällt beim Ableiten weg.` }, { a: '4e^(0.5x)', fb: R`Die innere Ableitung $0{,}5$ fehlt.` }] },
        { type: 'task', kind: 'mc', id: 's7-stolper', title: 'Stolperstelle',
          prompt: R`Karl und Ariana leiten $g(x)=2e^{4x+3}$ ab.<br>Karl: $g'(x)=2(4x+3)e^{4x+3}$ &nbsp;&nbsp;&nbsp; Ariana: $g'(x)=2\cdot 4e^x=8e^x$<br>Was ist richtig?`,
          options: [
            { t: R`Karl hat recht.`, fb: R`Karl hat den ganzen Exponenten als Faktor nach vorne gezogen. Richtig ist nur dessen Ableitung $4$.` },
            { t: R`Ariana hat recht.`, fb: R`Ariana hat die innere Ableitung richtig bestimmt, aber den Exponenten verändert. Er muss $4x+3$ bleiben.` },
            { t: R`Beide liegen falsch: $g'(x)=8e^{4x+3}$.`, ok: true, fb: R`Richtig: $g'(x)=2\cdot 4\cdot e^{4x+3}=8e^{4x+3}$.` }
          ] },
        { type: 'task', kind: 'heft', id: 's7-heft', title: 'Heft-Checkpoint',
          prompt: R`Bestimme im Heft die erste und zweite Ableitung mit Rechenweg:
            <br>a) $f(x)=\frac{1}{2}e^{3+4x}-2$ &nbsp;&nbsp;&nbsp; b) $f(x)=\frac{1}{e^x}$ (Tipp: Schreibe die Potenz ohne Bruch.)`,
          solution: R`
            <p>a) $f'(x)=\frac{1}{2}\cdot 4\cdot e^{3+4x}=2e^{3+4x}$, &nbsp; $f''(x)=2\cdot 4\cdot e^{3+4x}=8e^{3+4x}$</p>
            <p>b) $f(x)=\frac{1}{e^x}=e^{-x}$, also $f'(x)=-e^{-x}$ und $f''(x)=(-1)\cdot(-e^{-x})=e^{-x}$</p>` }
      ],
      outro: R`Reaktor unter Kontrolle! Du hast jetzt alle sieben Buchstaben. Ab in den Kontrollraum!`
    },

    /* ---------------------------------------------------------------- 8 */
    {
      id: 's8', nr: 8, title: 'Kontrollraum', icon: '🎛️', letter: null, minutes: 20, final: true,
      topic: 'Abschlusscheck und Gegenmittel',
      blocks: [
        { type: 'story', html: R`Letzte Sicherheitsabfrage, bevor das Gegenmittel freigegeben wird. Zeig noch einmal alles, was du gelernt hast!` },
        { type: 'task', kind: 'term', id: 's8-a', title: 'Check 1', prompt: R`Bestimme die Ableitung von $f(t)=4e^{-t+1}$.`, label: R`f'(t) =`, answer: '-4e^(-t+1)',
          wrongs: [{ a: '4e^(-t+1)', fb: R`Die innere Ableitung von $-t+1$ ist $-1$.` }] },
        { type: 'task', kind: 'num', id: 's8-b', title: 'Check 2',
          prompt: R`Wie groß ist die Steigung des Graphen von $f(x)=e^{2x}$ an der Stelle $x=0$?`,
          label: R`m =`, answer: 2, tol: 0.001,
          hints: [R`Es gilt $f'(x)=2e^{2x}$. Setze $x=0$ ein und denke an $e^0=1$.`] },
        { type: 'task', kind: 'mc', id: 's8-c', title: 'Check 3',
          prompt: R`Welche Aussage über den Graphen von $f(x)=e^x$ ist <strong>falsch</strong>?`,
          options: [
            { t: R`Er hat genau eine Nullstelle.`, ok: true, fb: R`Richtig erkannt: Diese Aussage ist falsch, denn $e^x>0$ für alle $x$. Es gibt also keine Nullstelle.` },
            { t: R`Er ist linksgekrümmt.`, fb: R`Diese Aussage stimmt, denn $f''(x)=e^x>0$.` },
            { t: R`Er nähert sich für $x\to-\infty$ der $x$-Achse.`, fb: R`Diese Aussage stimmt: $y=0$ ist die Asymptote.` },
            { t: R`Er verläuft durch $P(0/1)$.`, fb: R`Diese Aussage stimmt, denn $e^0=1$.` }
          ] },
        { type: 'task', kind: 'select', id: 's8-d', title: 'Check 4',
          html: R`Für den Graphen von $g(x)=-e^x+2$ gilt: Er ist [[0]], hat die Asymptote [[1]] und schneidet die $y$-Achse im Punkt [[2]].`,
          gaps: [
            { opts: ['streng monoton steigend', 'streng monoton fallend'], ok: 1 },
            { opts: ['y = 0', 'y = 2', 'y = −2'], ok: 1 },
            { opts: ['P(0/1)', 'P(0/2)', 'P(0/3)', 'P(0/−1)'], ok: 0 }
          ] },
        { type: 'task', kind: 'heft', id: 's8-heft', title: 'Check 5 (Heft)',
          prompt: R`Bestimme im Heft die erste, zweite und dritte Ableitung von
            <br>a) $f(x)=-3e^x$ &nbsp;&nbsp;&nbsp; b) $f(x)=-\frac{1}{2}e^{2x}$ &nbsp;&nbsp;&nbsp; c) $f(t)=4e^{-t+1}$`,
          solution: R`
            <p>a) $f'(x)=f''(x)=f'''(x)=-3e^x$</p>
            <p>b) $f'(x)=-e^{2x}$, &nbsp; $f''(x)=-2e^{2x}$, &nbsp; $f'''(x)=-4e^{2x}$</p>
            <p>c) $f'(t)=-4e^{-t+1}$, &nbsp; $f''(t)=4e^{-t+1}$, &nbsp; $f'''(t)=-4e^{-t+1}$</p>` },
        { type: 'code' }
      ]
    },

    /* ================================================================ TEIL 2 */
    /* ---------------------------------------------------------------- 9 */
    {
      id: 's9', nr: 9, part: 2, title: 'Doppelreaktor', icon: '🧬', letter: null, minutes: 35,
      topic: 'Die Produktregel',
      reward: 'Sicherheitsstufe 1 von 2 wiederhergestellt',
      blocks: [
        { type: 'story', html: R`Alarm! Die Kultur ist <strong>mutiert</strong>. Ihr Wachstum folgt jetzt dem Modell $f(x)=x\cdot e^x$, also einem <strong>Produkt</strong> aus zwei Funktionen. Mit deinen bisherigen Regeln kannst du das nicht ableiten. Höchste Zeit für eine neue Regel!` },
        { type: 'task', kind: 'mc', id: 's9-idee', title: 'Erste Vermutung',
          prompt: R`Leo meint: „Bei Summen leitet man jeden Summanden einzeln ab. Dann leitet man bei Produkten eben jeden Faktor einzeln ab: $(u\cdot v)'=u'\cdot v'$.“<br>Teste Leos Regel an $f(x)=x\cdot x=x^2$. Was stellst du fest?`,
          options: [
            { t: R`Leos Regel liefert $1\cdot 1=1$. Richtig ist aber $f'(x)=2x$. Die Regel stimmt also nicht.`, ok: true, fb: R`Genau! Ein einziges Gegenbeispiel reicht, um Leos Regel zu widerlegen.` },
            { t: R`Leos Regel liefert $2x$, sie stimmt also.`, fb: R`Rechne nach: $u(x)=x$ und $v(x)=x$, also $u'(x)=1$ und $v'(x)=1$. Was ergibt $u'\cdot v'$?` },
            { t: R`Man kann Leos Regel nicht überprüfen.`, fb: R`Doch: Du kennst die Ableitung von $x^2$ schon. Vergleiche sie mit dem Ergebnis von Leos Regel.` }
          ] },
        { type: 'ggb', id: 'ggb-produkt', title: 'Welche Ableitung passt?',
          html: R`<p>Das Applet zeigt $f(x)=x\cdot e^x$ (blau) und die <strong>richtige</strong> Ableitung $f'$ (rot, gestrichelt). Dazu kommen zwei Kandidaten:</p>
            <ul><li>$k_1(x)=1\cdot e^x$ (Leos Regel: $u'\cdot v'$)</li>
            <li>$k_2(x)=1\cdot e^x+x\cdot e^x$ (also $u'\cdot v+u\cdot v'$)</li></ul>
            <p>Welcher Kandidat liegt genau auf der roten Kurve?</p>`,
          ggb: {
            view: [-5, 2.5, -2, 6],
            commands: [
              'f(x) = x exp(x)', 'g(x) = Derivative(f)',
              'k_1(x) = exp(x)', 'k_2(x) = exp(x) + x exp(x)'
            ],
            colors: { f: [21, 101, 192], g: [198, 40, 40], k_1: [120, 120, 120], k_2: [46, 125, 50] },
            dashed: ['g'],
            fixed: ['f', 'g', 'k_1', 'k_2']
          } },
        { type: 'task', kind: 'mc', id: 's9-kand', title: 'Ergebnis der Messung',
          prompt: R`Welcher Kandidat stimmt mit $f'$ überein?`,
          options: [
            { t: R`$k_1(x)=e^x$`, fb: R`Schau genau hin: $k_1$ liegt für $x>0$ deutlich unter der roten Kurve.` },
            { t: R`$k_2(x)=e^x+x\cdot e^x$`, ok: true, fb: R`Richtig! Beide Faktoren werden abgeleitet, aber jeweils mit dem <em>anderen, nicht abgeleiteten</em> Faktor multipliziert.` }
          ] },
        { type: 'info', title: 'Satz: Produktregel', html: R`
          <p>Haben die Funktionen $u$ und $v$ die Ableitungen $u'$ und $v'$, so hat die Funktion $f$ mit $f(x)=u(x)\cdot v(x)$ die Ableitung</p>
          $$f'(x)=u'(x)\cdot v(x)+u(x)\cdot v'(x)$$
          <p class="klein"><strong>Merkhilfe:</strong> $(u\cdot v)'=u'\cdot v+u\cdot v'$</p>
          <p><strong>Beispiel:</strong> $f(x)=x\cdot e^x$ mit $u(x)=x$, $u'(x)=1$, $v(x)=e^x$, $v'(x)=e^x$:</p>
          $$f'(x)=1\cdot e^x+x\cdot e^x=(1+x)\,e^x$$
          <p class="klein"><strong>Tipp:</strong> Schreibe $u$, $u'$, $v$ und $v'$ zuerst einzeln auf. Danach den Faktor $e^x$ ausklammern, das brauchst du später für Nullstellen.</p>` },
        { type: 'task', kind: 'term', id: 's9-a', title: 'Mutationsprobe A', prompt: R`$f(x)=x^2\cdot e^x$`, label: R`f'(x) =`, answer: '(2x+x^2)e^x',
          hints: [R`$u(x)=x^2$, $u'(x)=2x$, $v(x)=e^x$, $v'(x)=e^x$.`],
          wrongs: [{ a: '2x e^x', fb: R`Das ist $u'\cdot v'$, also Leos falsche Regel. Es fehlen zwei Summanden: $u'\cdot v+u\cdot v'$.` }, { a: 'x^2 e^x', fb: R`Es fehlt der Summand $u'\cdot v=2x\cdot e^x$.` }] },
        { type: 'task', kind: 'term', id: 's9-b', title: 'Mutationsprobe B', prompt: R`$f(x)=(3x+1)\cdot e^x$`, label: R`f'(x) =`, answer: '(3x+4)e^x',
          hints: [R`$u(x)=3x+1$, $u'(x)=3$, $v(x)=e^x$, $v'(x)=e^x$.`, R`$f'(x)=3e^x+(3x+1)e^x$. Klammere $e^x$ aus.`],
          wrongs: [{ a: '3e^x', fb: R`Das ist $u'\cdot v'$. Nach der Produktregel kommt noch $u\cdot v'=(3x+1)\cdot e^x$ dazu.` }] },
        { type: 'task', kind: 'term', id: 's9-c', title: 'Mutationsprobe C', prompt: R`$f(x)=-3e^x\cdot(1-5x)$`, label: R`f'(x) =`, answer: '(15x+12)e^x',
          hints: [R`$u(x)=-3e^x$, $u'(x)=-3e^x$, $v(x)=1-5x$, $v'(x)=-5$.`, R`$f'(x)=-3e^x\cdot(1-5x)+(-3e^x)\cdot(-5)$. Multipliziere aus und fasse zusammen.`] },
        { type: 'task', kind: 'term', id: 's9-d', title: 'Mutationsprobe D (ohne e)', prompt: R`$f(x)=x^3\cdot(4x+3)$`, label: R`f'(x) =`, answer: '16x^3+9x^2',
          hints: [R`$u(x)=x^3$, $u'(x)=3x^2$, $v(x)=4x+3$, $v'(x)=4$.`] },
        { type: 'task', kind: 'heft', id: 's9-heft', title: 'Heft-Checkpoint: zwei Wege',
          prompt: R`Leite $f(x)=(x^2-1)\cdot(x^2+1)$ auf zwei Wegen ab:
            <br>a) mit der Produktregel,
            <br>b) indem du zuerst ausmultiplizierst.
            <br>Vergleiche die Ergebnisse. Welcher Weg ist hier schneller?`,
          solution: R`
            <p>a) $u(x)=x^2-1$, $u'(x)=2x$, $v(x)=x^2+1$, $v'(x)=2x$:<br>
            $f'(x)=2x(x^2+1)+(x^2-1)\cdot 2x=2x^3+2x+2x^3-2x=4x^3$</p>
            <p>b) $f(x)=x^4-1$ (3. binomische Formel), also $f'(x)=4x^3$.</p>
            <p>Beide Wege liefern dasselbe Ergebnis. Hier ist Ausmultiplizieren schneller. Bei Produkten mit $e^x$ geht das aber nicht, dort brauchst du die Produktregel.</p>` }
      ],
      outro: R`Der Doppelreaktor ist stabil! Aber die Mutation versteckt sich noch in der Analyse-Zentrale. Dort brauchst du Produkt- <em>und</em> Kettenregel.`
    },

    /* ---------------------------------------------------------------- 10 */
    {
      id: 's10', nr: 10, part: 2, title: 'Analyse-Zentrale', icon: '📊', letter: null, minutes: 45,
      topic: 'Produkt- und Kettenregel, Nullstellen und Extrempunkte',
      exitCode: 'PRODUKT',
      blocks: [
        { type: 'story', html: R`In der Analyse-Zentrale wird die Mutation endgültig gestoppt. Dazu muss ich wissen, <strong>wann</strong> die Konzentration des Mutanten am höchsten ist. Das Modell lautet $f(x)=x\cdot e^{-x}$. Wir brauchen also Ableitung, Nullstellen und Extrempunkte.` },
        { type: 'info', title: 'Produkt- und Kettenregel kombinieren', html: R`
          <p><strong>Beispiel:</strong> $f(x)=x\cdot e^{-x}$</p>
          <p>$u(x)=x$, &nbsp; $u'(x)=1$, &nbsp; $v(x)=e^{-x}$, &nbsp; $v'(x)=-e^{-x}$ &nbsp;(Kettenregel: innere Ableitung $-1$)</p>
          $$f'(x)=1\cdot e^{-x}+x\cdot\left(-e^{-x}\right)=(1-x)\,e^{-x}$$
          <p><strong>Satz vom Nullprodukt:</strong> Ein Produkt ist genau dann null, wenn ein Faktor null ist. Weil $e^{\ldots}$ <strong>nie null</strong> wird, gilt:</p>
          $$(1-x)\,e^{-x}=0\quad\Longleftrightarrow\quad 1-x=0\quad\Longleftrightarrow\quad x=1$$
          <p class="klein">Deshalb lohnt sich das Ausklammern des e-Terms!</p>` },
        { type: 'task', kind: 'mc', id: 's10-stolper', title: 'Stolperstelle',
          prompt: R`Fiona und Nick leiten $f(x)=x^3\cdot e^{2x}$ ab.<br>
            Fiona: $f'(x)=3x^2\cdot 2e^{2x}+x^3\cdot e^{2x}$<br>
            Nick: $f'(x)=3x^2\cdot e^{2x}-x^3\cdot 2e^{2x}$<br>Was ist richtig?`,
          options: [
            { t: R`Fiona hat recht.`, fb: R`Fiona hat die innere Ableitung 2 beim falschen Summanden eingesetzt. Abgeleitet wird $v(x)=e^{2x}$ nur im Summanden $u\cdot v'$.` },
            { t: R`Nick hat recht.`, fb: R`Nick hat ein Minus statt eines Plus gesetzt. Die Produktregel lautet $u'v\,+\,uv'$.` },
            { t: R`Beide liegen falsch: $f'(x)=3x^2e^{2x}+2x^3e^{2x}=(2x^3+3x^2)\,e^{2x}$.`, ok: true, fb: R`Richtig! $u'=3x^2$ und $v'=2e^{2x}$.` }
          ] },
        { type: 'task', kind: 'term', id: 's10-a', title: 'Analyse 1', prompt: R`$f(x)=x\cdot e^{-x}$ (siehe Beispiel oben, versuche es erst ohne Nachschauen)`, label: R`f'(x) =`, answer: '(1-x)e^(-x)',
          wrongs: [{ a: '(1+x)e^(-x)', fb: R`Die Ableitung von $e^{-x}$ ist $-e^{-x}$. Achte auf das Vorzeichen.` }, { a: '-e^(-x)', fb: R`Das ist $u'\cdot v'$. Verwende die Produktregel $u'v+uv'$.` }] },
        { type: 'task', kind: 'term', id: 's10-b', title: 'Analyse 2', prompt: R`$f(x)=(x^2-7x)\cdot e^{3x-1}$`, label: R`f'(x) =`, answer: '(3x^2-19x-7)e^(3x-1)',
          hints: [R`$u(x)=x^2-7x$, $u'(x)=2x-7$, $v(x)=e^{3x-1}$, $v'(x)=3e^{3x-1}$.`, R`$f'(x)=(2x-7)e^{3x-1}+3(x^2-7x)e^{3x-1}$. Klammere $e^{3x-1}$ aus und fasse zusammen.`],
          wrongs: [{ a: '(x^2-5x-7)e^(3x-1)', fb: R`Die innere Ableitung 3 fehlt: $v'(x)=3e^{3x-1}$.` }] },
        { type: 'task', kind: 'mc', id: 's10-null', title: 'Nullstellen',
          prompt: R`Welche Nullstellen hat $g(x)=(x^2-4)\cdot e^x$?`,
          options: [
            { t: R`$x_1=-2$ und $x_2=2$`, ok: true, fb: R`Richtig: $e^x\neq 0$, also muss $x^2-4=0$ sein.` },
            { t: R`nur $x=2$`, fb: R`$x^2=4$ hat zwei Lösungen.` },
            { t: R`$x_1=-2$, $x_2=2$ und $x_3=0$`, fb: R`$e^0=1\neq 0$. Der Faktor $e^x$ liefert keine Nullstelle.` },
            { t: R`keine, weil $e^x$ nie null ist`, fb: R`Der Faktor $e^x$ wird nie null, aber der <em>andere</em> Faktor $x^2-4$ schon.` }
          ] },
        { type: 'ggb', id: 'ggb-analyse', title: 'Analyse-Monitor',
          html: R`<p>Blau: $f(x)=x\cdot e^{-x}$, rot: $f'(x)=(1-x)e^{-x}$. Verschiebe den Punkt mit dem Regler $s$ und beobachte, wo $f'$ das Vorzeichen wechselt.</p>`,
          ggb: {
            view: [-1.5, 6, -1, 1.2],
            commands: [
              'f(x) = x exp(-x)', 'g(x) = Derivative(f)',
              's = Slider(-1, 5, 0.1)', 'SetValue(s, 0.5)',
              'P = (s, f(s))', 'm = g(s)'
            ],
            colors: { f: [21, 101, 192], g: [198, 40, 40], P: [21, 101, 192] },
            fixed: ['f', 'g', 'm']
          } },
        { type: 'task', kind: 'num', id: 's10-xe', title: 'Extremstelle',
          prompt: R`An welcher Stelle hat $f(x)=x\cdot e^{-x}$ ein Extremum? (Nutze $f'(x)=(1-x)e^{-x}=0$.)`,
          label: R`x_E =`, answer: 1, tol: 0.001 },
        { type: 'task', kind: 'mc', id: 's10-art', title: 'Art des Extremums',
          prompt: R`Es gilt $f''(x)=(x-2)\,e^{-x}$. Was folgt für die Stelle $x_E=1$?`,
          options: [
            { t: R`$f''(1)=-e^{-1}\lt 0$, also liegt ein Hochpunkt vor.`, ok: true, fb: R`Richtig! Die Konzentration ist bei $x=1$ maximal.` },
            { t: R`$f''(1)=-e^{-1}\lt 0$, also liegt ein Tiefpunkt vor.`, fb: R`Erinnere dich: $f''(x_E)\lt 0$ bedeutet rechtsgekrümmt, also Hochpunkt.` },
            { t: R`$f''(1)=0$, also liegt kein Extremum vor.`, fb: R`Setze $x=1$ ein: $(1-2)\cdot e^{-1}=-e^{-1}$, und das ist nicht 0.` }
          ] },
        { type: 'task', kind: 'num', id: 's10-ye', title: 'Maximale Konzentration',
          prompt: R`Berechne die $y$-Koordinate des Hochpunkts, also $f(1)=1\cdot e^{-1}$. Runde auf zwei Nachkommastellen.`,
          label: R`f(1) \approx`, answer: 0.3679, tol: 0.006 },
        { type: 'task', kind: 'term', id: 's10-tan', title: 'Tangente im Ursprung',
          prompt: R`Bestimme die Gleichung der Tangente an den Graphen von $f(x)=x\cdot e^{-x}$ an der Stelle $x=0$.`,
          label: R`t(x) =`, answer: 'x',
          hints: [R`$f(0)=0$ und $f'(0)=(1-0)\cdot e^0=1$.`],
          wrongs: [{ a: 'x+1', fb: R`Die Tangente geht durch $P(0/f(0))=P(0/0)$, der $y$-Achsenabschnitt ist also 0.` }] },
        { type: 'task', kind: 'heft', id: 's10-heft', title: 'Heft-Checkpoint: kleine Funktionsuntersuchung',
          prompt: R`Gegeben ist $f(x)=x^2\cdot e^{-x}$. Bestimme im Heft mit Rechenweg:
            <br>a) die Nullstellen,
            <br>b) $f'(x)$ und $f''(x)$ (jeweils mit ausgeklammertem e-Term),
            <br>c) die Extrempunkte und ihre Art.`,
          solution: R`
            <p>a) $x^2\cdot e^{-x}=0 \Leftrightarrow x^2=0$ (da $e^{-x}\neq 0$), also $x=0$.</p>
            <p>b) $u=x^2$, $u'=2x$, $v=e^{-x}$, $v'=-e^{-x}$:<br>
            $f'(x)=2x\,e^{-x}-x^2e^{-x}=(2x-x^2)\,e^{-x}$<br>
            $f''(x)=(2-2x)\,e^{-x}-(2x-x^2)\,e^{-x}=(x^2-4x+2)\,e^{-x}$</p>
            <p>c) $f'(x)=0 \Leftrightarrow x(2-x)=0 \Leftrightarrow x=0$ oder $x=2$.<br>
            $f''(0)=2>0$: Tiefpunkt $T(0/0)$<br>
            $f''(2)=(4-8+2)\,e^{-2}=-2e^{-2}\lt 0$: Hochpunkt $H\left(2/\frac{4}{e^2}\right)\approx H(2/0{,}54)$</p>` }
      ],
      outro: R`Mutation gestoppt! Die Analyse-Zentrale meldet: Alle Werte stabil. Hervorragende Arbeit, du bist jetzt offiziell Laborprofi für e-Funktionen.`
    }
  ];

  var SELBST = [
    'die eulersche Zahl e und die natürliche Exponentialfunktion erklären.',
    'Funktionen mit e^x ableiten (Faktor- und Summenregel).',
    'die Eigenschaften des Graphen von f(x) = e^x angeben und mit Ableitungen begründen.',
    'beschreiben, wie Graphen durch Spiegeln, Strecken und Verschieben aus dem Graphen von e^x entstehen.',
    'Funktionen der Form e^(ax+b) mit der Kettenregel ableiten.'
  ];

  var UEBEN = [
    { thema: 'Ableiten mit eˣ', aufgaben: 'S. 41 Nr. 4 e, f; S. 66 Nr. 1 d' },
    { thema: 'Eigenschaften und Tangenten', aufgaben: 'S. 41 Nr. 3, 6; S. 42 Nr. 11, 13' },
    { thema: 'Graphen zuordnen und verschieben', aufgaben: 'S. 41 Nr. 7; S. 42 Nr. 12; S. 66 Nr. 2' },
    { thema: 'Kettenregel für lineare Terme', aufgaben: 'S. 45 Nr. 1, 2, 3; S. 46 Nr. 4, 6' }
  ];

  var UEBEN2 = [
    { thema: 'Produktregel', aufgaben: 'S. 48 Nr. 1 a–c, 2, 3' },
    { thema: 'Produkt- und Kettenregel', aufgaben: 'S. 48 Nr. 5 b–f; S. 49 Nr. 12' },
    { thema: 'Tangenten, Nullstellen, Extrempunkte', aufgaben: 'S. 49 Nr. 10, 14 a; S. 58 Nr. 15 a' }
  ];

  /* Wiedereinstiegscodes: Code nach Raum n öffnet Raum n+1 (auch auf einem anderen Gerät) */
  var CODES = { s1: 'ZELLE', s2: 'PIPETTE', s3: 'TRESOR', s4: 'ARCHIV', s5: 'SCANNER', s6: 'SPIEGEL', s7: 'REAKTOR', s8: 'MUTANT', s9: 'HELIX', s10: 'LABORPROFI' };

  global.LABOR = { INTRO: INTRO, STATIONS: STATIONS, CODEWORT: CODEWORT, SELBST: SELBST, UEBEN: UEBEN, CODES: CODES, UEBEN2: UEBEN2,
    NEXT: { href: 'experten.html', button: 'Zum Expertenlabor →', text: 'Die Laborleitung hat von deinem Erfolg gehört und lädt dich zur <strong>Expertenprüfung</strong> ein: vertiefende Aufgaben und Klausurtraining.' } };
})(window);
