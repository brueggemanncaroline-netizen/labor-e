# Labor e – Lernpfad zur natürlichen Exponentialfunktion (Q1)

Ein digitaler Escape-Room-Lernpfad für den Einstieg in Kapitel 2 („Natürliche Exponentialfunktion“).
Die Schülerinnen und Schüler arbeiten als Praktikanten im Forschungslabor „Labor e“. Eine Bakterienkultur wächst außer Kontrolle,
und mit jedem gelösten Raum erhalten sie einen Buchstaben des Notfall-Codes **ANTIDOT**.

## Räume

| Raum | Inhalt | Buch | ca. |
|---|---|---|---|
| 1 Eingangsschleuse | Wiederholung exponentielles Wachstum | S. 38 | 10 min |
| 2 Messlabor | f′(x) : f(x) ist konstant (GeoGebra) | S. 40 | 20 min |
| 3 Die geheime Basis | e finden, (eˣ)′ = eˣ (GeoGebra) | S. 40 | 15 min |
| 4 Archiv | Ableiten mit eˣ (Faktor-/Summenregel) | S. 41 | 20 min |
| 5 Eigenschaften-Scanner | Graph, Tangente, Monotonie, Krümmung, Asymptote (GeoGebra) | S. 41/42 | 25 min |
| 6 Spiegelkammer | −eˣ, e⁻ˣ, Verschiebungen (GeoGebra) | S. 41/42 | 25 min |
| 7 Turbo-Reaktor | Kettenregel für lineare Terme (GeoGebra) | S. 45/46 | 30 min |
| 8 Kontrollraum | Abschlusscheck, Codewort, Selbsteinschätzung, Merkblatt | S. 66/67 | 20 min |

Insgesamt etwa 165 Minuten reine Arbeitszeit.

## Hinweise für die Lehrkraft

- **Lehrkraft-Ansicht:** `…/index.html?lehrkraft` öffnet alle Räume, ohne dass man sie lösen muss.
- **Fortschritt** wird nur im Browser des jeweiligen iPads gespeichert (localStorage). Es gibt keinen Login und es werden keine Daten übertragen.
  Wechselt jemand das Gerät oder löscht die Browserdaten, beginnt er von vorn. In der Lehrkraft-Ansicht kann man aber direkt in jeden Raum springen.
- **Fortschritt sehen:** Die gesammelten Buchstaben stehen oben in der Kopfzeile. Am Ende zeigt jedes iPad den Abschlusscode „ANTIDOT“ und die Bearbeitungszeit.
- **Heft-Checkpoints** (📓) werden im Heft mit Rechenweg gelöst. Danach vergleichen die Schüler mit der Musterlösung und bestätigen selbst.
- **Termeingabe:** `e^x`, `3e^(2x-1)`, `-0.5x` usw. Dezimalkomma und Malpunkt sind erlaubt. Eine Vorschau zeigt, wie die Eingabe verstanden wird.
  Typische Fehler (z. B. vergessene innere Ableitung) bekommen eine gezielte Rückmeldung.
- **GeoGebra** wird von geogebra.org geladen und braucht daher Internet. Klappt das nicht, zeigt die Seite die Befehle für die GeoGebra-App an.
- **Merkblatt:** `merkblatt/Merkblatt_e-Funktion.pdf` ist die Lückenversion für die Schüler (schwarz-weiß).
  Der Link erscheint im Lernpfad erst nach dem Abschluss. Die Lösung liegt **nicht** im Webordner, sondern separat bei der Lehrkraft.

## Veröffentlichen auf GitHub Pages

1. Neues öffentliches Repository anlegen, z. B. `labor-e`.
2. Den **Inhalt** dieses Ordners hochladen („Add file → Upload files“ und alles hineinziehen).
3. Unter *Settings → Pages* bei *Source* „Deploy from a branch“ wählen, Branch `main`, Ordner `/ (root)`, speichern.
4. Nach ein bis zwei Minuten ist der Lernpfad unter `https://<benutzername>.github.io/labor-e/` erreichbar.
   Am besten als QR-Code an die Tafel.

## Technik

Reines HTML/CSS/JavaScript ohne Build-Schritt. KaTeX liegt lokal unter `vendor/katex` (MIT-Lizenz).
Die Inhalte aller Räume stehen in `js/stations.js` und lassen sich dort direkt ändern.
