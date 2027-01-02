---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5462284e48b20f780aed398befe8977b2d89b228ab8bc99cc8382309015583d7
title: Dashboard für die Hintergrundprozesskomponente
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aed3dbd2eff639d5e617dcad3c66f611f5286472d1876ef74c79cb142b65a1b0
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[Zum Hauptinhalt springen](#main-content)

# Dashboard für die Hintergrundprozesskomponente

Das **Dashboard für die Hintergrundprozesskomponente** zeigt eine Übersicht der Hintergrundaufträge. In dieser Ansicht finden Sie weitere Informationen zu Folgendem:

- Zeit, die für die Ausführung von Aufträgen benötigt wird.
- Wenn Hintergrundprozesskomponenten ausgelastet oder überlastet sind.
- Aufträge, die erfolgreich abgeschlossen oder abgebrochen wurden oder fehlgeschlagen sind.

Hinweis: Diese Ansicht enthält keine Schemaausführungsaufträge.

> [!IMPORTANT]
> 
> In früheren Versionen von Tableau Server wurden Admin-Ansichten alle in derselben Arbeitsmappe in separaten Registerkarten angezeigt. Die beiden neuen Admin-Ansichten werden jedoch als separate Arbeitsmappen und nicht als Teil der vorhandenen Admin-Ansicht-Arbeitsmappe angezeigt. Auf der Seite "Server" oder "Site-Status" können Sie zu den neuen Admin-Ansichten navigieren:  
> ![Site-Statusseite in Tableau Cloud mit einer Liste von Site-Statusoptionen, einschließlich Hintergrund-Dashboard, Statistiken zu nicht verwendetem Inhalt und anmeldebasierter Lizenznutzung.](/tableau/current/de-de/server-linux/de-de/Img/new-admin-views-nav.png)

## Zusammenfassung und Filter

![Ein Dashboard enthält ein Zeitreihen-Liniendiagramm der Dauer jedes Hintergrundauftrags der letzten 31 Tage, ergänzt durch ein zweites Diagramm, das ein Histogramm der gesamten Auftragslaufzeiten anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/admin-view-backgrounder-dashboard.png)

**A**: Oben befindet sich ein Zusammenfassungsdiagramm, das Ihnen die Anzahl der Aufträge angibt, die erfolgreich waren, fehlgeschlagen sind oder abgebrochen wurden. Sie können auf die Abschnitte des Balkendiagramms klicken, um die Informationen nach Auftragsstatus zu filtern. Dieser Filter wird auf die gesamte Ansicht angewendet und die angezeigten Informationen enthalten nur Aufträge mit dem ausgewählten Auftragsstatus.

**B**: Sie können zusätzliche Filteroptionen suchen, indem Sie auf das Filtersymbol klicken. Es wird ein Filterbereich angezeigt, in dem Sie nach **Aufgabentyp**, **Auftrag ausgeführt bei**, **Site**, **Projekt**, **Inhaltsbesitzer**, **Zeitplan** und **Hintergrundprozess-ID** filtern können. Die Hintergrundprozess-ID gilt nur für einen bestimmten Hintergrundprozess. Sie können dies nutzen, um Informationen über den Fortschritt der einzelnen Hintergrundprozesse anzuzeigen. Wenn Sie einen oder mehrere dieser Filter auswählen, werden diese auf die gesamte Ansicht angewendet.

![Ein Dialogfeld für Dashboard-Filter.](/tableau/current/de-de/server-linux/de-de/Img/admin-view-backgrounder-dashboard-filters.png)

## Details

Das Dashboard für die Hintergrundprozesskomponente besteht aus vier Bereichen, die jeweils unterschiedliche Informationen zu Aufträgen anzeigen. Jeder dieser Bereiche enthält weitere Filter im Dropdown-Menü, die Sie auf diesen speziellen Bereich anwenden können.

1. **Der Bereich oben links** enthält Informationen zu den Aufträgen mit dem ausgewählten Auftragsstatus oder zu den Filtern, die Sie im Filterbereich ausgewählt haben. Wenn keine Auswahl getroffen wird, werden alle Aufträge einbezogen.
    
    Die angezeigten Informationen ändern sich außerdem je nach Ihrer Auswahl aus der Dropdown-Liste:
    
    1. **Gesamtlaufzeit**: zeigt die Gesamtlaufzeit für alle Aufträge mit dem ausgewählten Auftragsstatus und alle anderen ausgewählten Filter an.
        
        Wenn Sie z. B. "Auftragsstatus: Fehlgeschlagen" und "Aufgabentyp: Abonnements" ausgewählt haben, zeigt das Diagramm alle fehlgeschlagenen Abonnementaufträge an.
    2. **Anzahl der Aufträge:** Hier wird die Anzahl der Aufträge angezeigt,die für den ausgewählten Auftragsstatus ausgeführt wurden, sowie alle anderen ausgewählten Filter.
    3. **Maximale Verzögerung**: zeigt an, wie lange die Aufträge vor der Ausführung in die Warteschlange eingereiht wurden.
    
    ![Ein Liniendiagramm, das die maximale Verzögerung von Aufträgen im Laufe der Zeit anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **Der Bereich oben rechts** liefert Ihnen Informationen über die Auslastung oder dazu, wie überlastet die Hintergrundprozesskomponente an einem bestimmten Tag und zu einer bestimmten Zeit ist. Die angezeigten Informationen hängen jedoch von der Filterauswahl ab, die Sie für den Auftragsstatus und andere Optionen im Filterbereich vorgenommen haben.
    
    ![Eine Heatmap, die visuell die Zeit darstellt, die jeder Auftrag im Verlauf der Woche für die Ausführung benötigt.](/tableau/current/de-de/server-linux/de-de/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    Wenn Sie auf das Informationssymbol oben rechts in diesem Bereich klicken, wird eine Farblegende angezeigt.
    
    - Die Variationen in blauer Farbe korrelieren mit der Anzahl der Aufträge, die in diesem Zeitraum ausgeführt werden. Je dunkler das Blau, desto mehr Aufträge werden ausgeführt.
    - Die Variationen in Orange korrelieren mit den Warteschlangenzeiten. Je dunkler das Orange, desto länger die Wartezeit.
    - Mit beiden Metriken können Sie erkennen, wenn der Hintergrundprozess ausgelastet (Dunkelblau) oder überladen (Dunkelorange) ist.
    
    ![Eine Farbkarte mit zwei Variablen, die die Korrelation zwischen Wartezeiten und laufenden Hintergrundaufträge veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **Der Bereich unten links** enthält Informationen zur Laufzeit der Aufträge mit dem ausgewählten Status oder anderer Filter, die Sie im Filterbereich ausgewählt haben. Wenn keine Auswahl getroffen wird, werden alle Aufträge einbezogen. Wählen Sie die Markierungen in den oberen Abschnitten aus, um diesen Abschnitt mit Details für den ausgewählten Inhalt aufzufüllen.
    
    ![Balkendiagramm mit der Gesamtlaufzeit für jeden Auftrag nach Titel.](/tableau/current/de-de/server-linux/de-de/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    Die Dropdown-Auswahl ermöglicht Ihnen weitere Optionen und die angezeigten Informationen ändern sich entsprechend:
    
    - Wenn **Titel** ausgewählt ist, werden die Laufzeitinformationen für jeden einzelnen Auftrag angezeigt.
    - Wenn **Projekt** ausgewählt ist, wird die Gesamtlaufzeit für jedes Projekt angezeigt.
    - Wenn **Auftragsersteller** ausgewählt ist, wird die Gesamtlaufzeit für Aufträge angezeigt, die von einem bestimmten Benutzer erstellt wurden.
    - Wenn **Site** ausgewählt ist, wird die Gesamtlaufzeit für Aufträge an dieser bestimmten Site angezeigt.
    - Wenn **Zeitplan** ausgewählt ist, wird die Gesamtlaufzeit für Aufträge angezeigt, die diesen bestimmten Zeitplan verwenden.
4. **Der Bereich unten rechts** zeigt Ihnen, wie lange es gedauert hat, bis jeder Auftrag ausgeführt wurde.
    
    ![Ein Boxplot, der die Verteilung der Beschäftigungsdauer pro Auftrag zeigt.](/tableau/current/de-de/server-linux/de-de/Img/admin-view-backgrounder-dashboard-botton-right-section.png)