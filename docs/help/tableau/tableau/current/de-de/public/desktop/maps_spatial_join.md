---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b656f13737cb9f1b2a6f58017ff53cecd3b1f4857b2a23307af98327c47f941c
title: Verknüpfen räumlicher Dateien in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cca89f18d721f669f1c62923e978718d901bbab766b21804301dfb38335119c
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verknüpfen räumlicher Dateien in Tableau

Mithilfe von räumlichen Daten können Sie Karten oder andere Diagrammtypen in Tableau erstellen. Wenn Sie über zwei räumliche Datenquellen verfügen, können Sie diese mithilfe ihrer räumlichen Funktionen (Geografie oder Geometrie) verknüpfen. Sie können entweder zwei räumliche Dateien miteinander verknüpfen oder eine räumliche Berechnung verwenden, um eine räumliche Datei mit nicht-räumlichen Daten zu verknüpfen, die über Felder für Breiten- und Längengrade enthalten.

Tableau unterstützt Verbindungen zu den folgenden räumlichen Datenquellen:

- Shapefiles
- MapInfo-Tabellen
- KML-Dateien (Keyhole Markup Language).
- GeoJSON-Dateien
- TopoJSON-Dateien
- Esri File-Geodatenbanken

Wenn Sie WKT (Well Known Text) in einer CSV- oder Excel-Datei haben, können Sie die Daten importieren und dann auf der Seite "Datenquelle" in räumliche Daten übersetzen. Sie können auch MAKEPOINT verwenden, um Daten, die Längen- und Breitengradkoordinaten enthalten, in räumliche Daten umzuwandeln. Informationen dazu finden Sie unter [Erstellen einer räumlichen Datenquelle mit MAKEPOINT](https://help.tableau.com/current/public/desktop/de-de/functions_functions_spatial.htm#Create).

Mehr Informationen darüber, zu welchen Typen räumlicher Dateien Sie in Tableau eine Verbindung herstellen können und wie solche Verbindungen hergestellt werden, finden Sie in dem Connector-Beispiel [Räumliche Datei](https://help.tableau.com/current/public/desktop/de-de/examples_spatial_files.htm).

**Wichtiger Hinweis:** Ab Tableau 2021.3 können Sie zwischen Punkt/Polygon-, Polygon/Linie-, Polygon/Polygon- und Linie-/Polygon-Features räumliche Verknüpfungen erstellen. In Tableau 2021.2 und früheren Versionen können Sie räumliche Verknüpfungen nur zwischen Punkten und Polygonen erstellen.

## Verknüpfen räumlicher Dateien

> [!TIP]
> 
> Tipp: Wenn Sie Verknüpfungen anzeigen, bearbeiten oder erstellen möchten, müssen Sie erst eine logische Tabelle im Arbeitsbereich für Beziehungen öffnen (das ist der Bereich, der Ihnen angezeigt wird, wenn Sie das erste Mal eine Datenquelle öffnen oder erstellen) und dann auf den Arbeitsbereich für Verknüpfungen zugreifen.

1. Öffnen Sie Tableau, und stellen Sie eine Verbindung zur ersten räumlichen Datenquelle her.
2. Öffnen Sie den Arbeitsbereich für Verknüpfungen für Ihre Datenquelle, indem Sie auf die Tabelle in dem Arbeitsbereich doppelklicken, um den Arbeitsbereich für Verknüpfungen (physische Ebene) zu öffnen.
3. Klicken Sie oben links auf der Seite "Datenquelle" unter "Verbindungen" auf Hinzufügen.
4. Stellen Sie über das Menü "Datenquelle hinzufügen", das daraufhin angezeigt wird, eine Verbindung zu Ihrer zweiten Datenquelle her. Ziehen Sie die zweite Datenquelle in den Arbeitsbereich für Verknüpfungen.  
    ![Ein Diagramm einer räumlichen Verbindung zwischen räumlichen Datensätzen.](/tableau/current/de-de/public/desktop/de-de/Img/spatial_join1.png)

1. Klicken Sie auf das Symbol Verknüpfen.
2. Gehen Sie im nun angezeigten Dialogfeld "Verknüpfen" wie folgt vor:

- Wählen Sie einen Verknüpfungstyp aus.
    
    Weitere Informationen zu den Verknüpfungstypen finden Sie unter [Verknüpfen Ihrer Daten](https://help.tableau.com/current/public/desktop/de-de/joining_tables.htm#jointypes).
- Wählen Sie unter Datenquelle ein räumliches Feld aus, mit dem verknüpft werden soll.
    
    (Beachten Sie, dass "Geometrie" der standardmäßige Feldname für räumliche Datenquellen ist, mit Ausnahme von SQL Server, wo Feldnamen von Benutzern erstellt werden.) Neben räumlichen Feldern wird ein Globussymbol ![Globussymbol, das darauf hinweist, dass auf das Feld eine geografische Rolle angewendet wurde.](/tableau/current/de-de/public/desktop/de-de/Img/globe.png) angezeigt.
- Wählen Sie für die zweite Datenquelle ein anderes räumliches Feld aus. Wenn Ihre zweite Datenquelle keine räumliche Datei ist und Felder für Breiten- und Längengrade enthält, wählen Sie Verknüpfungsberechnung erstellen als JOIN-Klausel aus, damit Ihre Daten in einer räumlichen Verknüpfung verwendet werden können. Weitere Informationen finden Sie unter [Räumliche Funktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_spatial.htm).
- Klicken Sie auf das Zeichen \=, und wählen Sie dann im Dropdown-Menü die Option Schnittmenge aus. Es können sich nur zwei räumliche Felder kreuzen.
    
    ![Tableau-Verknüpfungsdialog mit Optionen für innere, linke, rechte und vollständige äußere Joins.](/tableau/current/de-de/public/desktop/de-de/Img/spatial_join2.png)

4. Schließen Sie das Dialogfeld "Verknüpfen".
    
    Die Karte wird aktualisiert, um die Anzahl der Wasservogelsichtungen in jedem Becken anzuzeigen, und Sie können nun damit beginnen, Ihre räumlichen Daten zu analysieren.
    
    ![Eine Karte von Japan mit verschiedenen Grüntönen, die den mittleren Steigungswert anzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_spatial_analysis.png)
    
    Weitere Informationen zum Erstellen der verschiedenen Diagrammtypen finden Sie unter [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/public/desktop/de-de/design_and_analyze.htm).

## Fehlerbehebung für räumliche Verknüpfungen

### SQL Server-Fehler: Geometrie ist nicht mit Geografie kompatibel

Obwohl SQL Server sowohl den Geografie- als auch den Geometrie-Datentyp unterstützt, bietet Tableau lediglich Unterstützung für den Geografie-Datentyp aus SQL Server für die folgenden Geografien: EPSG:WGS84 = 4326, EPSG:NAD83 = 4269, EPSG:ETRS89 = 4258. Wenn Sie versuchen, Ihrer Analyse eine andere Geografie oder ein Geometriefeld aus SQL Server hinzuzufügen, erhalten Sie einen Fehler.

### Scheitelpunktsortierung

Scheitelpunkte werden in verschiedenen räumlichen Systemen möglicherweise unterschiedlich sortiert. Wenn zwei räumliche Dateien unterschiedliche Scheitelpunktsortierungen enthalten, kann dies zu Problemen mit der Analyse führen. Tableau interpretiert die Sortierungsspezifikation gemäß der Reihenfolge der räumlichen Datenquelle.

Weitere Informationen finden Sie unter [Spatial Join Slow and Returns Inverted Results Using KML or SQL Spatial Data Imported from Shapefile or GeoJSON](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=de-de) und [Supporting advanced spatial analytics with changes to lines and polygon edges in Tableau](https://www.tableau.com/de-de/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau) in der Tableau-Wissensdatenbank.

## Siehe auch:

[Räumliche Datei](https://help.tableau.com/current/public/desktop/de-de/examples_spatial_files.htm)

[Verknüpfen Ihrer Daten](https://help.tableau.com/current/public/desktop/de-de/joining_tables.htm)

[Erstellen von Tableau-Karten aus räumlichen Dateien](https://help.tableau.com/current/public/desktop/de-de/maps_shapefiles.htm)

[Erstellen von zweiachsigen (geschichteten) Karten in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_dualaxis.htm)