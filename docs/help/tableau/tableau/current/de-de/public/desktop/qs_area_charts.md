---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ef208c6573754481f804313e8cacd8ac009b44e8e8d934debf6d1fa85e4388d
title: "Schnellstart: Bereichsdiagramme"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9ff1937094c7d5c03e01fa079f29e0159959f11641a862cd3d04978635b4b98
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Bereichsdiagramms

Ein Flächendiagramm ist ein Liniendiagramm, bei dem der Bereich zwischen der Linie und der Achse farblich schattiert ist. Diese Diagramme werden üblicherweise zur Darstellung der im Laufe der Zeit akkumulierten Gesamtwerte verwendet und sind eine konventionelle Möglichkeit zur Anzeige gestapelter Linien.

Einfache Blöcke zum Erstellen eines Bereichsdiagramms sind folgende:

- **Markierungstyp**: Bereich
- **Spalten-Container**: Dimension
- **Zeilen-Container**: Kennzahl
- **Farbe**: Dimension

Sie können ein Bereichsdiagramm mit diskreten oder fortlaufenden Dimensionen erstellen.

- _Fortlaufende_ Dimensionen visualisieren Daten mit einer linearen, fortlaufenden Achse. Diese Diagramme sind hilfreich, um Trends und proportionale Änderungen darzustellen, insbesondere wenn die Datenpunkte nicht gleichmäßig verteilt sind.
- _Diskrete_ Dimensionen visualisieren Daten mit diskreten, kategorischen Kopfzeilen. Diese Diagramme sind hilfreich, um inkrementelle Daten darzustellen (z. B. Geschäftszeiträume).

Weitere Informationen zu diskreten und fortlaufenden Datentypen finden Sie unter [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm).

Führen Sie die folgenden Schritte aus, um ein Bereichsdiagramm zu erstellen:

1. Verbinden Sie sich mit der Datenquelle **Beispiel - Superstore** (bei Bedarf können Sie diese von der [Tableau Public-Beispieldatenseite](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Navigieren Sie zu einem neuen Arbeitsblatt.
3. Ziehen Sie das Feld Bestelldatum aus dem Bereich **Daten** in den Spalten\-Container.
4. Klicken Sie im Spalten-Container mit der rechten Maustaste auf JAHR(Bestelldatum), und wählen Sie Monat aus.
    
    ![Filtermenü mit ausgewählter und hervorgehobener Option „Monat“.](/tableau/current/de-de/public/desktop/de-de/Img/area_charts1.2.png)
5. Ziehen Sie den Wert Menge aus dem Bereich **Daten** in den Container Zeilen.
6. Ziehen Sie den Wert Versandart aus dem Bereich **Daten** in den Bereich Farbe auf der Karte "Markierungen".
7. Klicken Sie auf der Karte „Markierungen“ auf die Dropdown-Liste „Markierungstyp“ und wählen Sie Bereich aus.
    
    ![Flächendiagrammtypen, die im Markierungsmenü angezeigt werden, wobei der Typ „Fläche“ ausgewählt ist.](/tableau/current/de-de/public/desktop/de-de/Img/area_charts2.png)

Die Visualisierung wird aktualisiert und zeigt Folgendes an:

![Ein gestapeltes Flächendiagramm zeigt die Anzahl der Bestellungen im Zeitverlauf, segmentiert nach Versandart.](/tableau/current/de-de/public/desktop/de-de/Img/area_charts1.png)

Sie können ein Flächendiagramm auch formatieren. Sie können zum Beispiel die Farblegende bearbeiten und die Beschriftungen und Ränder von Markierungen einblenden. Weitere Informationen finden Sie unter [Formatieren auf Arbeitsblattebene](https://help.tableau.com/current/public/desktop/de-de/formatting_worksheet.htm).

Sie können in Flächendiagrammen auch Aktionen hervorheben. Wenn Sie beispielsweise eine Farbe in der Legende auswählen oder den Marker aktivieren, wird der gesamte Bereich hervorgehoben und nicht nur die Zeile. Weitere Informationen finden Sie unter [Hervorhebungsaktionen](https://help.tableau.com/current/public/desktop/de-de/actions_highlight.htm).