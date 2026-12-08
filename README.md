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
| **Teil 2: Die Mutation** | | | |
| 9 Doppelreaktor | Produktregel entdecken (GeoGebra) und anwenden | S. 47/48 | 35 min |
| 10 Analyse-Zentrale | Produkt- und Kettenregel, Satz vom Nullprodukt, Extrempunkte, Tangente (GeoGebra) | S. 48/49 | 45 min |

Teil 1 dauert etwa 165 Minuten, Teil 2 etwa 80 Minuten. Abschlusscode Teil 1: **ANTIDOT**, Teil 2: **PRODUKT**.

## Expertenlabor (Vertiefung und Klausurtraining)

Zweiter Link: `…/labor-e/experten.html`. Hier wird der gesamte Klausurstoff (Räume 1–10) verknüpft und geübt, dazu kommt die Rekonstruktion im Sachkontext. Alle Räume sind von Anfang an offen. Abschlusscode: **EULER**. Der Fortschritt wird getrennt vom eigentlichen Lernpfad gespeichert.

| Raum | Inhalt | ca. |
|---|---|---|
| 1 Parameterlabor | c·e^(ax)+d: Monotonie, Krümmung, Asymptote; Parameter aus Bedingungen bestimmen | 30 min |
| 2 Tangenten-Werkstatt | Tangenten und Normalen, auch mit Ketten- und Produktregel; kleiner Beweis | 35 min |
| 3 Übersetzungsbüro | Rekonstruktion: Sachtexte in Bedingungen übersetzen, Steckbriefaufgabe | 25 min |
| 4 Rekonstruktionslabor | Straße knickfrei an eˣ anschließen (Buch S. 42 Nr. 17), Rutschenprofil c·e^(ax) rekonstruieren | 35 min |
| 5 Analyse-Labor Pro | Funktionsuntersuchung im Sachkontext f(t) = 10t·e^(−0,5t), mit GeoGebra-Teil | 40 min |
| 6 Abschlusstraining | Gemischte Übung: Teil A ohne Hilfsmittel, Teil B mit GeoGebra, mit Musterlösung und Punkten zur Selbstkontrolle | 40 min |
| Bonus: Trainingslager | Endlos viele Zufallsaufgaben: Kettenregel, Produktregel, Tangenten | beliebig |

Wiedereinstiegscodes im Expertenlabor: PARAMETER, TANGENTE, BEDINGUNG, STRASSE, WIRKSTOFF, ZERTIFIKAT (nach Raum 1–6).

## Wiedereinstiegscodes

Nach jedem Raum erscheint ein Code, den die Schüler ins Heft schreiben. Auf dem Lageplan öffnet er auf jedem Gerät wieder den nächsten Raum.

| nach Raum | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Code | ZELLE | PIPETTE | TRESOR | ARCHIV | SCANNER | SPIEGEL | REAKTOR | MUTANT | HELIX | LABORPROFI |

## Hinweise für die Lehrkraft

- **Lehrkraft-Ansicht:** `…/index.html?lehrkraft` öffnet alle Räume, ohne dass man sie lösen muss.
- **Fortschritt** wird nur im Browser des jeweiligen iPads gespeichert (localStorage). Es gibt keinen Login und es werden keine Daten übertragen.
  Wechselt jemand das Gerät oder löscht die Browserdaten, beginnt er von vorn. In der Lehrkraft-Ansicht kann man aber direkt in jeden Raum springen.
- **Fortschritt sehen:** Die gesammelten Buchstaben stehen oben in der Kopfzeile. Am Ende zeigt jedes iPad den Abschlusscode „ANTIDOT“ und die Bearbeitungszeit.
- **Heft-Checkpoints** (📓) werden im Heft mit Rechenweg gelöst. Danach vergleichen die Schüler mit der Musterlösung und bestätigen selbst.
- **Termeingabe:** `e^x`, `3e^(2x-1)`, `-0.5x` usw. Dezimalkomma und Malpunkt sind erlaubt. Eine Vorschau zeigt, wie die Eingabe verstanden wird.
  Typische Fehler (z. B. vergessene innere Ableitung) bekommen eine gezielte Rückmeldung.
- **GeoGebra** wird von geogebra.org geladen und braucht daher Internet. Klappt das nicht, zeigt die Seite die Befehle für die GeoGebra-App an.
- **Merkblatt Teil 2:** `merkblatt/Merkblatt_Produktregel.pdf` erscheint am Ende von Raum 10.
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
