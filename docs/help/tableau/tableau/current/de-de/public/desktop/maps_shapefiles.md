---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b01fcb86cc6e7b06c9210cfd643c2237b647a464704b22f7aa1241b0b506e89a
title: Erstellen von Tableau-Karten aus räumlichen Dateien
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_shapefiles.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_shapefiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d99995e041829cca25b754598c1c7550352ca58bcba2485f092fe6fb087a12bd
description: Create maps from spatial files such as shapefiles, KML, GeoJSON, and geodatabases.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Tableau-Karten aus räumlichen Dateien

Sie können in Tableau Desktop eine Verbindung mit den folgenden räumlichen Dateitypen herstellen: Shapefiles, MapInfo-Tabellen, KML (Keyhole Markup Language)-Dateien, GeoJSON-Dateien, TopoJSON-Dateien und gepackte Geodatenbanken in Form von Esri-Dateien.Anschließend können Sie mithilfe der Daten in diesen Dateien Punkt-, Linien- oder Polygonkarten erstellen.

Mit einer Creator-Lizenz in Tableau Cloud oder Tableau Server können Sie räumliche Dateiformate hochladen, die nur eine Datei benötigen (KML, GeoJSON, TopoJSON, Esri Shapefiles, die in einer `.zip` gepackt sind und Esri File Geodatenbanken mit der Erweiterung `.gdb.zip`), wenn Sie eine neue Arbeitsmappe erstellen und sich mit Daten verbinden.

**Hinweis:** In aktuellen Tableau-Versionen können nur Verbindungen mit Punktgeometrien, linearen Geometrien oder Polygonen hergestellt werden.Sie können keine Verbindung zu gemischten Geometrietypen herstellen.  

## Speicherort für räumliche Dateien

Wenn Sie nicht bereits über räumliche Daten verfügen, können Sie diese in vielen offenen Datenportalen finden.Sie befinden sich auch auf Websites für Ihren Ort oder für eine bestimmte Organisation, sofern sie von ihr bereitgestellt wurde.

Im Folgenden finden Sie einige Beispiele:

- [LONDON DATASTORE](https://data.london.gov.uk/dataset/statistical-gis-boundary-files-london)
- [EGIS South Africa](http://egis.environment.gov.za/Download.aspx?m=25)
- [U.S. Energy Information Administration](https://www.eia.gov/maps/maps.htm#geodata)
- [USGS Water Resources](http://water.usgs.gov/maps.html)
- [Geospatial Information Authority of Japan](http://www.gsi.go.jp/kankyochiri/gm_japan_e.html)
- [Data.gov](https://www.data.gov/)
- [Census.gov](http://www.census.gov/geo/maps-data/)

## Herstellen der Verbindung zu räumlichen Daten

1. In Tableau Desktop: Klicken Sie auf das Symbol „Neue Datenquelle“, und wählen Sie Räumliche Datei aus.  
    In Tableau Cloud oder Tableau Server (Creator-Rolle): Wählen Sie Erstellen > Arbeitsmappe aus.Wählen Sie die Registerkarte Dateien aus.
2. Navigieren Sie zum Ordner, der Ihre räumlichen Daten enthält. Wählen Sie die räumliche Datei aus, zu der Sie eine Verbindung herstellen möchten, und klicken Sie dann auf Öffnen.

**Hinweis:** Zum Herstellen einer Verbindung mit räumlichen Dateien müssen Sie alle der folgenden Dateien in demselben Verzeichnis einschließen:

- **Für Esri Shapefiles:** Der Ordner muss die Dateiformate `.shp`, `.shx`, `.dbf` und `.prj`, sowie auch `.zip` enthalten.Wenn Sie sich mit Esri Shapefiles in Tableau Cloud oder Tableau Server verbinden, muss die Datei in einer `.zip` gepackt sein.
    
    **Für Esri File Geodatenbanken**: Der Ordner muss die Datei Geodatenbanken `.gdb` oder die `.zip` der Datei Geodatenbanken `.gdb.` enthalten.Wenn Sie sich mit Esri Shapefiles in Tableau Cloud oder Tableau Server verbinden, muss die Esri File Geodatabase mit der Erweiterung `.gdb.zip` gepackt sein.
- **Für MapInfo-Tabellen** (nur Tableau Desktop): Der Ordner muss Dateien des Typs `.TAB`, `.DAT`, `.MAP` und `.ID` oder `.MID` und `.MIF` enthalten.
- **Für KML-Dateien**: Der Ordner muss die `.kml`\-Datei enthalten.(Es sind keine weiteren Dateien erforderlich.)
- **Für GeoJSON-Dateien**: Der Ordner muss die `.geojson`\-Datei enthalten. (Es sind keine weiteren Dateien erforderlich.)
- **Für TopoJSON-Dateien**: Der Ordner muss die `.json` oder `.topojson` -Datei enthalten.(Es sind keine weiteren Dateien erforderlich.)

### So interpretiert Tableau Ihre räumlichen Daten

Sobald Sie eine Verbindung mit den räumlichen Daten herstellen, liest Tableau die räumlichen Referenzinformationen des Datensatzes und wandelt die Daten in Längen- und Breitengradkoordinaten um.Unabhängig vom räumlichen Referenzsystem werden alle Daten in **WGS84 (EPSG:4326)** umgewandelt.

**Hinweis:** Vergewissern Sie sich bitte, dass die Datei **UTF-8**\-codiert ist, wenn Ihre Daten keine Umlaute (Akzentzeichen auf Zeichen) anzeigen.

#### das Feld "Geometrie"

Beim Herstellen der Verbindung zu räumlichen Daten erstellt Tableau das Feld "Geometrie" für Ihre Punktgeometrien oder Ihre Polygone.Im Feld "Geometrie" erstellen Sie eine Karte mit Ihren räumlichen Daten.

Die Werte in diesem Feld zeigen den Geometriegrundtyp, z. B. **Punkt**\-für-Punkt-Geometrien, **Linestring** oder **Multilinestring** für lineare Geometrien und **Polygon** oder **Multipolygon**, für Polygone an.Dies ist jedoch einfach ein Alias für die zugrunde liegenden räumlichen Daten.

Weitere Informationen zum Erstellen einer Kartenansicht mit dem Feld "Geometrie" finden Sie im Abschnitt [Erstellen einer Kartenansicht anhand räumlicher Daten](#Build).

## Verknüpfen von räumlichen Daten

Mitunter beinhalten die räumlichen Daten nur die Geometrieinformationen und keine demografischen Daten oder sonstige Informationen.In diesem Fall können Sie eine räumliche Datenquelle mit einem anderen Datenquellentyp oder sogar mit einer anderen räumlichen Datei verknüpfen, die weitere für die Analyse benötigte Informationen enthält, sofern die Dateien über eine gemeinsame Spalte (oder ein gemeinsames Feld) verfügen.

Beispielsweise können Sie eine KML-Datei, die benutzerdefinierte Geografien für Schulbezirke in Oregon (USA) enthält, mit einer Excel-Tabellenkalkulation verknüpfen, die demografische Informationen über diese Schulbezirke enthält.

Weitere Informationen über die verschiedenen Möglichkeiten, räumliche Daten zu verbinden, finden Sie unter [Verknüpfen räumlicher Dateien in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_spatial_join.htm).

## Erstellen einer Kartenansicht anhand räumlicher Daten

1. Öffnen Sie ein neues Arbeitsblatt.
2. Doppelklicken Sie im Bereich "Daten" unter "Kennzahlen" auf das Feld Geometrie.

Das Feld "Geometrie" wird zu "Details" auf der Karte "Markierungen" hinzugefügt, und die (generierten) Felder "Breitengrad" und "Längengrad" werden den Containern "Spalten" und "Zeilen" hinzugefügt.Es wird eine Kartenansicht erstellt.

### Filtern von Geometrien zur Verbesserung der Ansicht

Beim Arbeiten mit umfangreichen räumlichen Datensätzen nimmt das Rendern der Ansicht möglicherweise viel Zeit in Anspruch.In diesem Fall können Sie die Anzahl der zur Ansicht hinzuzufügenden Geometrien mithilfe einer anderen Dimension in Ihrer Datenquelle filtern.Weitere Informationen zum Filtern von Daten finden Sie unter [Filtern von Daten in den Ansichten](https://help.tableau.com/current/public/desktop/de-de/filtering.htm).

Im folgenden Bild wurde beispielsweise die Ansicht mithilfe einer Dimension ("Family Nam") auf eine kleine Teilmenge von Polygonen gefiltert.Die Datenquelle der [IUCN List of Threatened Species](https://www.iucnredlist.org/resources/spatial-data-download) enthält Daten zu gefährdeten Säugetieren weltweit.Demzufolge beinhaltet die Dimension "Family Nam" eine Liste mit Familiennamen für Säugetiere.Diese Ansicht wurde auf einen Familiennamen eingeschränkt: Nashorn.In der Ansicht werden ausschließlich Polygone für Nashörner angezeigt.

![Geometriefeld](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata1.png)

Ohne den Filter werden die Polygone für jedes Säugetier in der Datenquelle weltweit angezeigt und das Rendern der Ansicht nimmt bei jedem Ausführen einer Aktion (beispielsweise beim Auswählen einer Markierung in der Ansicht) mehr Zeit in Anspruch.

![Eine Weltkarte mit blau hervorgehobenen Bereichen, die die Arktis darstellen.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata1.5.png)

### Hinzufügen der Detailgenauigkeit zur Ansicht

Das Feld "Geometrie" ist eine Kennzahl und wird standardmäßig beim Hinzufügen zur Ansicht mithilfe der Aggregation COLLECT in einer einzelnen Markierung aggregiert.All Ihre Polygone oder Markierungen sind in der Ansicht enthalten. Sie fungieren jedoch als einzelne Markierung.Daher müssen Sie:

- Der Ansicht zusätzliche Detailgenauigkeiten hinzufügen, um sie in separate Markierungen aufzuteilen (basierend auf der von Ihnen angegebenen Detailgenauigkeit)
    
    oder
- Die Daten insgesamt disaggregieren, sodass jede einzelne Markierung (Polygon oder Datenpunkt) separat existiert.

**So fügen Sie der Ansicht zusätzliche Detailgenauigkeiten hinzu**:

- Ziehen Sie unter "Dimensionen" mindestens ein Feld zu Details auf der Karte "Markierungen".
    
    ![Eine Karte, die aus räumlichen Daten erstellt und nach der durchschnittlichen Hektarzahl farbcodiert wurde.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata8.gif)

**So disaggregieren Sie die Daten:**

- Klicken Sie auf Analyse, und deaktivieren Sie dann Kennzahlen disaggregieren.
    
    ![Aggregierte Kennzahlen auf einer Karte, die aus räumlichen Daten erstellt wurde.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata9.gif)

## Anpassen der Geometriedarstellung

Sie können das Erscheinungsbild von Punkten, Polygonen und Linien anpassen, indem Sie Farbe hinzufügen, Polygonlinien ausblenden, die oben angezeigten Polygone oder Datenpunkte angeben und die Größe der Datenpunkte anpassen.

### Hinzufügen der Farbe

Ziehen Sie zum Hinzufügen einer Farbe zu Ihren Datenpunkten oder Polygonen eine Dimension oder Kennzahl zu Farbe auf der Karte "Markierungen".

Zum Beispiel ist die Dimension "Präsenz" in den Bildern oben auf "Farbe" platziert, um die Präsenz für ein Tier in einem bestimmten Gebiet darzustellen.

### Ausblenden von Polygonlinien

Standardmäßig werden Polygonlinien angezeigt, wenn Sie eine Polygonkarte aus räumlichen Daten erstellen.Wenn Sie die Ansicht bereinigen möchten, können Sie sie entfernen.

Sehen Sie sich zum Beispiel die folgenden Bilder an.Im ersten Bild werden Polygonlinien gezeigt.Das zweite Bild enthält keine Polygonlinien.

![Eine Karte von Afrika mit rot, orange und blau hervorgehobenen Regionen.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata11.png)

Polygonlinien werden standardmäßig angezeigt.

![Eine Karte von Afrika mit drei hervorgehobenen Ländern.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata12.png)

Polygonlinien entfernt.

So blenden Sie Polygonlinien aus:

1. Klicken Sie auf der Karte "Markierungen" auf Farbe.
2. Wählen Sie unter "Effekte" das Dropdown-Menü Rahmen aus, und klicken Sie dann auf Keine.
    
    ![Ausblenden von Linien](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata4.png)

### Festlegen, welche Polygone oder Datenpunkte oben angezeigt werden

Ihre Polygone oder Datenpunkte können sich überschneiden oder einander verdecken.Mittels einer Farb- oder Größenlegende in der Ansicht können Sie angeben, welche Polygone oder Datenpunkte oben angezeigt werden.

Beachten Sie beispielsweise im folgenden Beispiel, dass hinter dem größeren türkisfarbenen Polygon in Südafrika ein kleineres Polygon verborgen ist.

![Eine Karte von Afrika mit rot, orange und blau hervorgehobenen Regionen.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata5.png)

Sie können die Elemente in Ihrer Legende neu anordnen, um festzulegen, welche Datenpunkte oder Polygone oben angezeigt werden.Wählen Sie dazu in der Legende das Element aus, das oben angezeigt werden soll, und ziehen Sie es dann in der Liste nach oben.

![Demo oben angezeigter Elemente](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata6.gif)

### Anpassen der Größe der Datenpunkte

Beim Verwenden von Punktgeometrien können Sie die Größe der Punkte in der Kartenansicht anpassen.Dies ist hilfreich, wenn Sie Ihre Datenpunkte nach Mengenwerten proportionieren möchten, beispielsweise nach dem durchschnittlichen Umsatz oder dem Gewinn.

**So passen Sie die Größe Ihrer Datenpunkte an:**

1. Ziehen Sie eine Kennzahl aus dem Bereich **Daten** auf den Bereich Größe auf der Karte "Markierungen".
2. Klicken Sie auf der Karte "Markierungen" auf die Dropdown-Liste "Markierungstyp", und wählen Sie Kreis aus.
3. Optional: Ziehen Sie aus dem Bereich **Daten** eine oder mehrere Dimensionen in den Bereich Detail auf der Karte "Markierungen", um Ihrer Ansicht weitere Datenpunkte hinzuzufügen.
    
    **Hinweis:** Die Detailgenauigkeit bestimmt die Größe der Datenpunkte.Fügen Sie weitere Dimensionen zum Bereich "Detail" auf der Karte "Markierungen" hinzu, um eine höhere Detailgenauigkeit (mehr Datenpunkte) zu erzielen. Andernfalls haben Sie am Ende womöglich nur einen großen Datenpunkt.

![Demo oben angezeigter Elemente](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata7.gif)

Weitere Informationen zum Hinzufügen von Detailgenauigkeiten zur Ansicht finden Sie im Abschnitt [Hinzufügen der Detailgenauigkeit zur Ansicht](#detail).

## Erstellen einer zweiachsigen Karte anhand räumlicher Daten

Wenn Sie eine räumliche Datei mit einer anderen räumlichen Datei oder einem anderen Dateityp verknüpfen, können Sie mithilfe der geografischen Daten dieser Dateien eine zweiachsige Karte erstellen.Dies ermöglicht Ihnen das Erstellen mehrerer Datenschichten in einer Karte.

Zum Beispiel finden Sie im Folgenden eine zweiachsige Kartensicht, die mithilfe von zwei räumlichen Dateien erstellt wurde.Sie enthält zwei Karten. In einer Karte werden die Stadtteile von New York City als Polygone angezeigt.In der anderen werden Datenpunkte für U-Bahn-Eingänge um die Stadt herum angezeigt. Die Daten der U-Bahn-Eingänge überlagern die Polygone der Stadtteile.

![Eine Karte von New York City und Umgebung mit Ansammlungen farbiger Punkte.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata8.1.png)

1. Öffnen Sie in Tableau Desktop ein neues Arbeitsblatt.
2. Stellen Sie eine Verbindung zu den Datenquellen her.
3. Erstellen Sie die erste Kartenansicht.
    
    Informationen zum Erstellen einer Kartenansicht anhand von räumlichen Dateien finden Sie oben unter [Erstellen einer Kartenansicht anhand räumlicher Daten](#Build).
4. Ziehen Sie im Container "Spalten" das Feld Längengrad bei gedrückter Strg-Taste (Befehlstaste auf einem Mac) und platzieren Sie es rechts neben dem ersten Längengrad\-Feld.
    
    **Wichtig**: In diesem Beispiel werden die Felder "Breitengrad (generiert)" und "Längengrad (generiert)" verwendet, die Tableau beim Herstellen einer Verbindung mit räumlichen Daten erstellt.Wenn Ihre Datenquelle eigene Felder für den "Breitengrad" und "Längengrad" enthält, können Sie diese anstelle der von Tableau generierten Felder verwenden, oder Sie können sie mit den von Tableau generierten Feldern kombinieren.Weitere Informationen finden Sie unter [Erstellen von zweiachsigen (geschichteten) Karten in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_dualaxis.htm).
    
    Nun verfügen Sie über zwei identische Kartenansichten.Auf der Karte "Markierungen" befinden sich nun drei Registerkarten: eine für jede Kartenansicht und eine für beide Ansichten ("Alle").Mithilfe dieser Registerkarten können Sie die visuellen Details der Kartenansichten festlegen.Die obere Registerkarte "Längengrad" entspricht der Karte auf der linken Seite der Ansicht, und die untere Registerkarte "Längengrad" entspricht der Karte auf der rechten Seite der Ansicht.
    
    ![Eine Karte von zwei New Yorker Stadtbezirken.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata8.png)
5. Klicken Sie auf der Karte "Markierungen" auf eine der Registerkarten vom Typ Längengrad, und entfernen Sie dann alle Felder auf dieser Registerkarte.
    
    Eine Ihrer Kartenansichten ist nun leer.
6. Erstellen Sie die zweite Kartenansicht, indem Sie die entsprechenden Felder aus dem Bereich "Daten" auf die leere Registerkarte Längengrad auf der Karte "Markierungen" ziehen.
    
    ![Eine Karte von New York City mit interessanten Orten, die als farbige Kreise markiert sind.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata9.png)
7. Klicken Sie nach dem Fertigstellen Ihrer Kartenansichten im Container "Spalten" mit der rechten Maustaste auf das Feld Längengrad auf der rechten Seite und wählen Sie Doppelachse aus.
    
    ![Ein Dropdown-Menü mit Optionen zum Filtern, Formatieren, In Tooltip einschließen, Im Regal bearbeiten, Eine Doppelachse verwenden, Markierungstyp ändern und Ein geografisches Feld entfernen.](/tableau/current/de-de/public/desktop/de-de/Img/spatialdata10.png)
    
    Ihre Kartendaten sind nun in einer Kartenansicht geschichtet.
    
    Um die oben angezeigten Daten zu ändern, ziehen Sie im Container "Spalten" das Feld Längengrad auf der rechten Seite und platzieren Sie es vor dem Feld Längengrad auf der linken Seite.

## Siehe auch

[Räumliche Datei](https://help.tableau.com/current/public/desktop/de-de/examples_spatial_files.htm)

[Einfaches Durchführen Ihrer räumlichen Analyse in Tableau 10.2](https://www.tableau.com/de-de/about/blog/2017/2/tackle-your-geospatial-analysis-ease-tableau-102-66018) (Tableau-Blogbeitrag)

[Verknüpfen räumlicher Dateien in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_spatial_join.htm)

[Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm)

[Erstellen von zweiachsigen (geschichteten) Karten in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_dualaxis.htm)