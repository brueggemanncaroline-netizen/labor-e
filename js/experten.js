/* Inhalte des Vertiefungs-Lernpfads „Expertenlabor“ (Klausurtraining)
 * Stoff: Räume 1–10 von „Labor e“ (e-Funktion, Kettenregel linear, Produktregel) + Rekonstruktion im Sachkontext
 */
(function (global) {
  'use strict';
  var R = String.raw;

  var CODEWORT = 'EULER';

  var INTRO = R`
    <p><strong>Ein paar Tage nach der Rettung von „Labor e“.</strong> Die Laborleitung ist beeindruckt: Du hast den Ausbruch gestoppt
    und sogar die Mutation in den Griff bekommen. Jetzt sollst du ins <strong>Expertenteam</strong> aufgenommen werden.</p>
    <p>Dafür musst du die <strong>Expertenprüfung</strong> bestehen. Sie besteht aus fünf Prüfungsräumen, in denen du alles Gelernte verknüpfst und übst,
    und einer Prüfungssimulation im Stil einer echten Klausur. Alle Räume sind offen. Du entscheidest selbst, wo du anfängst. Im <strong>Trainingslager</strong> gibt es außerdem endlos viele Zufallsaufgaben. In jedem Prüfungsraum erhältst du einen Buchstaben. Mit dem vollständigen Codewort schaltest du am Ende
    dein <strong>Expertenzertifikat</strong> frei.</p>
    <p>E.V.A. begleitet dich wieder. Diesmal sind die Aufgaben schwerer, und es gibt mehr Heft-Checkpoints. Genau wie in der Klausur zählt der Rechenweg.</p>
    <p class="hinweis-heft">📓 <strong>Heft und GeoGebra bereithalten.</strong> Aufgaben mit dem Zeichen 🚫🧮 löst du <strong>ohne Hilfsmittel</strong>,
    wie im hilfsmittelfreien Teil der Klausur.</p>`;

  var STATIONS = [
    /* ---------------------------------------------------------------- 1 */
    {
      id: 'x1', nr: 1, title: 'Parameterlabor', icon: '🎚️', letter: 'E', minutes: 30,
      topic: 'Funktionen der Form c·e^(ax) + d untersuchen und Parameter bestimmen',
      blocks: [
        { type: 'story', html: R`Erste Prüfung: Im Parameterlabor laufen alle Modelle mit der Form $f(x)=c\cdot e^{ax}+d$. Ein Experte muss sofort sehen, wie $c$, $a$ und $d$ den Graphen beeinflussen. Und umgekehrt muss er die Parameter aus Messdaten bestimmen können.` },
        { type: 'ggb', id: 'ggb-param', title: 'Parameter-Regler',
          html: R`<p>Untersuche mit den Reglern, wie $c$, $a$ und $d$ den Graphen von $f(x)=c\cdot e^{ax}+d$ verändern. Achte auf Monotonie, Krümmung, die Asymptote (rot) und den Schnittpunkt mit der $y$-Achse.</p>`,
          ggb: {
            view: [-5, 5, -6, 8],
            commands: [
              'c = Slider(-3, 3, 0.5)', 'SetValue(c, 1)',
              'a = Slider(-2, 2, 0.1)', 'SetValue(a, 1)',
              'd = Slider(-4, 4, 0.5)', 'SetValue(d, 0)',
              'f(x) = c exp(a x) + d', 'h: y = d', 'S = (0, f(0))'
            ],
            colors: { f: [21, 101, 192], h: [198, 40, 40], S: [21, 101, 192] },
            dashed: ['h'],
            fixed: ['f', 'h', 'S']
          } },
        { type: 'task', kind: 'select', id: 'x1-tab', title: 'Vorzeichen-Tabelle',
          html: R`<p>Es gilt $f'(x)=a\cdot c\cdot e^{ax}$ und $f''(x)=a^2\cdot c\cdot e^{ax}$. Ergänze die Tabelle.</p>
            <table class="trafo">
              <tr><th>Vorzeichen</th><th>Monotonie</th><th>Krümmung</th></tr>
              <tr><td>$c>0$, $a>0$</td><td>[[0]]</td><td>[[1]]</td></tr>
              <tr><td>$c>0$, $a\lt 0$</td><td>[[2]]</td><td>[[3]]</td></tr>
              <tr><td>$c\lt 0$, $a>0$</td><td>[[4]]</td><td>[[5]]</td></tr>
              <tr><td>$c\lt 0$, $a\lt 0$</td><td>[[6]]</td><td>[[7]]</td></tr>
            </table>`,
          gaps: [
            { opts: ['steigend', 'fallend'], ok: 0 }, { opts: ['linksgekrümmt', 'rechtsgekrümmt'], ok: 0 },
            { opts: ['steigend', 'fallend'], ok: 1 }, { opts: ['linksgekrümmt', 'rechtsgekrümmt'], ok: 0 },
            { opts: ['steigend', 'fallend'], ok: 1 }, { opts: ['linksgekrümmt', 'rechtsgekrümmt'], ok: 1 },
            { opts: ['steigend', 'fallend'], ok: 0 }, { opts: ['linksgekrümmt', 'rechtsgekrümmt'], ok: 1 }
          ],
          hints: [R`$e^{ax}$ ist immer positiv, $a^2$ auch. Für das Vorzeichen von $f''$ kommt es also nur auf $c$ an, für $f'$ auf das Produkt $a\cdot c$.`] },
        { type: 'task', kind: 'mc', id: 'x1-ohne', title: '🚫🧮 Ohne Hilfsmittel',
          prompt: R`Gegeben ist $f(x)=3e^{-2x}+1$. Welche Aussage ist <strong>falsch</strong>?`,
          options: [
            { t: R`Der Graph schneidet die $y$-Achse im Punkt $P(0/4)$.`, fb: R`Diese Aussage stimmt: $f(0)=3\cdot 1+1=4$.` },
            { t: R`Für $x\to+\infty$ nähert sich der Graph der Geraden $y=1$.`, fb: R`Diese Aussage stimmt: $e^{-2x}\to 0$.` },
            { t: R`Der Graph ist streng monoton fallend.`, fb: R`Diese Aussage stimmt: $f'(x)=-6e^{-2x}\lt 0$.` },
            { t: R`Der Graph hat genau eine Nullstelle.`, ok: true, fb: R`Richtig erkannt, diese Aussage ist falsch: Wegen $3e^{-2x}>0$ ist $f(x)>1$ für alle $x$. Es gibt also keine Nullstelle.` }
          ] },
        { type: 'task', kind: 'term', id: 'x1-pa', title: 'Parameter bestimmen I',
          prompt: R`Der Graph von $f(x)=c\cdot e^{ax}$ verläuft durch $P(0/-4)$ und hat dort die Steigung $-1$. Bestimme den Funktionsterm.`,
          label: R`f(x) =`, answer: '-4e^(0.25x)',
          hints: [R`Aus $f(0)=-4$ folgt $c=-4$, denn $e^0=1$.`, R`$f'(x)=a\cdot c\cdot e^{ax}$, also $f'(0)=a\cdot c=-1$.`],
          wrongs: [{ a: '-4e^(-0.25x)', fb: R`Prüfe das Vorzeichen von $a$: $a\cdot(-4)=-1$ ergibt $a=\frac{1}{4}$.` }, { a: '-4e^(4x)', fb: R`Aus $a\cdot c=-1$ und $c=-4$ folgt $a=\frac{-1}{-4}=\frac{1}{4}$.` }] },
        { type: 'task', kind: 'num', id: 'x1-pb', title: 'Parameter bestimmen II',
          prompt: R`Der Graph von $f(x)=c\cdot e^{ax}$ verläuft durch $Q(3/7)$ und hat dort die Steigung $3{,}5$. Bestimme zuerst $a$, dann $c$. Gib $c$ auf zwei Nachkommastellen an.`,
          label: R`c \approx`, answer: 1.5619, tol: 0.006,
          hints: [R`Es gilt $f'(x)=a\cdot f(x)$. Damit folgt $3{,}5=a\cdot 7$, also $a=0{,}5$.`, R`Setze $a$ in $f(3)=c\cdot e^{3a}=7$ ein: $c=\frac{7}{e^{1{,}5}}$.`] },
        { type: 'task', kind: 'heft', id: 'x1-heft', title: 'Heft-Checkpoint: allgemein begründen',
          prompt: R`Gegeben ist $f(x)=e^{ax+b}$ mit $a\neq 0$. Zeige allgemein, dass der Graph von $f$
            <br>a) keine Schnittpunkte mit der $x$-Achse hat,
            <br>b) keine Extrempunkte und keine Wendepunkte hat.`,
          solution: R`
            <p>a) $e^{ax+b}>0$ für alle $x$, also ist $f(x)=0$ nie erfüllt. Es gibt keine Nullstellen.</p>
            <p>b) $f'(x)=a\cdot e^{ax+b}$. Da $a\neq 0$ und $e^{ax+b}\neq 0$, ist $f'(x)\neq 0$ für alle $x$. Die notwendige Bedingung für Extremstellen ist also nie erfüllt.<br>
            $f''(x)=a^2\cdot e^{ax+b}>0$ für alle $x$. Damit gibt es auch keine Wendestellen. Der Graph ist überall linksgekrümmt.</p>` }
      ],
      outro: R`Parameterlabor bestanden! Als Nächstes wartet die Tangenten-Werkstatt.`
    },

    /* ---------------------------------------------------------------- 2 */
    {
      id: 'x2', nr: 2, title: 'Tangenten-Werkstatt', icon: '📐', letter: 'U', minutes: 35,
      topic: 'Tangenten und Normalen, auch mit Ketten- und Produktregel',
      blocks: [
        { type: 'story', html: R`In der Tangenten-Werkstatt werden Laserstrahlen exakt an Kurven ausgerichtet. Mal berühren sie eine Kurve (Tangente), mal stehen sie senkrecht darauf (Normale).` },
        { type: 'info', title: 'Wissen: Tangente und Normale', html: R`
          <p>Tangente an den Graphen von $f$ an der Stelle $x_0$:</p>
          $$t(x)=f'(x_0)\cdot(x-x_0)+f(x_0)$$
          <p>Die Normale steht senkrecht auf der Tangente. Ihre Steigung ist $m_n=-\frac{1}{f'(x_0)}$ (für $f'(x_0)\neq 0$):</p>
          $$n(x)=-\frac{1}{f'(x_0)}\cdot(x-x_0)+f(x_0)$$` },
        { type: 'task', kind: 'term', id: 'x2-t1', title: 'Tangente', prompt: R`Bestimme die Gleichung der Tangente an den Graphen von $f(x)=e^x$ an der Stelle $x_0=1$.`,
          label: R`t(x) =`, answer: 'e x',
          hints: [R`$f(1)=e$ und $f'(1)=e$.`, R`$t(x)=e\cdot(x-1)+e$. Vereinfache.`],
          wrongs: [{ a: 'e(x-1)', fb: R`Es fehlt noch $+f(x_0)=+e$.` }] },
        { type: 'task', kind: 'term', id: 'x2-n1', title: 'Normale', prompt: R`Bestimme die Gleichung der Normalen an den Graphen von $f(x)=e^x$ an der Stelle $x_0=1$.`,
          label: R`n(x) =`, answer: '-(1/e)(x-1)+e',
          hints: [R`Die Normalensteigung ist $-\frac{1}{f'(1)}=-\frac{1}{e}$.`],
          wrongs: [{ a: '-e(x-1)+e', fb: R`Die Normalensteigung ist nicht $-f'(x_0)$, sondern $-\frac{1}{f'(x_0)}$.` }, { a: '(1/e)(x-1)+e', fb: R`Das Vorzeichen fehlt: $m_n=-\frac{1}{f'(x_0)}$.` }] },
        { type: 'task', kind: 'num', id: 'x2-n0', title: 'Wo trifft die Normale die x-Achse?',
          prompt: R`Berechne die Nullstelle der Normalen aus der vorigen Aufgabe auf zwei Nachkommastellen.`,
          label: R`x \approx`, answer: 8.389, tol: 0.006,
          hints: [R`$-\frac{1}{e}(x-1)+e=0 \;\Leftrightarrow\; x-1=e^2$.`] },
        { type: 'ggb', id: 'ggb-tangente', title: 'Tangenten-Labor',
          html: R`<p>Verschiebe den Berührpunkt mit $s$. Das Applet zeigt die Tangente und ihren Schnittpunkt $N$ mit der $x$-Achse. Welche Größe bleibt immer gleich?</p>`,
          ggb: {
            view: [-5, 3, -1.5, 6],
            commands: [
              'f(x) = exp(x)', 's = Slider(-3, 1.6, 0.1)', 'SetValue(s, 1)',
              'P = (s, f(s))', 't = Tangent(P, f)', 'N = Intersect(t, xAxis)',
              'Abstand = s - x(N)'
            ],
            colors: { f: [21, 101, 192], t: [230, 81, 0], P: [21, 101, 192], N: [198, 40, 40] },
            fixed: ['f', 't', 'N', 'Abstand']
          } },
        { type: 'task', kind: 'mc', id: 'x2-ursprung', title: 'Tangente durch den Ursprung',
          prompt: R`An welcher Stelle $x_0$ muss man die Tangente an $f(x)=e^x$ anlegen, damit sie durch den Ursprung $O(0/0)$ verläuft?`,
          options: [
            { t: R`$x_0=1$`, ok: true, fb: R`Richtig: Die Tangente $t(x)=e^{x_0}(x-x_0)+e^{x_0}$ geht genau dann durch $O$, wenn $t(0)=e^{x_0}(1-x_0)=0$ ist, also für $x_0=1$.` },
            { t: R`$x_0=0$`, fb: R`Die Tangente in $x_0=0$ ist $t(x)=x+1$. Sie schneidet die $y$-Achse bei 1.` },
            { t: R`$x_0=-1$`, fb: R`Setze $x=0$ in die allgemeine Tangentengleichung ein: $t(0)=e^{x_0}(1-x_0)$.` },
            { t: R`Es gibt keine solche Tangente.`, fb: R`Doch: Im Applet siehst du, dass die Tangente bei $s=1$ durch den Ursprung läuft.` }
          ] },
        { type: 'task', kind: 'term', id: 'x2-kette', title: 'Mit Kettenregel', prompt: R`Bestimme die Tangente an $f(x)=2e^{8x+3}$ an der Stelle $x_0=-\frac{1}{2}$.`,
          label: R`t(x) =`, answer: '(16x+10)/e',
          hints: [R`$f(-\frac{1}{2})=2e^{-1}$ und $f'(x)=16e^{8x+3}$, also $f'(-\frac{1}{2})=16e^{-1}$.`, R`$t(x)=\frac{16}{e}\left(x+\frac{1}{2}\right)+\frac{2}{e}$. Vereinfache.`] },
        { type: 'task', kind: 'term', id: 'x2-prod', title: 'Mit Produktregel', prompt: R`Bestimme die Tangente an $f(x)=x\cdot e^{-x}$ an der Stelle $x_0=2$.`,
          label: R`t(x) =`, answer: '(4-x)e^(-2)',
          hints: [R`$f'(x)=(1-x)e^{-x}$, also $f'(2)=-e^{-2}$ und $f(2)=2e^{-2}$.`, R`$t(x)=-e^{-2}(x-2)+2e^{-2}$. Klammere $e^{-2}$ aus.`] },
        { type: 'task', kind: 'heft', id: 'x2-heft', title: 'Heft-Checkpoint: Beweis',
          prompt: R`Im Applet hast du beobachtet: Der Abstand zwischen Berührstelle und Schnittpunkt der Tangente mit der $x$-Achse ist immer 1.
            <br>Beweise allgemein: Die Tangente an $f(x)=e^x$ an der Stelle $x_0$ schneidet die $x$-Achse bei $x=x_0-1$.`,
          solution: R`
            <p>Tangente: $t(x)=e^{x_0}(x-x_0)+e^{x_0}=e^{x_0}(x-x_0+1)$.</p>
            <p>$t(x)=0 \;\Leftrightarrow\; e^{x_0}(x-x_0+1)=0 \;\Leftrightarrow\; x-x_0+1=0$ (Satz vom Nullprodukt, $e^{x_0}\neq 0$) $\;\Leftrightarrow\; x=x_0-1$.</p>
            <p>Der Abstand zur Berührstelle ist also immer genau 1.</p>` }
      ],
      outro: R`Alle Laser perfekt ausgerichtet! Im Übersetzungsbüro geht es um Rekonstruktion.`
    },

    /* ---------------------------------------------------------------- 3 */
    {
      id: 'x3', nr: 3, title: 'Übersetzungsbüro', icon: '🗂️', letter: 'L', minutes: 25,
      topic: 'Rekonstruktion: Sachtexte in Bedingungen übersetzen',
      blocks: [
        { type: 'story', html: R`Die Ingenieure beschreiben ihre Kurven in Worten. Damit man daraus Funktionen bestimmen kann, muss jemand die Sätze in mathematische Bedingungen <strong>übersetzen</strong>. Das ist der wichtigste Schritt jeder Rekonstruktionsaufgabe.` },
        { type: 'info', title: 'Wissen: Übersetzungstabelle', html: R`
          <table class="trafo">
            <tr><th>Im Text steht …</th><th>Bedingung</th></tr>
            <tr><td>Der Graph geht durch $P(x_0/y_0)$.</td><td>$f(x_0)=y_0$</td></tr>
            <tr><td>Extrempunkt (Hoch-/Tiefpunkt, „waagerecht“) bei $x_0$</td><td>$f'(x_0)=0$</td></tr>
            <tr><td>Wendepunkt bei $x_0$</td><td>$f''(x_0)=0$</td></tr>
            <tr><td>Steigung $m$ bei $x_0$</td><td>$f'(x_0)=m$</td></tr>
            <tr><td>Berührt die $x$-Achse bei $x_0$</td><td>$f(x_0)=0$ und $f'(x_0)=0$</td></tr>
            <tr><td>Sprungfreier Übergang zu $g$ bei $x_0$</td><td>$f(x_0)=g(x_0)$</td></tr>
            <tr><td>Knickfreier Übergang zu $g$ bei $x_0$</td><td>$f(x_0)=g(x_0)$ und $f'(x_0)=g'(x_0)$</td></tr>
          </table>` },
        { type: 'task', kind: 'select', id: 'x3-uebersetzen', title: 'Übersetzen',
          html: R`<p>Wähle jeweils die passende Bedingung.</p>
            <ul class="profil">
              <li>„Die Rutsche beginnt im Ursprung waagerecht.“ [[0]]</li>
              <li>„Bei $x=3$ hat die Kurve ihren höchsten Punkt.“ [[1]]</li>
              <li>„Bei $x=-1$ wechselt die Kurve von einer Links- in eine Rechtskurve.“ [[2]]</li>
              <li>„Zu Beginn beträgt die Wachstumsgeschwindigkeit 3 Tiere pro Tag.“ [[3]]</li>
              <li>„Der Anfangsbestand beträgt 20 Tiere.“ [[4]]</li>
              <li>„Bei $x=4$ geht die Straße knickfrei in die Kurve $g$ über.“ [[5]]</li>
            </ul>`,
          gaps: [
            { opts: ['f(0) = 0 und f′(0) = 0', 'f(0) = 0 und f″(0) = 0', 'nur f(0) = 0'], ok: 0 },
            { opts: ['f(3) = 0', 'f′(3) = 0', 'f″(3) = 0'], ok: 1 },
            { opts: ['f(−1) = 0', 'f′(−1) = 0', 'f″(−1) = 0'], ok: 2 },
            { opts: ['f(0) = 3', 'f′(0) = 3', 'f′(3) = 0'], ok: 1 },
            { opts: ['f(0) = 20', 'f′(0) = 20', 'f(20) = 0'], ok: 0 },
            { opts: ['f(4) = g(4)', 'f(4) = g(4) und f′(4) = g′(4)', 'f′(4) = g′(4)'], ok: 1 }
          ] },
        { type: 'task', kind: 'mc', id: 'x3-knick', title: 'Sprungfrei oder knickfrei?',
          prompt: R`Eine Straße wird durch zwei Funktionen $f$ (bis $x=2$) und $g$ (ab $x=2$) beschrieben. Es gilt $f(2)=g(2)$, aber $f'(2)\neq g'(2)$. Was bedeutet das?`,
          options: [
            { t: R`Die Straße hat bei $x=2$ einen Knick, aber keinen Sprung.`, ok: true, fb: R`Genau: Die Straßenteile treffen sich, aber mit unterschiedlicher Richtung.` },
            { t: R`Die Straße hat bei $x=2$ eine Lücke.`, fb: R`Wegen $f(2)=g(2)$ treffen sich die beiden Teile.` },
            { t: R`Der Übergang ist knickfrei.`, fb: R`Für knickfrei müssten auch die Steigungen übereinstimmen.` }
          ] },
        { type: 'task', kind: 'heft', id: 'x3-heft', title: 'Heft-Checkpoint: Steckbrief',
          prompt: R`Der Graph einer ganzrationalen Funktion 3. Grades hat im Ursprung einen Wendepunkt und im Punkt $H(2/4)$ einen Hochpunkt.
            <br>a) Stelle die Bedingungen auf. &nbsp; b) Bestimme den Funktionsterm.`,
          solution: R`
            <p>Ansatz: $f(x)=ax^3+bx^2+cx+d$, &nbsp; $f'(x)=3ax^2+2bx+c$, &nbsp; $f''(x)=6ax+2b$</p>
            <p>a) $f(0)=0$, &nbsp; $f''(0)=0$, &nbsp; $f(2)=4$, &nbsp; $f'(2)=0$</p>
            <p>b) $f(0)=0 \Rightarrow d=0$; &nbsp; $f''(0)=0 \Rightarrow b=0$<br>
            $f(2)=4$: &nbsp; $8a+2c=4$ &nbsp; (I)<br>
            $f'(2)=0$: &nbsp; $12a+c=0 \Rightarrow c=-12a$ &nbsp; (II)<br>
            (II) in (I): $8a-24a=4 \Rightarrow a=-\frac{1}{4}$, also $c=3$.</p>
            <p>$f(x)=-\frac{1}{4}x^3+3x$</p>` }
      ],
      outro: R`Übersetzung perfekt! Jetzt kombinieren wir Rekonstruktion und e-Funktion im Rekonstruktionslabor.`
    },

    /* ---------------------------------------------------------------- 4 */
    {
      id: 'x4', nr: 4, title: 'Rekonstruktionslabor', icon: '🛣️', letter: 'E', minutes: 35,
      topic: 'Rekonstruktion im Sachkontext mit der e-Funktion',
      blocks: [
        { type: 'story', html: R`Die Zufahrtsstraße zum Labor verläuft entlang des Graphen von $f(x)=e^x$ (für $x\le 1$, 1 LE = 100 m). Sie endet bisher im Punkt $P(1/e)$. Ein neuer Abschnitt soll durch eine ganzrationale Funktion 2. Grades $g$ modelliert werden. Er soll <strong>knickfrei</strong> anschließen und bei $x=4$ seinen nördlichsten Punkt haben.` },
        { type: 'task', kind: 'select', id: 'x4-bed', title: 'Bedingungen aufstellen',
          html: R`<p>Ansatz: $g(x)=ax^2+bx+c$ mit $g'(x)=2ax+b$.</p>
            <ul class="profil">
              <li>Sprungfrei bei $x=1$: [[0]]</li>
              <li>Knickfrei bei $x=1$: [[1]]</li>
              <li>Nördlichster Punkt bei $x=4$: [[2]]</li>
            </ul>`,
          gaps: [
            { opts: ['g(1) = e', 'g(1) = 1', 'g(e) = 1'], ok: 0 },
            { opts: ['g′(1) = 1', 'g′(1) = e', 'g′(1) = 0'], ok: 1 },
            { opts: ['g(4) = 0', 'g′(4) = 0', 'g″(4) = 0'], ok: 1 }
          ],
          hints: [R`Für knickfrei braucht man die Steigung von $f$ bei $x=1$: $f'(1)=e^1=e$.`] },
        { type: 'task', kind: 'term', id: 'x4-g', title: 'Funktionsterm bestimmen',
          prompt: R`Löse das Gleichungssystem und gib $g(x)$ an.
            <br>(I) $a+b+c=e$ &nbsp; (II) $2a+b=e$ &nbsp; (III) $8a+b=0$`,
          label: R`g(x) =`, answer: '-e/6x^2+4e/3x-e/6',
          hints: [R`(III) − (II): $6a=-e$, also $a=-\frac{e}{6}$.`, R`Aus (III): $b=-8a=\frac{4e}{3}$. Aus (I): $c=e-a-b=-\frac{e}{6}$.`, R`Eingabe z. B. als <code>-e/6x^2 + 4e/3x - e/6</code>.`] },
        { type: 'ggb', id: 'ggb-strasse', title: 'Straßenplan',
          html: R`<p>Kontrolle: Der blaue Teil ist die alte Straße ($f$), der grüne der neue Abschnitt ($g$). Zoome an den Übergang bei $P(1/e)$ heran. Ist er wirklich knickfrei?</p>`,
          ggb: {
            view: [-3, 8, -1, 8],
            commands: [
              'f(x) = If(x <= 1, exp(x))',
              'g(x) = If(1 <= x <= 7.5, -exp(1)/6 x^2 + 4 exp(1)/3 x - exp(1)/6)',
              'P = (1, exp(1))', 'H = (4, g(4))'
            ],
            colors: { f: [21, 101, 192], g: [46, 125, 50], P: [0, 0, 0], H: [198, 40, 40] },
            fixed: ['f', 'g', 'P', 'H']
          } },
        { type: 'task', kind: 'num', id: 'x4-nord', title: 'Nördlichster Punkt',
          prompt: R`Wie weit (in LE) liegt der nördlichste Punkt der Straße nördlich der $x$-Achse? Berechne $g(4)$ auf zwei Nachkommastellen.`,
          label: R`g(4) \approx`, answer: 6.7957, tol: 0.006 },
        { type: 'task', kind: 'term', id: 'x4-med', title: 'Rekonstruktion mit e: Medikament',
          prompt: R`Die Wirkstoffmenge im Blut wird durch $m(t)=c\cdot e^{at}$ modelliert ($t$ in Stunden, $m$ in mg). Zu Beginn sind 50 mg im Blut, und die Menge nimmt zu Beginn um 10 mg pro Stunde ab. Bestimme $m(t)$.`,
          label: R`m(t) =`, answer: '50e^(-0.2t)',
          hints: [R`Übersetze: $m(0)=50$ und $m'(0)=-10$.`, R`$m'(t)=a\cdot c\cdot e^{at}$, also $m'(0)=a\cdot 50=-10$.`],
          wrongs: [{ a: '50e^(0.2t)', fb: R`Die Menge <em>nimmt ab</em>, also ist $m'(0)=-10$ und $a$ negativ.` }, { a: '50e^(-10t)', fb: R`Aus $m'(0)=a\cdot c$ folgt $a=\frac{-10}{50}$.` }] },
        { type: 'task', kind: 'num', id: 'x4-med3', title: 'Nach 3 Stunden',
          prompt: R`Wie viel Wirkstoff ist nach 3 Stunden noch im Blut? (GeoGebra erlaubt, zwei Nachkommastellen)`,
          label: R`m(3) \approx`, answer: 27.4406, tol: 0.006 },
        { type: 'task', kind: 'heft', id: 'x4-heft', title: 'Heft-Checkpoint: Klausuraufgabe',
          prompt: R`Schreibe die Lösung der Straßen-Aufgabe vollständig ins Heft, so wie in einer Klausur: Ansatz, Bedingungen mit Begründung, Gleichungssystem, Lösungsweg, Ergebnis und Antwortsatz.`,
          solution: R`
            <p><strong>Ansatz:</strong> $g(x)=ax^2+bx+c$, $g'(x)=2ax+b$; $f(1)=e$, $f'(1)=e$</p>
            <p><strong>Bedingungen:</strong> sprungfrei $g(1)=f(1)=e$; knickfrei $g'(1)=f'(1)=e$; nördlichster Punkt (Hochpunkt) $g'(4)=0$</p>
            <p><strong>LGS:</strong> (I) $a+b+c=e$, (II) $2a+b=e$, (III) $8a+b=0$<br>
            (III) − (II): $6a=-e \Rightarrow a=-\frac{e}{6}$; &nbsp; $b=-8a=\frac{4e}{3}$; &nbsp; $c=e-a-b=e+\frac{e}{6}-\frac{8e}{6}=-\frac{e}{6}$</p>
            <p><strong>Ergebnis:</strong> $g(x)=-\frac{e}{6}x^2+\frac{4e}{3}x-\frac{e}{6}$</p>
            <p><strong>Antwortsatz:</strong> Der neue Straßenabschnitt wird durch $g$ beschrieben. Sein nördlichster Punkt liegt bei $H(4/2{,}5e)\approx H(4/6{,}80)$, also etwa 680 m nördlich der $x$-Achse.</p>` }
      ],
      outro: R`Die neue Straße ist geplant! Nur noch ein Prüfungsraum vor der Simulation: das Analyse-Labor Pro.`
    },

    /* ---------------------------------------------------------------- 5 */
    {
      id: 'x5', nr: 5, title: 'Analyse-Labor Pro', icon: '💊', letter: 'R', minutes: 40,
      topic: 'Funktionsuntersuchung im Sachkontext (Produkt- und Kettenregel)',
      blocks: [
        { type: 'story', html: R`Für einen neuen Wirkstoff wird die Konzentration im Blut durch $f(t)=10t\cdot e^{-0{,}5t}$ beschrieben ($t$ in Stunden nach der Einnahme, $f(t)$ in mg pro Liter). Die Laborleitung will alles über diesen Verlauf wissen.` },
        { type: 'ggb', id: 'ggb-wirkstoff', title: 'Wirkstoff-Monitor',
          html: R`<p>Blau: $f$, rot: $f'$. Mit dem Regler $s$ verschiebst du den Messpunkt.</p>`,
          ggb: {
            view: [-1, 14, -3, 9],
            commands: [
              'f(x) = If(x >= 0, 10 x exp(-0.5 x))', 'g(x) = If(x >= 0, Derivative(10 x exp(-0.5 x)))',
              's = Slider(0, 14, 0.1)', 'SetValue(s, 1)',
              'P = (s, f(s))', 'Konzentration = f(s)', 'Rate = g(s)'
            ],
            colors: { f: [21, 101, 192], g: [198, 40, 40], P: [21, 101, 192] },
            fixed: ['f', 'g', 'Konzentration', 'Rate']
          } },
        { type: 'task', kind: 'term', id: 'x5-abl', title: 'a) Ableitung',
          prompt: R`Bestimme $f'(t)$ und klammere den e-Term aus.`, label: R`f'(t) =`, answer: '(10-5t)e^(-0.5t)',
          hints: [R`$u(t)=10t$, $u'(t)=10$, $v(t)=e^{-0{,}5t}$, $v'(t)=-0{,}5e^{-0{,}5t}$.`],
          wrongs: [{ a: '(10+5t)e^(-0.5t)', fb: R`Achte auf das Vorzeichen der inneren Ableitung $-0{,}5$.` }, { a: '-5e^(-0.5t)', fb: R`Das ist $u'\cdot v'$. Nutze die Produktregel $u'v+uv'$.` }] },
        { type: 'task', kind: 'num', id: 'x5-tmax', title: 'b) Zeitpunkt der höchsten Konzentration',
          prompt: R`Nach wie vielen Stunden ist die Konzentration am höchsten?`, label: R`t_{max} =`, answer: 2, tol: 0.01,
          hints: [R`$f'(t)=0 \Leftrightarrow 10-5t=0$, weil $e^{-0{,}5t}\neq 0$.`] },
        { type: 'task', kind: 'num', id: 'x5-fmax', title: 'b) Höchste Konzentration',
          prompt: R`Wie hoch ist die maximale Konzentration (in mg/l, zwei Nachkommastellen)?`, label: R`f(2) \approx`, answer: 7.3576, tol: 0.006 },
        { type: 'task', kind: 'mc', id: 'x5-wende', title: 'c) Wendestelle deuten',
          prompt: R`Es gilt $f''(t)=(2{,}5t-10)\,e^{-0{,}5t}$. Die Wendestelle liegt also bei $t=4$. Was bedeutet sie im Sachzusammenhang?`,
          options: [
            { t: R`Nach 4 Stunden nimmt die Konzentration am stärksten ab.`, ok: true, fb: R`Richtig: An der Wendestelle ist $f'$ extremal. Hier ist $f'(4)\lt 0$, also ist es die stärkste Abnahme.` },
            { t: R`Nach 4 Stunden ist der Wirkstoff vollständig abgebaut.`, fb: R`$f(4)=40e^{-2}\approx 5{,}41$, das ist nicht 0.` },
            { t: R`Nach 4 Stunden ist die Konzentration am höchsten.`, fb: R`Das Maximum liegt bei $t=2$. Die Wendestelle beschreibt die Änderungsrate.` }
          ] },
        { type: 'task', kind: 'num', id: 'x5-rate', title: 'c) Stärkste Abnahme',
          prompt: R`Wie stark nimmt die Konzentration nach 4 Stunden ab? Gib $f'(4)$ in mg/l pro Stunde an (zwei Nachkommastellen).`, label: R`f'(4) \approx`, answer: -1.3534, tol: 0.006 },
        { type: 'task', kind: 'num', id: 'x5-mittel', title: 'd) Mittlere Änderungsrate',
          prompt: R`Berechne die mittlere Änderungsrate der Konzentration in den ersten zwei Stunden, also $\frac{f(2)-f(0)}{2-0}$ (zwei Nachkommastellen).`, label: R`\approx`, answer: 3.6788, tol: 0.006 },
        { type: 'task', kind: 'num', id: 'x5-unter2', title: 'e) Mit GeoGebra',
          prompt: R`Der Wirkstoff wirkt nur bei einer Konzentration von mindestens 2 mg/l. Bestimme mit GeoGebra, ab welchem Zeitpunkt (nach dem Maximum) die Konzentration unter 2 mg/l fällt (zwei Nachkommastellen).`,
          label: R`t \approx`, answer: 7.1543, tol: 0.012,
          hints: [R`Gib in GeoGebra ein: <code>f(x)=10x*exp(-0.5x)</code> und <code>y=2</code>, dann <code>Schneide(f, y=2)</code>.`] },
        { type: 'task', kind: 'mc', id: 'x5-lang', title: 'f) Langfristig',
          prompt: R`Wie verhält sich die Konzentration langfristig, also für $t\to\infty$?`,
          options: [
            { t: R`$f(t)\to 0$, denn $e^{-0{,}5t}$ geht schneller gegen 0, als $10t$ wächst.`, ok: true, fb: R`Richtig: Die e-Funktion „gewinnt“ gegen jede Potenz von $t$.` },
            { t: R`$f(t)\to\infty$, denn $10t$ wird beliebig groß.`, fb: R`Schau in den Wirkstoff-Monitor: Der Graph nähert sich der $t$-Achse.` },
            { t: R`$f(t)\to 10$`, fb: R`Schau dir den Graphen für große $t$ an.` }
          ] },
        { type: 'task', kind: 'heft', id: 'x5-heft', title: 'Heft-Checkpoint: Nachweis',
          prompt: R`Weise rechnerisch nach, dass $f''(t)=(2{,}5t-10)\,e^{-0{,}5t}$ gilt und dass bei $t=4$ tatsächlich eine Wendestelle vorliegt.`,
          solution: R`
            <p>$f'(t)=(10-5t)\,e^{-0{,}5t}$. Produktregel mit $u=10-5t$, $u'=-5$, $v=e^{-0{,}5t}$, $v'=-0{,}5e^{-0{,}5t}$:</p>
            <p>$f''(t)=-5e^{-0{,}5t}+(10-5t)(-0{,}5)e^{-0{,}5t}=(-5-5+2{,}5t)\,e^{-0{,}5t}=(2{,}5t-10)\,e^{-0{,}5t}$</p>
            <p>$f''(t)=0 \Leftrightarrow 2{,}5t=10 \Leftrightarrow t=4$. Vorzeichenwechsel: Für $t\lt 4$ ist $f''(t)\lt 0$, für $t>4$ ist $f''(t)>0$. Also liegt bei $t=4$ eine Wendestelle vor.</p>` }
      ],
      outro: R`Analyse komplett! Du hast alle fünf Buchstaben. Jetzt fehlt nur noch die Prüfungssimulation.`
    },

    /* ---------------------------------------------------------------- 6 */
    {
      id: 'x6', nr: 6, title: 'Prüfungssimulation', icon: '📝', letter: null, minutes: 40, final: true,
      topic: 'Mini-Klausur mit hilfsmittelfreiem Teil und GeoGebra-Teil',
      blocks: [
        { type: 'story', html: R`Letzte Station: die Prüfungssimulation. Sie ist aufgebaut wie eine Klausur: Teil A ohne Hilfsmittel, Teil B mit GeoGebra. Bearbeite beide Teile <strong>vollständig im Heft</strong> und bewerte dich danach selbst mit dem Erwartungshorizont. Nimm dir etwa 15 Minuten für Teil A und 20 Minuten für Teil B.` },
        { type: 'task', kind: 'heft', id: 'x6-a', title: '🚫🧮 Teil A – ohne Hilfsmittel (12 Punkte)',
          prompt: R`
            <p><strong>A1</strong> (4 P.) Bestimme die erste Ableitung von &nbsp; a) $f(x)=(2x-1)\,e^{-x}$ &nbsp;&nbsp; b) $g(x)=4e^{3x-6}+x^2$.</p>
            <p><strong>A2</strong> (4 P.) Begründe ohne Rechnung, dass der Graph von $h(x)=-2e^{0{,}5x}+3$ genau eine Nullstelle hat.</p>
            <p><strong>A3</strong> (4 P.) Zeige, dass der Graph von $k(x)=x\cdot e^x$ an der Stelle $x=-1$ einen Tiefpunkt hat.</p>`,
          solution: R`
            <p><strong>A1</strong> a) $f'(x)=2e^{-x}+(2x-1)(-e^{-x})=(3-2x)\,e^{-x}$ (2 P.)<br>
            b) $g'(x)=12e^{3x-6}+2x$ (2 P.)</p>
            <p><strong>A2</strong> $h'(x)=-e^{0{,}5x}\lt 0$, also ist $h$ streng monoton fallend (1 P.). Für $x\to-\infty$ gilt $h(x)\to 3>0$ (1 P.), für $x\to+\infty$ gilt $h(x)\to-\infty$ (1 P.). Da $h$ stetig ist und streng fällt, wird der Wert 0 genau einmal angenommen (1 P.).</p>
            <p><strong>A3</strong> $k'(x)=(1+x)\,e^x$, $k''(x)=(2+x)\,e^x$ (2 P.)<br>
            $k'(-1)=0\cdot e^{-1}=0$ (1 P.); &nbsp; $k''(-1)=1\cdot e^{-1}>0$, also Tiefpunkt (1 P.).</p>
            <p class="klein">Zähle deine Punkte: 10–12 sehr sicher, 7–9 gut, unter 7 noch einmal die Räume 1, 2 und 5 wiederholen.</p>` },
        { type: 'task', kind: 'heft', id: 'x6-b', title: '🧮 Teil B – mit GeoGebra (16 Punkte)',
          prompt: R`
            <p>Nach einer Störung wird die Temperatur in einem Brutschrank durch $T(t)=37+4t\cdot e^{-0{,}5t}$ beschrieben ($t$ in Stunden nach der Störung, $T$ in °C).</p>
            <p><strong>a)</strong> (2 P.) Gib die Temperatur zum Zeitpunkt der Störung an und beschreibe das Verhalten von $T$ für $t\to\infty$ im Sachzusammenhang.</p>
            <p><strong>b)</strong> (5 P.) Bestimme rechnerisch den Zeitpunkt der höchsten Temperatur und die Höchsttemperatur. (Kontrolle: $T'(t)=(4-2t)\,e^{-0{,}5t}$)</p>
            <p><strong>c)</strong> (5 P.) Es gilt $T''(t)=(t-4)\,e^{-0{,}5t}$. Bestimme den Zeitpunkt, zu dem die Temperatur am stärksten sinkt, und gib die Änderungsrate zu diesem Zeitpunkt an.</p>
            <p><strong>d)</strong> (4 P.) Der Brutschrank gilt wieder als stabil, sobald die Temperatur nach dem Maximum unter 37,5 °C sinkt. Bestimme diesen Zeitpunkt mit GeoGebra.</p>`,
          solution: R`
            <p><strong>a)</strong> $T(0)=37$: Zum Zeitpunkt der Störung hat der Brutschrank 37 °C (1 P.). Für $t\to\infty$ geht $4t\cdot e^{-0{,}5t}\to 0$, also $T(t)\to 37$. Die Temperatur pendelt sich langfristig wieder bei 37 °C ein (1 P.).</p>
            <p><strong>b)</strong> $T'(t)=4e^{-0{,}5t}+4t\cdot(-0{,}5)e^{-0{,}5t}=(4-2t)\,e^{-0{,}5t}$ (2 P.)<br>
            $T'(t)=0 \Leftrightarrow 4-2t=0 \Leftrightarrow t=2$ (1 P.); &nbsp; $T''(2)=-2e^{-1}\lt 0$, also Maximum (1 P.)<br>
            $T(2)=37+8e^{-1}\approx 39{,}94$. Nach 2 Stunden ist die Temperatur mit etwa 39,9 °C am höchsten (1 P.).</p>
            <p><strong>c)</strong> $T''(t)=0 \Leftrightarrow t=4$ (1 P.). Vorzeichenwechsel von $-$ nach $+$, also ist $T'$ dort minimal (1 P.).<br>
            $T'(4)=(4-8)\,e^{-2}=-4e^{-2}\approx-0{,}54$ (2 P.). Nach 4 Stunden sinkt die Temperatur am stärksten, um etwa 0,54 °C pro Stunde (1 P.).</p>
            <p><strong>d)</strong> Ansatz $T(t)=37{,}5$, also $4t\cdot e^{-0{,}5t}=0{,}5$ (1 P.). GeoGebra liefert $t\approx 0{,}14$ (vor dem Maximum) und $t\approx 8{,}42$ (2 P.).<br>
            Nach etwa 8,4 Stunden ist der Brutschrank wieder stabil (1 P.).</p>
            <p class="klein">Zähle deine Punkte: 13–16 sehr sicher, 9–12 gut, unter 9 noch einmal die Räume 4 und 5 wiederholen.</p>` },
        { type: 'code' }
      ]
    },

    /* ---------------------------------------------------------------- Bonus */
    {
      id: 'x7', nr: 7, part: 2, bonus: true, title: 'Trainingslager', icon: '🏋️', letter: null, minutes: 'beliebig',
      topic: 'Endlos viele Zufallsaufgaben: Ableiten und Tangenten',
      blocks: [
        { type: 'story', html: R`Willkommen im Trainingslager! Hier gibt es <strong>unbegrenzt viele Zufallsaufgaben</strong>. Wer seine Ableitungen im Schlaf kann, schreibt in der Klausur entspannt. Schaffst du eine Serie von 10 richtigen Lösungen in Folge?` },
        { type: 'trainer', id: 'tr-kette', gen: 'kette', title: 'Trainer 1: Kettenregel' },
        { type: 'trainer', id: 'tr-produkt', gen: 'produkt', title: 'Trainer 2: Produkt- und Kettenregel' },
        { type: 'trainer', id: 'tr-tangente', gen: 'tangente', title: 'Trainer 3: Tangenten' }
      ]
    }
  ];

  var SELBST = [
    'den Einfluss der Parameter in c·e^(ax)+d beschreiben und Parameter aus Bedingungen bestimmen.',
    'Tangenten und Normalen bestimmen, auch mit Ketten- und Produktregel.',
    'Sachtexte in Bedingungen übersetzen und Funktionen rekonstruieren.',
    'Funktionen mit e im Sachzusammenhang untersuchen und die Ergebnisse deuten.',
    'hilfsmittelfreie Aufgaben sicher und mit vollständigem Rechenweg lösen.'
  ];

  var UEBEN = [
    { thema: 'Parameter und Eigenschaften', aufgaben: 'S. 42 Nr. 14, 15; S. 46 Nr. 10' },
    { thema: 'Tangenten und Normalen', aufgaben: 'S. 42 Nr. 11; S. 46 Nr. 9 b; S. 49 Nr. 10' },
    { thema: 'Funktionsuntersuchung mit Produktregel', aufgaben: 'S. 49 Nr. 13, 14, 15; S. 58 Nr. 15 a, b' },
    { thema: 'Klausurtraining', aufgaben: 'S. 64 Nr. 2; S. 65 Nr. 8; S. 66 Nr. 4, 5' }
  ];


  /* ---------- Zufallsaufgaben für das Trainingslager ---------- */
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function fmt(n) { var r = Math.round(n * 1000) / 1000; return String(r).replace('.', '{,}'); }
  function coefTex(c) { return c === 1 ? '' : c === -1 ? '-' : fmt(c); }
  function linTex(a, b) {
    var t = a === 1 ? 'x' : a === -1 ? '-x' : fmt(a) + 'x';
    if (b > 0) t += '+' + fmt(b); else if (b < 0) t += '-' + fmt(-b);
    return t;
  }
  function plusTerm(t) { return t.charAt(0) === '-' ? t : '+' + t; }
  function polyTex(p, k) { // p*x^k
    var base = k === 0 ? '' : k === 1 ? 'x' : 'x^{' + k + '}';
    if (k === 0) return fmt(p);
    return coefTex(p) + base;
  }
  function P(n) { return '(' + n + ')'; }

  var TRAINER = {
    kette: function () {
      var c = pick([1, -1, 2, -2, 3, -3, 4, 5, -5, 0.5]);
      var a = pick([2, -2, 3, -3, 4, -1, 0.5, -0.5, 5]);
      var b = pick([0, 1, -1, 2, -2, 3, -3]);
      var extra = pick(['none', 'x2', 'x', 'k']);
      var p = pick([2, -3, 4, -1, 5]);
      var ftex = coefTex(c) + 'e^{' + linTex(a, b) + '}';
      var ans = P(c * a) + '*e^(' + P(a) + '*x+' + P(b) + ')';
      var fstr = P(c) + '*e^(' + P(a) + '*x+' + P(b) + ')';
      var dtex = coefTex(c * a) + 'e^{' + linTex(a, b) + '}';
      if (extra === 'x2') fstr += '+' + P(p) + '*x^2';
      if (extra === 'x') fstr += '+' + P(p) + '*x';
      if (extra === 'k') fstr += '+' + P(p);
      if (extra === 'x2') { ftex += plusTerm(polyTex(p, 2)); ans += '+' + P(2 * p) + '*x'; dtex += plusTerm(polyTex(2 * p, 1)); }
      if (extra === 'x') { ftex += plusTerm(polyTex(p, 1)); ans += '+' + P(p); dtex += plusTerm(fmt(p)); }
      if (extra === 'k') { ftex += plusTerm(fmt(p)); }
      return {
        prompt: 'Bestimme die Ableitung von $f(x)=' + ftex + '$.',
        label: "f'(x) =", answer: ans, fstr: fstr,
        solution: 'Innere Ableitung: $' + fmt(a) + '$, also $f\'(x)=' + dtex + '$' + (extra === 'k' ? ' (die Konstante fällt weg).' : '.')
      };
    },
    produkt: function () {
      var a = pick([1, -1, 2, -2, 0.5, -0.5, 3]);
      if (Math.random() < 0.55) {
        var m = pick([1, 2, -1, 3, -2, 4]), n = pick([1, -1, 2, -3, 4, 0, 5]);
        var u = linTex(m, n), etex = 'e^{' + linTex(a, 0) + '}';
        var A = a * m, B = m + a * n;
        var inner = linTex(A, B);
        if (A === 0) inner = fmt(B);
        return {
          prompt: 'Bestimme die Ableitung von $f(x)=(' + u + ')\\cdot ' + etex + '$ und klammere den e-Term aus.',
          label: "f'(x) =", answer: '(' + P(A) + '*x+' + P(B) + ')*e^(' + P(a) + '*x)', fstr: '(' + P(m) + '*x+' + P(n) + ')*e^(' + P(a) + '*x)',
          solution: '$u=' + u + '$, $u\'=' + fmt(m) + '$, $v=' + etex + '$, $v\'=' + coefTex(a) + etex + '$<br>' +
            '$f\'(x)=' + fmt(m) + '\\cdot ' + etex + '+(' + u + ')\\cdot ' + (a === 1 ? '' : a === -1 ? '(-1)\\cdot ' : '(' + fmt(a) + ')\\cdot ') + etex + '=(' + inner + ')\\,' + etex + '$'
        };
      }
      var k = pick([2, 3]);
      var etex2 = 'e^{' + linTex(a, 0) + '}';
      var inner2 = (a === 1 ? '' : a === -1 ? '-' : fmt(a)) + 'x^{' + k + '}+' + (k === 2 ? '2x' : '3x^{2}');
      return {
        prompt: 'Bestimme die Ableitung von $f(x)=x^{' + k + '}\\cdot ' + etex2 + '$ und klammere den e-Term aus.',
        label: "f'(x) =", answer: '(' + k + '*x^' + (k - 1) + '+' + P(a) + '*x^' + k + ')*e^(' + P(a) + '*x)', fstr: 'x^' + k + '*e^(' + P(a) + '*x)',
        solution: '$u=x^{' + k + '}$, $u\'=' + k + 'x' + (k === 3 ? '^{2}' : '') + '$, $v=' + etex2 + '$, $v\'=' + coefTex(a) + etex2 + '$<br>$f\'(x)=(' + inner2 + ')\\,' + etex2 + '$'
      };
    },
    tangente: function () {
      var typ = pick(['ce', 'lin', 'prod']);
      if (typ === 'ce') {
        var c = pick([2, -1, 3, 4, -2, 5]), a = pick([2, -1, 3, -2, 0.5, 4]);
        return {
          prompt: 'Bestimme die Gleichung der Tangente an den Graphen von $f(x)=' + coefTex(c) + 'e^{' + linTex(a, 0) + '}$ an der Stelle $x_0=0$.',
          label: 't(x) =', answer: P(c * a) + '*x+' + P(c),
          solution: '$f(0)=' + fmt(c) + '$, $f\'(x)=' + coefTex(c * a) + 'e^{' + linTex(a, 0) + '}$, $f\'(0)=' + fmt(c * a) + '$, also $t(x)=' + linTex(c * a, c) + '$'
        };
      }
      if (typ === 'lin') {
        var a2 = pick([1, 2, -1, 3, -2]), x0 = pick([-2, -1, 1, 2, 3]), b = -a2 * x0;
        return {
          prompt: 'Bestimme die Gleichung der Tangente an den Graphen von $f(x)=e^{' + linTex(a2, b) + '}$ an der Stelle $x_0=' + fmt(x0) + '$.',
          label: 't(x) =', answer: P(a2) + '*(x-' + P(x0) + ')+1',
          solution: '$f(' + fmt(x0) + ')=e^0=1$, $f\'(x)=' + coefTex(a2) + 'e^{' + linTex(a2, b) + '}$, $f\'(' + fmt(x0) + ')=' + fmt(a2) + '$, also $t(x)=' + fmt(a2) + '(x' + (x0 > 0 ? '-' + fmt(x0) : '+' + fmt(-x0)) + ')+1=' + linTex(a2, 1 - a2 * x0) + '$'
        };
      }
      var n = pick([1, 2, -1, 3, -2]);
      return {
        prompt: 'Bestimme die Gleichung der Tangente an den Graphen von $f(x)=(' + linTex(1, n) + ')\\cdot e^{x}$ an der Stelle $x_0=0$.',
        label: 't(x) =', answer: P(n + 1) + '*x+' + P(n),
        solution: '$f(0)=' + fmt(n) + '$, $f\'(x)=(' + linTex(1, n + 1) + ')\\,e^x$ (Produktregel), $f\'(0)=' + fmt(n + 1) + '$, also $t(x)=' + (n + 1 === 0 ? fmt(n) : linTex(n + 1, n)) + '$'
      };
    }
  };

  var CODES = { x1: 'PARAMETER', x2: 'TANGENTE', x3: 'BEDINGUNG', x4: 'STRASSE', x5: 'WIRKSTOFF', x6: 'ZERTIFIKAT' };

  var UI = {
    store: 'labor-e-experten-v1',
    title: 'Expertenlabor',
    alarm: '★ Einladung zur Expertenprüfung',
    subtitle: 'Vertiefung und Klausurtraining zur e-Funktion',
    allOpen: true,
    mapSub: 'Alle Räume sind offen. Übe in beliebiger Reihenfolge, am besten zuerst dort, wo du dich noch unsicher fühlst. Jeder bestandene Prüfungsraum liefert einen Buchstaben für dein Expertenzertifikat. Die Prüfungssimulation am Ende ist eine Probeklausur.',
    parts: { 1: 'Expertenprüfung', 2: 'Bonus · jederzeit offen' },
    total: 6,
    code: {
      title: 'Expertenzertifikat freischalten',
      label: 'Deine gesammelten Buchstaben (Prüfungsräume 1–5):',
      button: 'Zertifikat freischalten',
      locked: 'Bearbeite zuerst beide Teile der Prüfungssimulation.'
    },
    monitor: function (state, stations) {
      if (state.finished) return { text: 'bestanden ✓', cls: 'ok' };
      var main = stations.filter(function (s) { return !s.bonus; });
      var n = main.filter(function (s) { return state.done[s.id]; }).length;
      return { text: n + ' / ' + main.length + ' Räume' };
    }
  };

  function finishHtml(state, mins) {
    return '<div class="win"><div class="win-icon">🎓</div><h3>Expertenprüfung bestanden!</h3>' +
      '<p>Herzlichen Glückwunsch! Du bist jetzt offiziell Expertin bzw. Experte für e-Funktionen und bestens auf die Klausur vorbereitet.</p>' +
      '<div class="abschluss"><div class="lr-label">Abschlusscode · zeig ihn deiner Lehrkraft</div><div class="lr-letter klein">' + CODEWORT + '</div>' +
      '<div class="zeit">Bearbeitungszeit: ca. ' + mins + ' min</div></div></div>' +
      '<h3>Wo stehe ich vor der Klausur?</h3><p class="klein">Schätze dich ehrlich ein. Das bleibt nur auf diesem Gerät gespeichert.</p>' +
      '<table class="selbst"><tr><th>Ich kann …</th><th>😀</th><th>🙂</th><th>😕</th></tr>' +
      SELBST.map(function (s, i) {
        return '<tr><td>… ' + s.replace('c·e^(ax)+d', 'c·e<sup>ax</sup>+d') + '</td>' + [0, 1, 2].map(function (v) {
          return '<td><input type="radio" name="sb' + i + '" value="' + v + '"' + (state.selbst[i] === v ? ' checked' : '') + ' aria-label="Stufe ' + (v + 1) + '"></td>';
        }).join('') + '</tr>';
      }).join('') + '</table>' +
      '<h3>Weiter üben im Buch</h3><ul class="ueben">' +
      UEBEN.map(function (u) { return '<li><b>' + u.thema + ':</b> ' + u.aufgaben + '</li>'; }).join('') + '</ul>' +
      '<div class="end-btns"><a class="btn" href="merkblatt/Merkblatt_e-Funktion.pdf" target="_blank" rel="noopener">📄 Merkblatt e-Funktion</a>' +
      '<a class="btn" href="merkblatt/Merkblatt_Produktregel.pdf" target="_blank" rel="noopener">📄 Merkblatt Produktregel</a></div>' +
      '<div class="recode">📓 Wiedereinstiegscode (ins Heft schreiben): <b>' + CODES.x6 + '</b></div>';
  }

  global.LABOR = { INTRO: INTRO, STATIONS: STATIONS, CODEWORT: CODEWORT, SELBST: SELBST, UEBEN: UEBEN, CODES: CODES, UI: UI, finishHtml: finishHtml, TRAINER: TRAINER };
})(window);
