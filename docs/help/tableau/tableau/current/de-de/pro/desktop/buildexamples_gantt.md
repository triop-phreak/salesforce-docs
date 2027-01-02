---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 151aaf70e97903ab39dd86e19083037413aebf5e59ae203239e2ccac23b40d71
title: Erstellen eines Gantt-Diagramms
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/buildexamples_gantt.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/buildexamples_gantt.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47241234e7902698434355a59c61e316ed26fde2b71b4f08bd60d4ac4d028b72
description: Build a Gantt chart to show the duration of events or activities over time.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Gantt-Diagramms

Verwenden Sie Gantt-Diagramme, um die Dauer von Ereignissen oder Aktivitäten anzuzeigen.

Bei einem Gantt-Diagramm entspricht jede separate Markierung (normalerweise ein Balken) einer bestimmten Dauer. Sie können beispielsweise ein Gantt-Diagramm verwenden, um die durchschnittliche Lieferzeit für eine Vielzahl von Produkten anzuzeigen.

Einfache Blöcke zum Erstellen eines Gantt-Diagramms sind folgende:

- **Markierungstyp**: Automatisch oder Gantt-Balken. Weitere Informationen zum Markierungstyp "Gantt-Balken" erhalten Sie unter [Gantt-Balken-Markierung](https://help.tableau.com/current/pro/desktop/de-de/viewparts_marks_marktypes.htm#GanttBarMark).
- **Spalten-Container**: Datums- oder Zeitfeld (fortlaufende Kennzahlen)
- **Zeilen-Container**: Dimension(en)
- **Größe**: Kontinuierliche Messung

Führen Sie die folgenden Schritte aus, um ein Gantt-Diagramm zu erstellen, das zeigt, wie viele Tage durchschnittlich zwischen dem Bestell- und Versanddatum vergehen:

1. Verbinden Sie sich mit der Datenquelle **Beispiel - Superstore** (bei Bedarf können Sie diese von der [Tableau Public-Beispieldatenseite](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Dimension Order Date auf Spalten. Tableau aggregiert die Daten nach Jahr und erstellt Spaltenkopfzeilen mit Beschriftungen für die Jahre.
3. Klicken Sie im Container Spalten auf den Dropdown-Pfeil Jahr (Bestelldatum), und wählen Sie dann die Option Woche.
    
    ![Kontextmenü "Dimension".](/tableau/current/de-de/pro/desktop/de-de/Img/gantt_5.png)
    
    Die Spaltenkopfzeilen ändern sich. Die einzelnen Wochen werden nun als Teilstriche angezeigt, da ein Vierjahreszeitraum mehr Wochen enthält (nämlich 208) als in der Ansicht als Beschriftungen angezeigt werden können.
    
    ![Ein Gantt-Diagramm, das die Woche des Bestelldatums anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/gantt_6.png)
4. Ziehen Sie die Dimensionen Unterkategorie und Versandart auf den Container Zeilen. Fügen Sie die Option Versandart rechts neben Unterkategorie ein. Dadurch entsteht eine verschachtelte, zweistufige Hierarchie der Dimensionen entlang der linken Achse.
    
    ![Ein Gantt-Diagramm, das die Verteilung der Versandarten nach Unterkategorien im Zeitverlauf anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/gantt_7_762x466.png)

Als Nächstes werden wir die Größe der Markierungen entsprechend der Länge des Intervalls zwischen dem Bestelldatum und dem Versanddatum anpassen. Erstellen Sie dazu ein berechnetes Feld, um dieses Intervall zu erfassen.

1. Klicken Sie im Symbolleistenmenü auf Analyse > Berechnetes Feld erstellen. Sie können auch mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf ein beliebiges Feld im Bereich Daten klicken und die Option Erstellen > Berechnetes Feld auswählen.
2. Geben Sie Ihrem berechneten Feld im Dialogfeld "Berechnung" den Namen OrderUntilShip.
3. Geben Sie im Feld Formel die folgende Formel ein, und klicken Sie dann auf OK:
    
    `DATEDIFF('day',[Order Date],[Ship Date])`
    
    Die Formel erstellt eine angepasste Kennzahl, die den Unterschied zwischen den Werten Bestelldatum und Versanddatum in Tagen erfasst.
4. Ziehen Sie die Kennzahl OrderUntilShip zu Größe auf der Karte Markierungen.

Die Standardaggregation für OrderUntilShip ist Summe, aber in diesem Fall ist es sinnvoller, den Mittelwert zu ermitteln.

1. Klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf das Feld SUM(OrderUntilShip) auf der Karte Markierungen, und wählen Sie dann Kennzahl (Summe) > Mittelwert aus.
    
    ![Ein Feldkontextmenü, das die Kennzahl von „Summe“ in „Durchschnitt“ ändert.](/tableau/current/de-de/pro/desktop/de-de/Img/gantt_9.png)

Die Ansicht hat nun bereits eine etwas deutlichere Form. Es werden jedoch zu viele Markierungen in der Ansicht zusammengefasst.

![Ein Gantt-Diagramm, das Bestelldaten nach Unterkategorie und Versandart anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/gantt_10.png)

Wir können die Lesbarkeit der Daten verbessern, indem wir ein kleineres Zeitfenster verwenden.

1. Halten Sie die Strg-Taste (bzw. bei Mac-Computern die Optionstaste) gedrückt, und ziehen Sie das Feld Woche(Bestelldatum) aus dem Container Spalten auf den Container Filter.
    
    Indem Sie die Strg-Taste (oder Optionstaste) gedrückt halten, erhält Tableau die Anweisung, dass Sie das Feld mit den von Ihnen hinzugefügten Anpassungen an die neue Position kopieren möchten, ohne es von der alten Position zu entfernen.
2. Wählen Sie im Dialogfeld "Feld filtern" die Option Datumsbereich, und klicken Sie auf Nächste.
3. Stellen Sie ein Zeitintervall von drei Monaten ein, z. B. vom 1.1.2021 bis zum 31.3.2021. Klicken Sie danach auf OK.
    
    Es kann schwierig sein, das genaue Datum mithilfe des Schiebereglers einzustellen. Es ist einfacher, die gewünschten Daten direkt in die Datumsfelder einzugeben oder den Kalender zum Auswählen der Datumsangaben zu verwenden.
    
    ![Ein Datumsfilterdialog, der Ihnen das Filtern nach Datumsbereich, Startdatum, Enddatum oder speziellen Datumsfiltern ermöglicht.](/tableau/current/de-de/pro/desktop/de-de/Img/gantt_1.png)
4. Ziehen Sie die Dimension Versandart auf das Ziel Farbe auf der Karte Markierungen. Nun zeigt Ihre Ansicht alle Arten von Informationen über die Verzögerung zwischen den Bestellzeiten und den Versandzeiten an.
    
    ![Ein Gantt-Diagramm, das das Sendungsvolumen nach Versandart und Unterkategorie veranschaulicht.](/tableau/current/de-de/pro/desktop/de-de/Img/gantt_13.png)
    
    Sie können beispielsweise sehen, bei welchen Versandarten es eher zu größeren Verzögerungen kommt, ob die Verzögerungszeiten je nach Kategorie variieren und ob die Verzögerungszeiten über einen längeren Zeitraum konstant sind.

**Hinweis:** Wenn Sie diese Ansicht in Tableau Server veröffentlichen, können Sie Filter integrieren, mit denen die Benutzer in der Ansicht interagieren und so beispielsweise das Zeitfenster verändern oder einzelne Kategorien oder Versandarten herausfiltern können. Weitere Informationen finden Sie unter [Veröffentlichen von Datenquellen und Arbeitsmappen](https://help.tableau.com/current/pro/desktop/de-de/publish_overview.htm).