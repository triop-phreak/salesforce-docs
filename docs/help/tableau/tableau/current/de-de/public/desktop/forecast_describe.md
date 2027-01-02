---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76276871b0ecba9f703b1c78e3bc8575bd2c0a3249a4a14fd0fa113588aa863d
title: Dialogfeld "Prognose beschreiben"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/forecast_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/forecast_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7801e588f1a885f43478808765d1301847051e0afc2c0b4ec4a0ab00eae35294
description: Understand the Describe Forecast dialog box and the forecast models Tableau computes.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Prognosebeschreibungen

Im Dialogfeld Prognose beschreiben werden die Prognosemodelle beschrieben, die Tableau für Ihre Visualisierung berechnet hat.

Wenn die Prognose aktiviert ist, können Sie dieses Dialogfeld durch Auswahl von Analyse > Prognose > Prognose beschreiben öffnen.

Die Informationen im Dialogfeld "Prognose beschreiben" sind schreibgeschützt. Sie können jedoch auf In Zwischenablage kopieren klicken und den Bildschirminhalt in ein bearbeitbares Dokument kopieren.

Das Dialogfeld Prognose beschreiben besitzt zwei Registerkarten: die Registerkarte Zusammenfassung und die Registerkarte Modelle.

## Registerkarte "Prognose beschreiben – Zusammenfassung"

Auf der Registerkarte Zusammenfassung werden die von Tableau erstellten Prognosemodelle beschrieben sowie die von Tableau in den Daten aufgedeckten allgemeinen Muster.

### Zur Erstellung von Prognosen verwendete Optionen

In diesem Abschnitt werden die Optionen zusammengefasst, anhand deren Tableau Prognosen erstellt hat. Diese Optionen wurden entweder automatisch von Tableau ausgewählt oder im Dialogfeld Prognoseoptionen angegeben.

- Zeitreihen: Das fortlaufende Datumsfeld, über das die Zeitreihen definiert werden. In bestimmten Fällen ist dieser Wert kein Datum. Weitere Informationen finden Sie unter [Ausführen von Prognosen ohne Datum in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/forecast_no_date.htm).
- Kennzahlen: Die Kennzahlen, deren Werte geschätzt werden.
- Prognose nach vorn: Die Länge und der Datumsbereich der Prognose.
- Prognose basiert auf: Der Datumsbereich der tatsächlichen Daten, mit denen die Prognose erstellt wird.
- Letzte ignorieren: Die Anzahl der Zeiträume am Ende der tatsächlichen Daten, die nicht berücksichtigt werden. Für diese Zeiträume werden Prognosedaten angezeigt. Der Wert wird durch die Option Letzte ignorieren im Dialogfeld "Prognoseoptionen" bestimmt.
- Saisonale Muster: Die Länge des Saisonzyklus, den Tableau in den Daten gefunden hat, oder "Keine", wenn in der Prognose kein Saisonzyklus gefunden wurde.

### Prognosezusammenfassungstabellen

Für jede prognostizierte Kennzahl wird eine Zusammenfassungstabelle angezeigt, in der die Prognose beschrieben wird. Wird die Ansicht mithilfe von Dimensionen in mehrere Bereiche unterteilt, wird in jede Tabelle eine Spalte eingefügt, die die Dimensionen kennzeichnet. Prognosezusammenfassungstabellen enthalten die folgenden Felder:

- Anfang: Der Wert und das Vorhersage-Intervall des ersten Prognosezeitraums.
- Vom Anfang an ändern: Die Differenz zwischen den ersten und den letzten Schätzwerten der Prognose. Das Intervall für diese zwei Punkte wird im Spaltenkopf angezeigt. Wenn die Werte als Prozentsätze angegeben sind, wird in diesem Feld die Änderung des Prozentsatzes im Hinblick auf den ersten Prognosezeitraum angezeigt.
- Saisonaler Effekt: Diese Felder werden für Modelle angezeigt, für die Saisonalität, d. h. ein sich über die Zeit hinweg wiederholendes Muster, besteht. Sie zeigen den Höchst- und Tiefstwert der saisonalen Komponente des letzten vollständigen Saisonzyklus in kombinierter Reihenfolge mit der Zeitreihe aktueller und prognostizierter Werte an. Die saisonale Komponente drückt die Abweichung vom Trend aus und variiert im Bereich um null und ergibt im Lauf der Saison eine Summe von null.
- Beitrag: Das Ausmaß, in dem Trend und Saisonalität zur Prognose beitragen. Diese Werte werden immer als Prozentsatz angegeben und ergeben in der Summe 100 %.
- Qualität: Gibt an, wie gut die Prognose zu den tatsächlichen Daten passt. Mögliche Werte sind GUT, OK und SCHLECHT. Unter einer naiven Prognose versteht man eine Prognose, die für den nächsten Zeitraum den identischen Wert des aktuellen Zeitraums schätzt. Qualität wird relativ zur naiven Prognose ausgedrückt. Somit bedeutet OK, dass die Prognose wahrscheinlich weniger Fehler als eine naive Prognose hat, GUT bedeutet, dass die Prognose weniger als die Hälfte der Fehler hat, und SCHLECHT bedeutet, dass die Prognose mehr Fehler hat.

## Registerkarte "Prognose beschreiben – Modelle"

Auf der Registerkarte Modelle befinden sich vollständigere statistische und Glättungskoeffizientenwerte für die exponentiellen Holt-Winters Glättungsmodelle, auf denen die Prognosen basieren. Für jede prognostizierte Kennzahl wird eine Tabelle angezeigt, welche die von Tableau für die Kennzahl erstellten Prognosemodelle beschreibt. Wird die Ansicht mithilfe von Dimensionen in mehrere Bereiche unterteilt, wird in jede Tabelle eine Spalte eingefügt, die die Dimensionen kennzeichnet. Die Tabelle ist in die folgenden Abschnitte unterteilt:

### Modell

Gibt an, ob die Komponenten Ebene, Trend oder Saison Teil des Modells für die Generierung der Prognose sind. Jede Komponente besitzt einen der folgenden Werte:

- Keine: Die Komponente ist im Modell nicht vorhanden.
- Additiv: Die Komponente wird zur Bildung des prognostizierten Gesamtwertes zu den anderen Komponenten hinzugefügt.
- Multiplikativ: Die Komponente wird zur Bildung des prognostizierten Gesamtwertes mit den anderen Komponenten multipliziert.

### Qualitätsmetriken

Es gibt einen Satz von Werten, die statistische Informationen zur Qualität des Modells bereitstellen:

#### **RMSE**

Mittlerer quadratischer Gesamtfehler:

![Der mittlere quadratische Gesamtfehler wird mithilfe einer mathematischen Formel berechnet.](/tableau/current/de-de/public/desktop/de-de/Img/Equation2.png)

#### **MAE**

Mittlerer absoluter Fehler:

![Eine mathematische Formel.](/tableau/current/de-de/public/desktop/de-de/Img/Equation3.png)

#### **MASE**

Mittlere absolute skalierte Abweichung:

![Eine mathematische Formel.](/tableau/current/de-de/public/desktop/de-de/Img/Equation4.png)

MASE misst die Größe der Abweichung im Vergleich zur Größe des Fehlers einer "naiven" Prognose für den nächsten Schritt als Verhältnis. Bei einer naiven Prognose wird davon ausgegangen, dass der morgige Wert dem heutigen Wert entspricht. Ein MASE-Wert von 0,5 bedeutet, dass die Prognose voraussichtlich die Hälfte der Fehlerquote aufweist wie eine naive Prognose. Das ist besser als ein MASE-Wert von 1,0, der keine Verbesserung gegenüber einer naiven Prognose bedeutet. Da es sich dabei um eine normalisierte Statistik handelt, die für alle Werte definiert ist und die Fehler gleichmäßig gewichtet, ist diese Angabe eine ausgezeichnete Metrik für den Vergleich der Qualität unterschiedlicher Prognosemethoden.

Der Vorteil von MASE im Vergleich zur geläufigeren MAPE-Metrik ist, dass MASE für Zeitreihen definiert wird, die Null enthalten, während dies bei MAPE nicht der Fall ist. Zudem gewichtet MASE Abweichungen einheitlich, während MAPE positiven und/oder extremen Abweichungen mehr Gewicht beimisst.

#### **MAPE**

Mittlerer absoluter prozentualer Fehler:

![Eine in Summennotation ausgedrückte mathematische Formel.](/tableau/current/de-de/public/desktop/de-de/Img/Equation5.png)

MAPE misst die Größe der Abweichung im Vergleich zur Größe der Daten als Prozentwert. Ein MAPE-Wert von 20 % ist also besser als ein MAPE-Wert von 60 %. Fehler ergeben sich aufgrund der Unterschiede zwischen den Antwortwerten, die das Modell abschätzt, und den tatsächlichen Antwortwerten für jeden erklärenden Wert in den Daten. Da es sich dabei um eine normalisierte Statistik handelt, kann damit die Qualität der unterschiedlichen in Tableau berechneten Modelle verglichen werden. Manche Vergleiche sind jedoch unzuverlässig, da bestimmte Fehlerarten größeres Gewicht haben als andere Fehlerarten. Außerdem gibt es keine Definition für Daten mit Nullwerten.

#### **AIC**

Akaike Information Criterion:

![Die Formel zur Berechnung eines statistischen Wertes.](/tableau/current/de-de/public/desktop/de-de/Img/Equation6.png)

AIC ist eine Kennzahl für die Modellqualität. Sie wurde von Hirotugu Akaike entwickelt und "bestraft" komplexe Modelle, um Overfitting zu vermeiden. In dieser Definition ist _k_ die Anzahl der geschätzten Parameter, einschließlich Ausgangszustände, und _SSE_ die Summe der quadratischen Fehler.

#### Variablen

Die Variablen in den vorangegangenen Definitionen haben folgende Bedeutungen:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Variable</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Bedeutung</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">t</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Index eines Zeitraums in einer Zeitreihe</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Länge der Zeitreihe</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">m</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anzahl an Zeiträumen in einer Saison/einem Zyklus</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A(t)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tatsächlicher Wert der Zeitreihe zum Zeitraum t</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">F(t)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Angepasster oder Prognosewert zum Zeitraum t</td></tr></tbody></table>

Residuen: e(t) = F(t)-A(t)

### Glättungskoeffizienten

Abhängig von der Entwicklungsrate der Ebenen-, Trend- oder saisonbedingten Datenkomponenten werden Glättungskoeffizienten so optimiert, dass aktuelleren Datenwerten mehr Gewicht beigemessen wird als älteren, wodurch die Abweichungen für vorausschauende Prognosen innerhalb eines Beispiels minimiert werden. Alpha bezeichnet den Glättungskoeffizienten der Ebene, Beta den Glättungskoeffizienten des Trends und Gamma den saisonalen Glättungskoeffizienten. Je mehr sich ein Glättungskoeffizient der Zahl 1,00 nähert, desto weniger Glättung wird ausgeführt, d. h. schnelle Komponentenänderungen und eine hohe Verlässlichkeit der aktuellen Daten werden ermöglicht. Je mehr sich ein Glättungskoeffizient der Zahl 0,00 nähert, desto mehr Glättung wird ausgeführt, d. h. graduelle Komponentenänderungen werden ermöglicht und die Daten sind weniger verlässlich.