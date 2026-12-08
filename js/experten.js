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
    und einem gemischten Abschlusstraining. Alle Räume sind offen. Du entscheidest selbst, wo du anfängst. Im <strong>Trainingslager</strong> gibt es außerdem endlos viele Zufallsaufgaben. In jedem Prüfungsraum erhältst du einen Buchstaben. Mit dem vollständigen Codewort schaltest du am Ende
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
        { type: 'story', html: R`Erste Prüfung: Im Parameterlabor laufen alle Modelle mit der Form $f(x)=c\cdot e^{ax}+d$. Ein Experte muss sofort sehen, wie $c$, $a$ und $d$ den Graphen beeinflussen. Und umgekehrt muss er die Parameter aus Bedingungen bestimmen können.` },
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
        { type: 'task', kind: 'heftcheck', id: 'x1-param', title: 'Heftaufgabe: Parameter bestimmen',
          prompt: R`
            <p><strong>a)</strong> Der Graph von $f(x)=c\cdot e^{ax}$ verläuft durch $P(0/-4)$ und hat dort die Steigung $-1$. Bestimme den Funktionsterm von $f$.</p>
            <p><strong>b)</strong> Der Graph von $g(x)=c\cdot e^{ax}$ verläuft durch $Q(3/7)$ und hat dort die Steigung $3{,}5$. Bestimme $a$ und $c$. Gib $c$ exakt und gerundet an.</p>
            <p><strong>c)</strong> Begründe ohne weitere Rechnung mithilfe der Vorzeichen von $a$ und $c$, ob die Graphen von $f$ und $g$ steigen oder fallen und wie sie gekrümmt sind.</p>`,
          checks: [
            { label: R`a)\; f(x) =`, term: true, answer: '-4e^(0.25x)' },
            { label: R`b)\; a =`, answer: 0.5, tol: 0.001 },
            { label: R`b)\; c \approx`, answer: 1.5619, tol: 0.006 }
          ],
          solution: R`
            <p><strong>a)</strong> $f(0)=c\cdot e^0=c=-4$. &nbsp; $f'(x)=a\cdot c\cdot e^{ax}$, also $f'(0)=a\cdot c=-1$, d. h. $a\cdot(-4)=-1 \Rightarrow a=\frac{1}{4}$.<br>
            $f(x)=-4e^{\frac{1}{4}x}$</p>
            <p><strong>b)</strong> Es gilt $g'(x)=a\cdot c\cdot e^{ax}=a\cdot g(x)$. Mit $g(3)=7$ und $g'(3)=3{,}5$: $3{,}5=a\cdot 7 \Rightarrow a=0{,}5$.<br>
            $g(3)=c\cdot e^{1{,}5}=7 \Rightarrow c=\frac{7}{e^{1{,}5}}\approx 1{,}56$</p>
            <p><strong>c)</strong> $f$: $a>0$, $c\lt 0$, also $f'(x)=a\,c\,e^{ax}\lt 0$ (fallend) und $f''(x)=a^2c\,e^{ax}\lt 0$ (rechtsgekrümmt).<br>
            $g$: $a>0$, $c>0$, also $g'(x)>0$ (steigend) und $g''(x)>0$ (linksgekrümmt).</p>` },
        { type: 'task', kind: 'heft', id: 'x1-heft', title: 'Heftaufgabe: allgemein begründen',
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
      id: 'x2', nr: 2, title: 'Tangenten-Werkstatt', icon: '📐', letter: 'U', minutes: 40,
      topic: 'Tangenten und Normalen, auch mit Ketten- und Produktregel',
      blocks: [
        { type: 'story', html: R`In der Tangenten-Werkstatt werden Laserstrahlen exakt an Kurven ausgerichtet. Mal berühren sie eine Kurve (Tangente), mal stehen sie senkrecht darauf (Normale).` },
        { type: 'info', title: 'Wissen: Tangente und Normale', html: R`
          <p>Tangente an den Graphen von $f$ an der Stelle $x_0$:</p>
          $$t(x)=f'(x_0)\cdot(x-x_0)+f(x_0)$$
          <p>Die Normale steht senkrecht auf der Tangente. Ihre Steigung ist $m_n=-\frac{1}{f'(x_0)}$ (für $f'(x_0)\neq 0$):</p>
          $$n(x)=-\frac{1}{f'(x_0)}\cdot(x-x_0)+f(x_0)$$` },
        { type: 'task', kind: 'heftcheck', id: 'x2-tn', title: 'Heftaufgabe: Tangente, Normale, Dreieck',
          prompt: R`
            <p>Gegeben ist $f(x)=e^x$.</p>
            <p><strong>a)</strong> Bestimme die Gleichung der Tangente $t$ an den Graphen von $f$ an der Stelle $x_0=1$.</p>
            <p><strong>b)</strong> Bestimme die Gleichung der Normalen $n$ an derselben Stelle.</p>
            <p><strong>c)</strong> Berechne die Schnittpunkte von $t$ und $n$ mit der $x$-Achse.</p>
            <p><strong>d)</strong> Tangente, Normale und $x$-Achse begrenzen ein Dreieck. Berechne seinen Flächeninhalt.</p>`,
          checks: [
            { label: R`a)\; t(x) =`, term: true, answer: 'e x' },
            { label: R`b)\; n(x) =`, term: true, answer: '-(1/e)(x-1)+e' },
            { label: R`c)\; \text{Nullstelle von } n \approx`, answer: 8.389, tol: 0.006 },
            { label: R`d)\; A \approx`, answer: 11.4019, tol: 0.01 }
          ],
          solution: R`
            <p><strong>a)</strong> $f(1)=e$, $f'(1)=e$: &nbsp; $t(x)=e\,(x-1)+e=e\,x$</p>
            <p><strong>b)</strong> $m_n=-\frac{1}{e}$: &nbsp; $n(x)=-\frac{1}{e}(x-1)+e$</p>
            <p><strong>c)</strong> $t(x)=0 \Leftrightarrow x=0$, also $N_t(0/0)$.<br>
            $n(x)=0 \Leftrightarrow \frac{1}{e}(x-1)=e \Leftrightarrow x=1+e^2\approx 8{,}39$, also $N_n(1+e^2/0)$.</p>
            <p><strong>d)</strong> Grundseite auf der $x$-Achse: $g=1+e^2$. Höhe = $y$-Koordinate des Berührpunkts $B(1/e)$: $h=e$.<br>
            $A=\frac{1}{2}\cdot(1+e^2)\cdot e\approx 11{,}40$ FE</p>` },
        { type: 'ggb', id: 'ggb-tangente', title: 'Tangenten-Labor',
          html: R`<p>Verschiebe den Berührpunkt mit $s$. Das Applet zeigt die Tangente und ihren Schnittpunkt $N$ mit der $x$-Achse. Welche Größe bleibt immer gleich?</p>`,
          ggb: {
            view: [-5, 3, -1.5, 6],
            commands: [
              'f(x) = exp(x)', 's = Slider(-3, 1.6, 0.1)', 'SetValue(s, 1)',
              'P = (s, f(s))', 'm = exp(s)', 't(x) = m (x - s) + exp(s)', 'N = (s - exp(s) / m, 0)',
              'Abstand = s - x(N)'
            ],
            colors: { f: [21, 101, 192], t: [230, 81, 0], P: [21, 101, 192], N: [198, 40, 40] },
            fixed: ['f', 't', 'N', 'Abstand']
          } },
        { type: 'task', kind: 'heft', id: 'x2-heft', title: 'Heftaufgabe: Beweis',
          prompt: R`Im Applet hast du beobachtet: Der Abstand zwischen Berührstelle und Schnittpunkt der Tangente mit der $x$-Achse ist immer 1.
            <br><strong>a)</strong> Beweise allgemein: Die Tangente an $f(x)=e^x$ an der Stelle $x_0$ schneidet die $x$-Achse bei $x=x_0-1$.
            <br><strong>b)</strong> Folgere daraus, an welcher Stelle $x_0$ die Tangente durch den Ursprung verläuft.`,
          solution: R`
            <p><strong>a)</strong> Tangente: $t(x)=e^{x_0}(x-x_0)+e^{x_0}=e^{x_0}(x-x_0+1)$.<br>
            $t(x)=0 \;\Leftrightarrow\; e^{x_0}(x-x_0+1)=0 \;\Leftrightarrow\; x-x_0+1=0$ (Satz vom Nullprodukt, $e^{x_0}\neq 0$) $\;\Leftrightarrow\; x=x_0-1$.</p>
            <p><strong>b)</strong> Die Tangente geht durch den Ursprung, wenn ihre Nullstelle bei $x=0$ liegt: $x_0-1=0 \Leftrightarrow x_0=1$. Das passt zu $t(x)=e\,x$ aus der vorigen Aufgabe.</p>` },
        { type: 'task', kind: 'heftcheck', id: 'x2-regeln', title: 'Heftaufgabe: Tangenten mit Ketten- und Produktregel',
          prompt: R`
            <p><strong>a)</strong> Bestimme die Tangente an den Graphen von $f(x)=2e^{8x+3}$ an der Stelle $x_0=-\frac{1}{2}$.</p>
            <p><strong>b)</strong> Bestimme die Tangente an den Graphen von $g(x)=x\cdot e^{-x}$ an der Stelle $x_0=2$.</p>
            <p><strong>c)</strong> Berechne, wo die Tangente aus b) die $x$-Achse schneidet.</p>`,
          checks: [
            { label: R`a)\; t_f(x) =`, term: true, answer: '(16x+10)/e' },
            { label: R`b)\; t_g(x) =`, term: true, answer: '(4-x)e^(-2)' },
            { label: R`c)\; x =`, answer: 4, tol: 0.001 }
          ],
          solution: R`
            <p><strong>a)</strong> $f'(x)=16e^{8x+3}$ (Kettenregel). $f(-\frac{1}{2})=2e^{-1}$, $f'(-\frac{1}{2})=16e^{-1}$.<br>
            $t_f(x)=\frac{16}{e}\left(x+\frac{1}{2}\right)+\frac{2}{e}=\frac{16x+10}{e}$</p>
            <p><strong>b)</strong> Produktregel: $g'(x)=1\cdot e^{-x}+x\cdot(-e^{-x})=(1-x)\,e^{-x}$.<br>
            $g(2)=2e^{-2}$, $g'(2)=-e^{-2}$: &nbsp; $t_g(x)=-e^{-2}(x-2)+2e^{-2}=(4-x)\,e^{-2}$</p>
            <p><strong>c)</strong> $(4-x)\,e^{-2}=0 \Leftrightarrow x=4$, da $e^{-2}\neq 0$.</p>` }
      ],
      outro: R`Alle Laser perfekt ausgerichtet! Im Übersetzungsbüro geht es um Rekonstruktion.`
    },

    /* ---------------------------------------------------------------- 3 */
    {
      id: 'x3', nr: 3, title: 'Übersetzungsbüro', icon: '🗂️', letter: 'L', minutes: 35,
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
              <li>„Zu Beginn steigt der Wasserstand um 3 cm pro Stunde.“ [[3]]</li>
              <li>„Zu Beginn beträgt der Wasserstand 20 cm.“ [[4]]</li>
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
        { type: 'task', kind: 'heftcheck', id: 'x3-steck', title: 'Heftaufgabe: Steckbrief',
          prompt: R`
            <p>Der Graph einer ganzrationalen Funktion 3. Grades hat im Ursprung einen Wendepunkt und im Punkt $H(2/4)$ einen Hochpunkt.</p>
            <p><strong>a)</strong> Stelle den Ansatz und die Bedingungen auf.</p>
            <p><strong>b)</strong> Bestimme den Funktionsterm.</p>
            <p><strong>c)</strong> Gib ohne weitere Rechnung einen Tiefpunkt des Graphen an und begründe.</p>`,
          checks: [
            { label: R`b)\; f(x) =`, term: true, answer: '-1/4x^3+3x' },
            { label: R`c)\; x_T =`, answer: -2, tol: 0.001 },
            { label: R`c)\; y_T =`, answer: -4, tol: 0.001 }
          ],
          solution: R`
            <p><strong>a)</strong> $f(x)=ax^3+bx^2+cx+d$, &nbsp; $f'(x)=3ax^2+2bx+c$, &nbsp; $f''(x)=6ax+2b$<br>
            $f(0)=0$, &nbsp; $f''(0)=0$, &nbsp; $f(2)=4$, &nbsp; $f'(2)=0$</p>
            <p><strong>b)</strong> $f(0)=0 \Rightarrow d=0$; &nbsp; $f''(0)=0 \Rightarrow b=0$<br>
            $f(2)=4$: &nbsp; $8a+2c=4$ &nbsp; (I)<br>
            $f'(2)=0$: &nbsp; $12a+c=0 \Rightarrow c=-12a$ &nbsp; (II)<br>
            (II) in (I): $8a-24a=4 \Rightarrow a=-\frac{1}{4}$, also $c=3$.<br>
            $f(x)=-\frac{1}{4}x^3+3x$</p>
            <p><strong>c)</strong> $f$ enthält nur ungerade Potenzen, der Graph ist also punktsymmetrisch zum Ursprung. Zum Hochpunkt $H(2/4)$ gehört daher der Tiefpunkt $T(-2/-4)$.</p>` },
        { type: 'task', kind: 'heftcheck', id: 'x3-e', title: 'Heftaufgabe: Rekonstruktion mit e',
          prompt: R`
            <p>Der Graph der Funktion $f(x)=a\cdot e^{-x}+b$ schneidet die $y$-Achse im Punkt $P(0/5)$ und hat dort die Steigung $-3$.</p>
            <p><strong>a)</strong> Stelle die Bedingungen auf und bestimme $a$ und $b$.</p>
            <p><strong>b)</strong> Gib die Gleichung der waagerechten Asymptote an und begründe.</p>
            <p><strong>c)</strong> Begründe, dass der Graph von $f$ keine Nullstelle hat.</p>`,
          checks: [
            { label: R`a)\; f(x) =`, term: true, answer: '3e^(-x)+2' },
            { label: R`b)\; \text{Asymptote: } y =`, answer: 2, tol: 0.001 }
          ],
          solution: R`
            <p><strong>a)</strong> $f'(x)=-a\cdot e^{-x}$ (Kettenregel).<br>
            $f(0)=5$: &nbsp; $a+b=5$; &nbsp; $f'(0)=-3$: &nbsp; $-a=-3 \Rightarrow a=3$, also $b=2$.<br>
            $f(x)=3e^{-x}+2$</p>
            <p><strong>b)</strong> Für $x\to+\infty$ gilt $e^{-x}\to 0$, also $f(x)\to 2$. Asymptote: $y=2$.</p>
            <p><strong>c)</strong> $3e^{-x}>0$ für alle $x$, also $f(x)>2>0$. Der Graph hat keine Nullstelle.</p>` }
      ],
      outro: R`Übersetzung perfekt! Jetzt kombinieren wir Rekonstruktion und e-Funktion im Rekonstruktionslabor.`
    },

    /* ---------------------------------------------------------------- 4 */
    {
      id: 'x4', nr: 4, title: 'Rekonstruktionslabor', icon: '🛣️', letter: 'E', minutes: 35,
      topic: 'Rekonstruktion im Sachkontext mit der e-Funktion',
      blocks: [
        { type: 'story', html: R`Die Zufahrtsstraße zum Labor und die Rutsche auf dem Spielplatz des Forschungszentrums müssen neu geplant werden. Dafür brauchen die Ingenieure deine Rekonstruktionskünste.` },
        { type: 'task', kind: 'heftcheck', id: 'x4-strasse', title: 'Heftaufgabe: Die neue Zufahrtsstraße',
          prompt: R`
            <p>Die Zufahrtsstraße verläuft entlang des Graphen von $f(x)=e^x$ für $x\le 1$ (1 LE = 100 m). Sie endet bisher im Punkt $P(1/e)$. Ein neuer Abschnitt soll durch eine ganzrationale Funktion 2. Grades $g$ modelliert werden. Er soll <strong>knickfrei</strong> anschließen und bei $x=4$ seinen nördlichsten Punkt haben.</p>
            <p><strong>a)</strong> Stelle die Bedingungen für $g$ auf und begründe sie.</p>
            <p><strong>b)</strong> Bestimme den Funktionsterm von $g$.</p>
            <p><strong>c)</strong> Berechne, wie weit der nördlichste Punkt der Straße von der $x$-Achse entfernt ist (in m).</p>`,
          checks: [
            { label: R`b)\; g(x) =`, term: true, answer: '-e/6x^2+4e/3x-e/6' },
            { label: R`c)\; g(4) \approx`, answer: 6.7957, tol: 0.006 }
          ],
          hints: [R`Eingabetipp für $g$: <code>-e/6x^2 + 4e/3x - e/6</code>. Die Vorschau zeigt dir den Term mit Brüchen.`],
          solution: R`
            <p><strong>a)</strong> Ansatz: $g(x)=ax^2+bx+c$, $g'(x)=2ax+b$; außerdem $f(1)=e$ und $f'(1)=e$.<br>
            sprungfrei: $g(1)=f(1)=e$; &nbsp; knickfrei: $g'(1)=f'(1)=e$; &nbsp; nördlichster Punkt (Hochpunkt): $g'(4)=0$</p>
            <p><strong>b)</strong> (I) $a+b+c=e$, &nbsp; (II) $2a+b=e$, &nbsp; (III) $8a+b=0$<br>
            (III) − (II): $6a=-e \Rightarrow a=-\frac{e}{6}$; &nbsp; $b=-8a=\frac{4e}{3}$; &nbsp; $c=e-a-b=e+\frac{e}{6}-\frac{8e}{6}=-\frac{e}{6}$<br>
            $g(x)=-\frac{e}{6}x^2+\frac{4e}{3}x-\frac{e}{6}$</p>
            <p><strong>c)</strong> $g(4)=-\frac{16e}{6}+\frac{16e}{3}-\frac{e}{6}=\frac{15e}{6}=2{,}5e\approx 6{,}80$<br>
            Der nördlichste Punkt liegt etwa 680 m nördlich der $x$-Achse.</p>` },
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
        { type: 'task', kind: 'heftcheck', id: 'x4-rutsche', title: 'Heftaufgabe: Die Rutsche',
          prompt: R`
            <p>Das Profil einer Rutsche wird durch $f(x)=c\cdot e^{ax}$ beschrieben ($x$ und $f(x)$ in Metern). Die Rutsche beginnt im Punkt $P(0/4)$ und hat dort die Steigung $-2$.</p>
            <p><strong>a)</strong> Bestimme den Funktionsterm von $f$.</p>
            <p><strong>b)</strong> Berechne die Höhe der Rutsche 3 m (waagerecht gemessen) nach dem Startpunkt.</p>
            <p><strong>c)</strong> Berechne die Steigung der Rutsche an dieser Stelle und begründe, dass die Rutsche überall flacher wird.</p>`,
          checks: [
            { label: R`a)\; f(x) =`, term: true, answer: '4e^(-0.5x)' },
            { label: R`b)\; f(3) \approx`, answer: 0.8925, tol: 0.006 },
            { label: R`c)\; f'(3) \approx`, answer: -0.4463, tol: 0.006 }
          ],
          solution: R`
            <p><strong>a)</strong> $f(0)=c=4$; &nbsp; $f'(x)=a\cdot c\cdot e^{ax}$, $f'(0)=4a=-2 \Rightarrow a=-\frac{1}{2}$. &nbsp; $f(x)=4e^{-\frac{1}{2}x}$</p>
            <p><strong>b)</strong> $f(3)=4e^{-1{,}5}\approx 0{,}89$. Nach 3 m ist die Rutsche noch etwa 0,89 m hoch.</p>
            <p><strong>c)</strong> $f'(x)=-2e^{-\frac{1}{2}x}$, $f'(3)=-2e^{-1{,}5}\approx -0{,}45$.<br>
            $f''(x)=e^{-\frac{1}{2}x}>0$, also ist der Graph linksgekrümmt: Die (negative) Steigung nimmt zu, die Rutsche wird also immer flacher.</p>` }
      ],
      outro: R`Straße und Rutsche sind geplant! Nur noch ein Prüfungsraum vor dem Abschlusstraining: das Analyse-Labor Pro.`
    },

    /* ---------------------------------------------------------------- 5 */
    {
      id: 'x5', nr: 5, title: 'Analyse-Labor Pro', icon: '💊', letter: 'R', minutes: 40,
      topic: 'Funktionsuntersuchung im Sachkontext (Produkt- und Kettenregel)',
      blocks: [
        { type: 'story', html: R`Für einen neuen Wirkstoff wird die Konzentration im Blut durch $f(t)=10t\cdot e^{-0{,}5t}$ beschrieben ($t$ in Stunden nach der Einnahme, $f(t)$ in mg pro Liter). Die Laborleitung will alles über diesen Verlauf wissen.` },
        { type: 'ggb', id: 'ggb-wirkstoff', title: 'Wirkstoff-Monitor',
          html: R`<p>Blau: $f$, rot: $f'$. Mit dem Regler $s$ verschiebst du den Messpunkt. Nutze das Applet erst <strong>nach</strong> deiner Rechnung zur Kontrolle und für Teil e).</p>`,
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
        { type: 'task', kind: 'heftcheck', id: 'x5-analyse', title: 'Heftaufgabe: Der Wirkstoff',
          prompt: R`
            <p><strong>a)</strong> Bestimme $f'(t)$ und klammere den e-Term aus.</p>
            <p><strong>b)</strong> Berechne den Zeitpunkt, zu dem die Konzentration am höchsten ist, und die maximale Konzentration.</p>
            <p><strong>c)</strong> Berechne die mittlere Änderungsrate der Konzentration in den ersten zwei Stunden.</p>
            <p><strong>d)</strong> Weise nach, dass $f''(t)=(2{,}5t-10)\,e^{-0{,}5t}$ gilt. Bestimme den Zeitpunkt, zu dem die Konzentration am stärksten abnimmt, und gib die Abnahmerate an.</p>
            <p><strong>e)</strong> Der Wirkstoff wirkt nur ab einer Konzentration von 2 mg/l. Bestimme mit GeoGebra, ab welchem Zeitpunkt nach dem Maximum die Konzentration unter 2 mg/l fällt.</p>`,
          checks: [
            { label: R`a)\; f'(t) =`, term: true, answer: '(10-5t)e^(-0.5t)' },
            { label: R`b)\; t_{max} =`, answer: 2, tol: 0.01 },
            { label: R`b)\; f(t_{max}) \approx`, answer: 7.3576, tol: 0.006 },
            { label: R`c)\; \bar m \approx`, answer: 3.6788, tol: 0.006 },
            { label: R`d)\; t_W =`, answer: 4, tol: 0.01 },
            { label: R`d)\; f'(t_W) \approx`, answer: -1.3534, tol: 0.006 },
            { label: R`e)\; t \approx`, answer: 7.1543, tol: 0.012 }
          ],
          hints: [R`Zu e): Gib in GeoGebra <code>f(x)=10x*exp(-0.5x)</code> und <code>y=2</code> ein und bestimme die Schnittpunkte.`],
          solution: R`
            <p><strong>a)</strong> $u=10t$, $u'=10$, $v=e^{-0{,}5t}$, $v'=-0{,}5e^{-0{,}5t}$:<br>
            $f'(t)=10e^{-0{,}5t}+10t\cdot(-0{,}5)e^{-0{,}5t}=(10-5t)\,e^{-0{,}5t}$</p>
            <p><strong>b)</strong> $f'(t)=0 \Leftrightarrow 10-5t=0$ (da $e^{-0{,}5t}\neq 0$) $\Leftrightarrow t=2$.<br>
            $f''(2)=(5-10)e^{-1}\lt 0$, also Maximum. $f(2)=20e^{-1}\approx 7{,}36$.<br>
            Nach 2 Stunden ist die Konzentration mit etwa 7,36 mg/l am höchsten.</p>
            <p><strong>c)</strong> $\bar m=\frac{f(2)-f(0)}{2-0}=\frac{20e^{-1}}{2}=10e^{-1}\approx 3{,}68$ mg/l pro Stunde.</p>
            <p><strong>d)</strong> $u=10-5t$, $u'=-5$, $v=e^{-0{,}5t}$, $v'=-0{,}5e^{-0{,}5t}$:<br>
            $f''(t)=-5e^{-0{,}5t}+(10-5t)(-0{,}5)e^{-0{,}5t}=(2{,}5t-10)\,e^{-0{,}5t}$<br>
            $f''(t)=0 \Leftrightarrow t=4$; Vorzeichenwechsel von $-$ nach $+$, also ist $f'$ bei $t=4$ minimal.<br>
            $f'(4)=(10-20)e^{-2}=-10e^{-2}\approx -1{,}35$. Nach 4 Stunden nimmt die Konzentration am stärksten ab, um etwa 1,35 mg/l pro Stunde.</p>
            <p><strong>e)</strong> GeoGebra: Schnittstellen von $f$ und $y=2$ bei $t\approx 0{,}22$ und $t\approx 7{,}15$. Nach etwa 7,15 Stunden fällt die Konzentration unter 2 mg/l.</p>` },
        { type: 'task', kind: 'mc', id: 'x5-wende', title: 'Deuten',
          prompt: R`Welche Aussage beschreibt die Bedeutung der Wendestelle $t=4$ im Sachzusammenhang richtig?`,
          options: [
            { t: R`Nach 4 Stunden nimmt die Konzentration am stärksten ab.`, ok: true, fb: R`Richtig: An der Wendestelle ist $f'$ extremal. Hier ist $f'(4)\lt 0$, also ist es die stärkste Abnahme.` },
            { t: R`Nach 4 Stunden ist der Wirkstoff vollständig abgebaut.`, fb: R`$f(4)=40e^{-2}\approx 5{,}41$, das ist nicht 0.` },
            { t: R`Nach 4 Stunden ist die Konzentration am höchsten.`, fb: R`Das Maximum liegt bei $t=2$. Die Wendestelle beschreibt die Änderungsrate.` }
          ] }
      ],
      outro: R`Analyse komplett! Du hast alle fünf Buchstaben. Jetzt fehlt nur noch das Abschlusstraining.`
    },

    /* ---------------------------------------------------------------- 6 */
    {
      id: 'x6', nr: 6, title: 'Abschlusstraining', icon: '📝', letter: null, minutes: 40, final: true,
      topic: 'Gemischte Übung: Aufgaben ohne Hilfsmittel und mit GeoGebra',
      blocks: [
        { type: 'story', html: R`Letzte Station: das Abschlusstraining mit gemischten Aufgaben. Teil A löst du ohne Hilfsmittel, Teil B mit GeoGebra. Bearbeite beide Teile <strong>vollständig im Heft</strong>, kontrolliere deine Endergebnisse und bewerte dich danach selbst mit der Musterlösung. Nimm dir etwa 15 Minuten für Teil A und 20 Minuten für Teil B.` },
        { type: 'task', kind: 'heftcheck', id: 'x6-a', title: '🚫🧮 Teil A – ohne Hilfsmittel (12 Punkte)',
          prompt: R`
            <p><strong>A1</strong> (4 P.) Bestimme die erste Ableitung von &nbsp; a) $f(x)=(2x-1)\,e^{-x}$ &nbsp;&nbsp; b) $g(x)=4e^{3x-6}+x^2$.</p>
            <p><strong>A2</strong> (4 P.) Begründe ohne Rechnung, dass der Graph von $h(x)=-2e^{0{,}5x}+3$ genau eine Nullstelle hat.</p>
            <p><strong>A3</strong> (4 P.) Zeige, dass der Graph von $k(x)=x\cdot e^x$ an der Stelle $x=-1$ einen Tiefpunkt hat, und gib seine $y$-Koordinate exakt an.</p>`,
          checks: [
            { label: R`A1\,a)\; f'(x) =`, term: true, answer: '(3-2x)e^(-x)' },
            { label: R`A1\,b)\; g'(x) =`, term: true, answer: '12e^(3x-6)+2x' },
            { label: R`A3\; y_T =`, term: true, answer: '-1/e' }
          ],
          solution: R`
            <p><strong>A1</strong> a) $f'(x)=2e^{-x}+(2x-1)(-e^{-x})=(3-2x)\,e^{-x}$ (2 P.)<br>
            b) $g'(x)=12e^{3x-6}+2x$ (2 P.)</p>
            <p><strong>A2</strong> $h'(x)=-e^{0{,}5x}\lt 0$, also ist $h$ streng monoton fallend (1 P.). Für $x\to-\infty$ gilt $h(x)\to 3>0$ (1 P.), für $x\to+\infty$ gilt $h(x)\to-\infty$ (1 P.). Da $h$ stetig ist und streng fällt, wird der Wert 0 genau einmal angenommen (1 P.).</p>
            <p><strong>A3</strong> $k'(x)=(1+x)\,e^x$, $k''(x)=(2+x)\,e^x$ (2 P.)<br>
            $k'(-1)=0\cdot e^{-1}=0$; &nbsp; $k''(-1)=1\cdot e^{-1}>0$, also Tiefpunkt (1 P.). $k(-1)=-e^{-1}=-\frac{1}{e}$, also $T\left(-1/-\frac{1}{e}\right)$ (1 P.).</p>
            <p class="klein">Zähle deine Punkte: 10–12 sehr sicher, 7–9 gut, unter 7 noch einmal die Räume 1, 2 und 5 wiederholen.</p>` },
        { type: 'task', kind: 'heftcheck', id: 'x6-b', title: '🧮 Teil B – mit GeoGebra (16 Punkte)',
          prompt: R`
            <p>Nach einer Störung wird die Temperatur in einem Brutschrank durch $T(t)=37+4t\cdot e^{-0{,}5t}$ beschrieben ($t$ in Stunden nach der Störung, $T$ in °C).</p>
            <p><strong>a)</strong> (2 P.) Gib die Temperatur zum Zeitpunkt der Störung an und berechne die Temperatur 6 Stunden nach der Störung.</p>
            <p><strong>b)</strong> (5 P.) Bestimme rechnerisch den Zeitpunkt der höchsten Temperatur und die Höchsttemperatur.</p>
            <p><strong>c)</strong> (5 P.) Es gilt $T''(t)=(t-4)\,e^{-0{,}5t}$. Bestimme den Zeitpunkt, zu dem die Temperatur am stärksten sinkt, und gib die Änderungsrate zu diesem Zeitpunkt an.</p>
            <p><strong>d)</strong> (4 P.) Der Brutschrank gilt wieder als stabil, sobald die Temperatur nach dem Maximum unter 37,5 °C sinkt. Bestimme diesen Zeitpunkt mit GeoGebra.</p>`,
          checks: [
            { label: R`a)\; T(6) \approx`, answer: 38.1949, tol: 0.006 },
            { label: R`b)\; t_{max} =`, answer: 2, tol: 0.01 },
            { label: R`b)\; T_{max} \approx`, answer: 39.943, tol: 0.006 },
            { label: R`c)\; t_W =`, answer: 4, tol: 0.01 },
            { label: R`c)\; T'(t_W) \approx`, answer: -0.5413, tol: 0.006 },
            { label: R`d)\; t \approx`, answer: 8.4201, tol: 0.012 }
          ],
          solution: R`
            <p><strong>a)</strong> $T(0)=37$: Zum Zeitpunkt der Störung hat der Brutschrank 37 °C (1 P.). $T(6)=37+24e^{-3}\approx 38{,}19$: Nach 6 Stunden sind es etwa 38,2 °C (1 P.).</p>
            <p><strong>b)</strong> $T'(t)=4e^{-0{,}5t}+4t\cdot(-0{,}5)e^{-0{,}5t}=(4-2t)\,e^{-0{,}5t}$ (2 P.)<br>
            $T'(t)=0 \Leftrightarrow 4-2t=0 \Leftrightarrow t=2$ (1 P.); &nbsp; $T''(2)=-2e^{-1}\lt 0$, also Maximum (1 P.)<br>
            $T(2)=37+8e^{-1}\approx 39{,}94$. Nach 2 Stunden ist die Temperatur mit etwa 39,9 °C am höchsten (1 P.).</p>
            <p><strong>c)</strong> $T''(t)=0 \Leftrightarrow t=4$ (1 P.). Vorzeichenwechsel von $-$ nach $+$, also ist $T'$ dort minimal (1 P.).<br>
            $T'(4)=(4-8)\,e^{-2}=-4e^{-2}\approx-0{,}54$ (2 P.). Nach 4 Stunden sinkt die Temperatur am stärksten, um etwa 0,54 °C pro Stunde (1 P.).</p>
            <p><strong>d)</strong> Ansatz $T(t)=37{,}5$, also $4t\cdot e^{-0{,}5t}=0{,}5$ (1 P.). GeoGebra liefert $t\approx 0{,}13$ (vor dem Maximum) und $t\approx 8{,}42$ (2 P.).<br>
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
    { thema: 'Funktionsuntersuchung mit Produktregel', aufgaben: 'S. 49 Nr. 13, 14, 15' },
    { thema: 'Gemischte Aufgaben', aufgaben: 'S. 65 Nr. 8; S. 66 Nr. 1, 4, 5' }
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
    mapSub: 'Alle Räume sind offen. Übe in beliebiger Reihenfolge, am besten zuerst dort, wo du dich noch unsicher fühlst. Jeder bestandene Prüfungsraum liefert einen Buchstaben für dein Expertenzertifikat.',
    parts: { 1: 'Expertenprüfung', 2: 'Bonus · jederzeit offen' },
    total: 6,
    code: {
      title: 'Expertenzertifikat freischalten',
      label: 'Deine gesammelten Buchstaben (Prüfungsräume 1–5):',
      button: 'Zertifikat freischalten',
      locked: 'Bearbeite zuerst beide Teile des Abschlusstrainings.'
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
      '<a class="btn" href="merkblatt/Merkblatt_Produktregel.pdf" target="_blank" rel="noopener">📄 Merkblatt Produktregel</a>' +
      '<button type="button" class="btn primary dl-notes">⬇ Meine Mitschrift als PDF</button></div>' +
      '<div class="recode">📓 Wiedereinstiegscode (ins Heft schreiben): <b>' + CODES.x6 + '</b></div>';
  }

  global.LABOR = { INTRO: INTRO, STATIONS: STATIONS, CODEWORT: CODEWORT, SELBST: SELBST, UEBEN: UEBEN, CODES: CODES, UI: UI, finishHtml: finishHtml, TRAINER: TRAINER };
})(window);
