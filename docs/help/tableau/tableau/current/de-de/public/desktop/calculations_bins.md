---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b894104ab951c953e1458c71d207914efab7cb1eba49797d4540055e2e3d945c
title: Erstellen von Partitionen anhand einer fortlaufenden Kennzahl
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afe2ff7896efcd62924a8138a8e3ec30aee43c4edadf2cf4dc4a34f4c96c25cf
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Partitionen anhand einer fortlaufenden Kennzahl

Manchmal ist es sinnvoll, eine fortlaufende Kennzahl (oder eine numerische Dimension) in Partitionen umzuwandeln.

Jedes diskrete Feld in Tableau kann als Partitionssatz betrachtet werden. Angenommen, Sie erstellen eine Ansicht mit Gewinn in Zeilen und Bundesland in Spalten. Das Feld Bundesland kann als eine Reihe von Partitionen betrachtet werden, wobei jeder Gewinnwert in eine Partition einsortiert wird, die dem Bundesland entspricht, zu dem der Wert aufgezeichnet wurde. Wenn Sie jedoch Werte für Gewinn anzeigen möchten, die Partitionen ohne Verweis auf eine Dimension zugeordnet sind, können Sie eine numerische Partition erstellen, in der jede einzelne Partition einem Wertebereich entspricht.

**Hinweis:** Sie können nur für relationale Datenquellen Partitionen von Daten erstellen, und Felder in Partitionen können nicht in Berechnungen verwendet werden. Es ist jedoch möglich, ein berechnetes Feld zu erstellen, mit dessen Hilfe eine Partition einer bestimmten Größe repliziert wird. So würde zum Beispiel `(FLOOR([Sales]/1000)*1000)` Partitionen mit einer Größe von 1.000 erstellen, die mit Cube-Datenquellen und berechneten Feldern verwendet werden können.

Wenn Sie Partitionen für eine Kennzahl erstellen, erstellen Sie eine neue Dimension. Der Grund dafür ist, dass Sie ein Feld mit einem begrenzten und diskreten Satz an möglichen Werten anhand eines Felds mit unbegrenztem, fortlaufendem Wertebereich erstellen. Wenn eine Dimension erstellt wurde, können Sie diese in eine fortlaufende Dimension umwandeln. Dies ist beispielsweise dann hilfreich, wenn Sie ein Histogramm erstellen möchten. Informationen finden Sie im Thema über das [Erstellen eines Histogramms anhand einer zusammengefassten Dimension](#CreateHisto).

**So erstellen Sie eine zusammengefasste Dimension:**

1. Klicken Sie im Bereich Daten mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf eine Kennzahl, und wählen Sie Erstellen > Partitionen aus.
    
    ![Ein Dropdown-Menü mit Optionen zum Erstellen eines neuen berechneten Felds, einer neuen Gruppe oder einer neuen Partition mit ausgewählter Partition.](/tableau/current/de-de/public/desktop/de-de/Img/calc_bins5.png)
2. Akzeptieren Sie im Dialogfeld "Partitionen erstellen" den vorgeschlagenen neuen Feldnamen oder geben Sie einen anderen Namen für das neue Feld an.
    
    ![Eine Grafik, die das Dialogfeld "Partitionen erstellen" darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/calc_bins3.png)
    
    Im Web ist das Dialogfeld mit "Partitionen bearbeiten" bezeichnet und weist eine leicht abweichende Darstellung auf. Bei den Optionen bestehen jedoch keine Unterschiede.
3. Geben Sie entweder einen Wert in das Feld Partitionsgröße ein oder lassen Sie einen Wert von Tableau berechnen.
    - Wenn Tableau die Optimierungsberechnung schnell genug ausführen kann, ist der an erster Stelle im Feld Größe der Partitionen angezeigte Wert die Schätzung von Tableau für die optimale Partitionsgröße.
    - Kann Tableau die Optimierungsberechnung nicht schnell genug durchführen, wird das Feld Partitionsgröße standardmäßig auf 10 gesetzt. In diesem Fall können Sie auf die Option Partitionsgröße vorschlagen klicken, damit Tableau die Optimierungsberechnung durchführt. Die Formel, die Tableau zum Berechnen einer optimalen Partitionsgröße verwendet, lautet `Number of Bins = 3 + log2(n) * log(n)`.
        
        In dieser Formel steht _n_ für die Anzahl an eindeutigen Zeilen in der Tabelle. Die Größe jeder Partition wird berechnet, indem die Differenz zwischen dem kleinsten und dem größten Wert durch die Anzahl von Partitionen geteilt wird.

Die vier schreibgeschützten Felder im unteren Bereich des Dialogfelds "Partitionen erstellen" zeigen Ihnen die Daten, die Tableau zum Vorschlagen einer Partitionsgröße nutzt. Sie können diese Werte auch bei der manuellen Einstellung der Partitionsgröße berücksichtigen. Die Werte sind:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Mindestwert des Felds.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Höchstwert des Felds.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diff</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Die Differenz zwischen dem Mindest- und dem Höchstwert des Felds.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CntD</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Die Anzahl an eindeutigen Datenwerten (Zeilen).</td></tr></tbody></table>

Nachdem Sie auf OK geklickt haben, um das Dialogfeld „Partitionen erstellen“ zu beenden, wird in der Partition ein neues zusammengefasstes Feld im Bereich Daten angezeigt.

Wenn Sie eine zusammengefasste Dimension zur Ansicht hinzufügen, fungiert jede Partition als Container gleicher Größe, in dem Daten für einen spezifischen Wertebereich zusammengefasst sind. Spalten- oder Zeilenkopfzeilen werden erstellt, wobei jede Partitionsbeschriftung den unteren Grenzwert des Zahlenbereichs angibt, der der Partition zugewiesen ist. Beachten Sie, dass der untere Grenzwert mit einbezogen wird.

## Erstellen eines Histogramms anhand einer zusammengefassten Dimension

Beim Erstellen einer zusammengefassten Dimension können Sie sie als Ausgangspunkt für das Erstellen eines Histogramms verwenden. Verwenden Sie unter Anwendung der entsprechend den obigen Anweisungen erstellten Dimension Vertrieb (Partition) die folgenden Schritte zum Erstellen eines Histogramms.

**Hinweis:** Eine schnellere Möglichkeit, ein Histogramm zu erstellen, besteht in der Verwendung von "Zeig es mir!". Informationen zur Erstellung eines Histogramms mithilfe von "Zeig es mir!" finden Sie unter [Erstellen eines Histogramms](https://help.tableau.com/current/public/desktop/de-de/buildexamples_histogram.htm) im Abschnitt "Praktische Übungen".

1. Klicken Sie auf die Dimension Vertrieb (Partition) im Datenbereich, und wählen Sie In fortlaufend konvertieren aus.
2. Ziehen Sie die Dimension Vertrieb (Partition) aus dem Datenbereich, und legen Sie sie im Container Spalten ab.
3. Ziehen Sie das ursprüngliche Feld Vertrieb aus dem Datenbereich, und legen Sie es im Zeilen\-Container ab.
4. Klicken Sie auf SUMME(Umsatz) auf Zeilen, und ändern Sie die Aggregation von "Summe" in "Anzahl".

Dies führt zu einem Histogramm:

![Ein Diagramm, das die Korrelation zwischen Verkäufen und der Anzahl der Verkäufe zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/calc_bins7.png)