---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89ded75bf5d03ea30a2fe966a96a0901292250a1efc6d4654ebc36f0d52e79b4
title: Erstellen eines Balkendiagramms
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: babfdd2cb410daba2ab1d95c76ba00fc246dcf8710c227e4fa0245e4ec4b8077
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Balkendiagramms

Mit Balkendiagramme können Sie Daten kategorieübergreifend vergleichen. Sie erstellen ein Balkendiagramm, indem Sie eine Dimension im Container Zeilen und eine Kennzahl im Container Spalten bzw. umgekehrt platzieren.

Für ein Balkendiagramm wird der Markierungstyp Balken verwendet. Tableau wählt diesen Markierungstyp aus, wenn die Datenansicht mit einer der beiden nachfolgend gezeigten Feldanordnungen übereinstimmt. Sie können diesen Containern weitere Felder hinzufügen. Weitere Informationen zum Markierungstyp Balken erhalten Sie unter [Balkenmarkierung](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_marktypes.htm#BarMark).

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Erstellt vertikale Balken</b></td><td><b>Erstellt horizontale Balken</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/dataview_examples_bar1a.png" alt="Kategoriekennzahl im Spalten-Container und Gewinnsummenkennzahl im Zeilen-Container."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/dataview_examples_bar1b.png" alt="Die Kennzahl „Summe des Gewinns“ befindet sich im Spalten-Container und die Kennzahl „Kategorie“ im Zeilen-Container."></td></tr></tbody></table>

Um ein Balkendiagramm zu erstellen, das den Gesamtumsatz über einen Vierjahreszeitraum anzeigt, gehen Sie wie folgt vor:

**Hinweis:** Am Ende des Verfahrens gibt es einen zusätzlichen Schritt, den Sie durchführen können, um Gesamtwerte oberhalb der Balken anzuzeigen.

1. Stellen Sie eine Verbindung mit der Datenquelle Beispiel – Superstore her (falls erforderlich, können Sie diese von der Seite [Tableau Public-Beispieldaten](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Dimension Bestelldatum zu Spalten, und ziehen Sie die Kennzahl Umsatz zu Zeilen.

Beachten Sie, dass die Daten nach Jahr aggregiert und Spaltenköpfe angezeigt werden. Die Kennzahl "Umsatz" wird als Summe aggregiert, und es wird eine Achse erstellt, während die Spaltenüberschriften an das untere Ende der Ansicht verschoben werden. Tableau verwendet den Markierungstyp Linie, da Sie die Dimension "Datum" hinzugefügt haben.

![Ein Liniendiagramm veranschaulicht den Aufwärtstrend der Umsätze.](/tableau/current/de-de/public/desktop/de-de/Img/bar_1.png)

5. Wählen Sie auf der Karte **Markierungen** in der Dropdown-Liste die Option Balken.

![Die Dropdown-Option für das Balkendiagramm auf der Karte „Markierungen“.](/tableau/current/de-de/public/desktop/de-de/Img/bar_2.png)

Die Ansicht wechselt zu einem Balkendiagramm.

![Ein Balkendiagramm, das die jährlichen Umsatzzahlen von 2011 bis 2014 anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/bar_3.png)

Die Markierungen (in diesem Fall Balken) sind vertikal, da die Achse vertikal ist. Die Länge jeder Markierung entspricht der Summe der Umsätze für das Jahr. Die hier angegebenen Zahlen stimmen nicht unbedingt mit den Zahlen überein, die Sie sehen, da die Beispieldaten gelegentlich geändert werden.

![Ein Tooltip zeigt das Jahr und den Gesamtumsatz für den ausgewählten Balken an.](/tableau/current/de-de/public/desktop/de-de/Img/bar_4.png)

11. Ziehen Sie die Dimension Versandart auf Farbe auf der Karte **Markierungen**.

Die Ansicht zeigt, wie sich unterschiedliche Versandarten im Lauf der Zeit auf den Gesamtumsatz ausgewirkt haben. Die Verhältnisse sind anscheinend von Jahr zu Jahr konstant.

![Ein gestapeltes Balkendiagramm, das die Verkäufe nach Versandart und Jahr anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/bar_21.png)

14. Ziehen Sie die Dimension Region auf Zeilen links neben Sales, um mehrere Achsen für den Umsatz je nach Region zu erstellen.

![Ein gestapeltes Balkendiagramm, das den Umsatz nach Region und Jahr anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/bar_22.png)

16. Um die Daten der Region "Westen" anzuzeigen, können Sie die anderen Regionen herausfiltern. Ziehen Sie dafür die Dimension Region erneut aus dem Bereich Daten, und zwar dieses Mal zum Container Filter.

![Der Datenbereich, der Seiten-Container, der Filter-Container und die Karte „Markierungen“.](/tableau/current/de-de/public/desktop/de-de/Img/bar_23.png)

18. Deaktivieren Sie im Dialogfeld „\[Region\] filtern“ die Kontrollkästchen Zentrum, Osten und Süden, und klicken Sie dann auf OK.

![Ein gestapeltes Balkendiagramm, das die Verkäufe nach Versandart und Jahr für die Region West anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/bar_25.png)

Die Ansicht gewährt Ihnen Einblick in Ihre Daten. So können Sie z. B. sehen, wie sich die Versandart im Westen über die letzten vier Jahre geändert hat.

## Einen Schritt weiter: Hinzufügen von Summen zu gestapelten Balken

Gesamtsummen für den oberen Bereich von Balken in einem Diagramm hinzuzufügen, ist sehr einfach. Klicken Sie hierfür in der Symbolleiste auf das Symbol Markierungsbeschriftungen anzeigen. Wenn die Balken jedoch anhand von Farbe oder Größe aufgegliedert werden, müsste jedes einzelne Segment beschriftet werden und nicht nur die Gesamtsumme für den Balken. In wenigen Schritten können Sie eine Beschriftung für die Gesamtsumme oben auf jedem Balken hinzufügen, selbst wenn die Balken weiter unterteilt werden. Im nächsten Verfahren fügen Sie – technisch gesehen – eine Referenzlinie hinzu. Wenn Sie diese"Linie" jedoch auf eine bestimmte Weise konfigurieren, erhalten Sie am Schluss die gewünschten Beschriftungen.

1. Ziegen Sie eine Referenzlinie vom Bereich Analyse in die Ansicht, und legen Sie sie auf Zelle ab.
    
    ![Der Analysebereich zeigt die Option zum Hinzufügen einer benutzerdefinierten Referenzlinie.](/tableau/current/de-de/public/desktop/de-de/Img/bar_26.png)
2. Legen Sie in dem Dialogfeld die Aggregation für SUM(Umsatz) auf Summe, die Option Beschriftung auf Wert und die Option Linie unter „Formatierung“ auf Keine fest:
    
    ![Dialogfeld zum Bearbeiten der Referenzlinie, des Bandes oder des Felds eines Diagramms.](/tableau/current/de-de/public/desktop/de-de/Img/bar_27.png)
    
    Klicken Sie anschließend auf OK, um das Dialogfeld "Referenzlinie, -band oder -feld hinzufügen" zu schließen.

In Ihrer Ansicht werden nun Gesamtsummen für die Währung oben in jedem Balken angezeigt:

![Ein gestapeltes Balkendiagramm zeigt die Verkäufe in der Region West nach Jahr.](/tableau/current/de-de/public/desktop/de-de/Img/bar_28.png)

Unter Umständen ist es erforderlich, die Ansicht anzupassen, um einen ansprechenden Gesamteindruck zu erreichen. Wenn die Balken zu nah beieinander liegen, werden die Zahlen abgeschnitten. Drücken Sie auf der Tastatur die Tasten "Ctrl" und "Nach rechts", um die Balken zu verbreitern. Oder, wenn Sie möchten, dass die Gesamtwerte mittig über den Balken stehen sollen – standardmäßig sind sie linksbündig ausgerichtet. Gehen Sie wie folgt vor:

6. Klicken Sie mit der rechten Maustaste auf die Gesamtwerte im Balkendiagramm, und wählen Sie die Option Formatieren aus.
7. Öffnen Sie im Fenster "Format" im Bereich Referenzlinienbeschriftung das Steuerelement Ausrichtung, und wählen Sie für die horizontale Ausrichtung die Option "Zentriert":
    
    ![Dialogfeld zum Formatieren einer Referenzlinie und Festlegen der benutzerdefinierten Ausrichtung für Referenzlinienbeschriftungen.](/tableau/current/de-de/public/desktop/de-de/Img/bar_29.png)

## Andere Ressourcen

[Erstellen eines gruppierten Balkendiagramms](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=de-de) Ein Knowledge Base-Artikel mit eingebetteten Videos, die beschreiben, wie gruppierte Balkendiagramme, auch parallele Balkendiagramme genannt, erstellt werden.