---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 475c2cf51bb1a83f57bfcdcddbcedb47452de02e16291bf508d2aa67b08fface
title: Räumliche Funktionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/functions_functions_spatial.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/functions_functions_spatial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 265fabb4d9af1175b3496b598cf454f213bea2acdc8477b0c1f3599bf000537a
description: Reference for spatial functions such as BUFFER, DISTANCE, and INTERSECTS.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Räumliche Funktionen

Mithilfe räumlicher Funktionen können Sie erweiterte räumliche Analysen durchführen und räumliche Dateien mit Daten in anderen Formaten (wie Textdateien oder Tabellenkalkulationen) kombinieren. Beispielsweise können Sie eine räumliche Datei der Stadtteile und eine Textdatei mit Breiten- und Längengraden der gemeldeten Schlaglöcher haben. Sie können bei der Erstellung Ihrer Datenquelle eine räumliche Berechnung verwenden, um diese Dateien zusammenzuführen und zu analysieren, welcher Bezirk am längsten für die Reparatur von Schlaglöchern benötigt.

Sie können auch eine Linie erstellen, die zwei Datenpunkte für Karten vom Typ "Ursprung->Ziel" verbindet. So können Sie zum Beispiel eine Tabelle mit Daten aus dem öffentlichen Personennahverkehr haben, die Ihnen verrät, wo Pendler ihre Fahrten begonnen und beendet haben. Sie können eine räumliche Berechnung verwenden, um zu sehen, welche Wege Pendler nehmen.

## In Tableau verfügbare räumliche Funktionen

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die Gesamtfläche eines räumlichen Polygons (<code>&lt;spatial polygon&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>Hinweise</td><td><p>Unterstützte Einheitennamen (müssen in der Berechnung in einfachen Anführungszeichen stehen, z.&nbsp;B <code>'miles'</code>):</p><ul><li><i>Meter</i>: Meter, m</li><li><i>Kilometer</i>: Kilometer, km</li><li><i>Meilen</i>: Meilen, mi</li><li><i>Fuß</i>: Fuß, ft</li></ul><p></p></td></tr></tbody></table>

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>BUFFER(Spatial point, distance, 'units')</code><p><code>BUFFER(Spatial linestring, distance, 'units')</code></p><p><code>BUFFER(Spatial polygon, distance, 'units')</code></p><ul><li><i>Meter</i>: Meter, m</li><li><i>Kilometer</i>: Kilometer, km</li><li><i>Meilen</i>: Meilen, mi</li><li><i>Fuß</i>: Fuß, ft</li></ul></td></tr><tr><td>Ausgabe</td><td>Geometrie</td></tr><tr><td>Definition</td><td><p>Gibt für räumliche Punkte eine Polygonform zurück, die um einen räumlichen Punkt (<code>&lt;spatial point&gt;</code>) zentriert ist, mit einem Radius, der durch den Abstand <code>&lt;distance&gt;</code> und die Einheit <code>&lt;unit&gt;</code> bestimmt wird.</p><p>Berechnet bei Linienzügen die Polygone, die durch Einbeziehung aller Punkte innerhalb des Radiusabstands vom Linienzug gebildet werden.</p><p>Berechnet bei Polygonen ein Polygon, das entweder ein Inset (negativer Abstand) oder ein Outset (positiver Abstand) von jedem angegebenen Polygon ist.</p></td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre></td></tr><tr><td>Hinweise</td><td><p>Unterstützte Einheitennamen (müssen in der Berechnung in einfachen Anführungszeichen stehen, z.&nbsp;B <code>'miles'</code>):</p><ul><li><i>Meter</i>: Meter, m</li><li><i>Kilometer</i>: Kilometer, km</li><li><i>Meilen</i>: Meilen, mi</li><li><i>Fuß</i>: Fuß, ft</li></ul></td></tr></tbody></table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td></tr><tr><td>Ausgabe</td><td>Räumliches Polygon</td></tr><tr><td>Definition</td><td>Berechnet die Teile der Regionen, die übrig bleiben, wenn in überlappenden Bereichen alle Regionen im zweiten Argument aus dem ersten Argument herausgeschnitten werden.Verwirft Regionen aus dem zweiten Argument in Bereichen, die sich nicht überschneiden.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre></td></tr><tr><td>Hinweise</td><td><p>Unterstützt räumliche Polygone und Multipolygone, aber keine räumlichen Punkte oder Linien.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die Abstandsmessung zwischen zwei Punkten in einer bestimmten Einheit <code>&lt;unit&gt;</code> zurück.</td></tr><tr><td>Beispiel</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>Hinweise</td><td><p>Unterstützte Einheitennamen (müssen in der Berechnung in einfachen Anführungszeichen stehen, z.&nbsp;B <code>'miles'</code>):</p><ul><li><i>Meter</i>: Meter, m</li><li><i>Kilometer</i>: Kilometer, km</li><li><i>Meilen</i>: Meilen, mi</li><li><i>Fuß</i>: Fuß, ft</li></ul></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td>Diese Funktion kann nur mit einer Direktverbindung erstellt werden, funktioniert aber weiterhin, wenn eine Datenquelle in einen Extrakt umgewandelt wird.</td></tr></tbody></table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>Ausgabe</td><td>Polygon</td></tr><tr><td>Definition</td><td>Berechnet und gibt die Teile der Regionen im zweiten Argument zurück, die sich mit den Regionen im ersten Argument überschneiden.</td></tr><tr><td>Beispiel</td><td><tt>INTERSECTION (Spatial Polygon1, Spatial Polygon2)</tt></td></tr><tr><td>Hinweise</td><td>Unterstützt räumliche Polygone und Multipolygone, aber keine räumlichen Punkte oder Linien.</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td>Gibt einen booleschen Wert (TRUE/FALSE) zurück, der angibt, ob sich zwei Geometrien räumlich überlappen.</td></tr><tr><td>Hinweise</td><td>Unterstützte Kombinationen: Punkt/Polygon, Linie/Polygon und Polygon/Polygon.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die geodätische Pfadlänge der Linienzeichenfolge(n) in der <code>&lt;geometry&gt;</code> in der gegebenen Einheit <code>&lt;units&gt;</code> zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>Hinweise</td><td>Das Ergebnis ist <code>&lt;NaN&gt;</code>, wenn das Geometrieargument keine Linienzeichenfolgen hat, obwohl andere Elemente zulässig sind.</td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>Ausgabe</td><td>Geometrie (Linie)</td></tr><tr><td>Definition</td><td>Erzeugt eine Linienmarkierung zwischen zwei Punkten</td></tr><tr><td>Beispiel</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>Hinweise</td><td>Nützlich zum Erstellen von Ursprungs-Ziel-Karten.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>Ausgabe</td><td>Geometrie (Punkt)</td></tr><tr><td>Definition</td><td><p>Konvertiert Daten aus Breiten- und Längengradspalten <code>&lt;latitude&gt;</code> und <code>&lt;longitude&gt;</code> in Raumobjekte.</p><p>Wenn das optionale Argument <code>&lt;SRID&gt;</code> hinzugefügt wird, können die Eingaben andere projizierte geografische Koordinaten sein.</p></td></tr><tr><td>Beispiel</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>Hinweise</td><td><p><code>MAKEPOINT</code> kann nicht die automatisch generierten Breiten- und Längengradfelder verwenden.Die Datenquelle muss die Koordinaten nativ enthalten.</p><p><code>SRID</code> ist ein räumlicher Referenzkennzeichner, der Codes aus dem <a href="https://epsg.io/" target="_blank">ESPG-Referenzsystem</a> verwendet, um Koordinatensysteme zu bestimmen.Wenn <code>SRID</code> nicht angegeben ist, wird WGS84 angenommen und die Parameter werden als Breiten-/Längengrade in Grad behandelt.</p><p>Mit <code>MAKEPOINT</code> können Sie eine Datenquelle räumlich aktivieren, sodass sie über eine räumliche Verknüpfung mit einer räumlichen Datei verknüpft werden kann.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/public/desktop/de-de/maps_spatial_join.htm" class="xref">Verknüpfen räumlicher Dateien in Tableau</a>.</p></td></tr></tbody></table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>NO_CUTOUTS (spatial)</code></td></tr><tr><td>Ausgabe</td><td>Korrigiertes räumliches Polygon</td></tr><tr><td>Definition</td><td>Gibt ein korrigiertes räumliches Polygon zurück, wenn eine Flacherde-Interpretation Polygoninversionen erfordert, andernfalls wird das Original zurückgegeben.</td></tr><tr><td>Hinweise</td><td><p>Räumliche Dateiformate (z.&nbsp;B. Keyhole Markup Language, .kml) erfordern, dass Polygongrenzen einer bestimmten Koordinatenrichtung folgen.Wenn ein Datensatz Grenzen in umgekehrter Reihenfolge zeichnet, interpretiert Tableau den äußeren Raum als die Form.<code>NO_CUTOUTS</code> ordnet diese Koordinaten neu an, um das richtige Layout wiederherzustellen.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>OUTLINE(spatial polygon)</code></td></tr><tr><td>Ausgabe</td><td>Geometrie</td></tr><tr><td>Definition</td><td>Konvertiert eine Polygongeometrie in Linienzeichenfolgen.</td></tr><tr><td>Hinweise</td><td><p>Nützlich zum Erstellen einer separaten Ebene für einen Umriss, der anders gestaltet werden kann als die Füllung.</p><p>Unterstützt Polygone innerhalb von Multipolygonen.</p></td></tr></tbody></table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PARSE_WKT (String)</code></td></tr><tr><td>Ausgabe</td><td>Räumlich (Geografie)</td></tr><tr><td>Definition</td><td>Konvertiert ein Textzeichenfolgenfeld, das WKT-Repräsentationen (Well-Known Text) von geografischen Entitäten (z.&nbsp;B. Punkte, Linienzüge oder Polygone) enthält, in einen räumlichen Wert.</td></tr><tr><td>Hinweise</td><td><p>Es wird davon ausgegangen, dass Koordinaten den Breiten- und Längengrad WGS-84 verwenden.Weitere Informationen zu WKT finden Sie unter <a href="https://de.wikipedia.org/wiki/Simple_Feature_Access#Well-known_Text">Simple Feature Access</a>.</p></td></tr></tbody></table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SHAPETYPE(geometry)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt eine Zeichenfolge zurück, die die Struktur des räumlichen Objekts <code>&lt;geometry&gt;</code> beschreibt, wie Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed und Unsupported.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td></tr><tr><td>Ausgabe</td><td>Geometrie</td></tr><tr><td>Definition</td><td>Berechnet alle Teile der Regionen aus dem zweiten Argument, die sich mit den Regionen im ersten Argument überschneiden, und verwirft sie aus beiden.Gibt die verbleibenden Teile der Regionen aus beiden Argumenten zurück.</td></tr><tr><td>Beispiel</td><td><p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code></p></td></tr></tbody></table>

### UNION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>UNION(spatial 1, [spatial 2])</code></td></tr><tr><td>Ausgabe</td><td>Geometrie</td></tr><tr><td>Definition</td><td>Kombiniert räumliche Geometrien, indem angrenzende oder überlappende Grenzen in eine einzige räumliche Geometrie aufgelöst werden.</td></tr><tr><td>Hinweise</td><td><p>Bei Verwendung mit einem Argument (<code>UNION(spatial)</code>) fungiert <code>UNION </code>als Aggregatfunktion, die alle räumlichen Objekte in einem Feld über Zeilen hinweg zusammenführt.</p><p>Bei Verwendung mit zwei Argumenten (<code>UNION(spatial1, spatial2)</code>) führt <code>UNION </code>zwei verschiedene räumliche Felder oder Geometrien zusammen.</p><p>Bei Punkten und Linienzügen kombiniert <code>UNION </code>alle Elemente zu einer einzigen Sammlung.Bei Polygonen lösen sich überlappende oder sich berührende Formen in ein einzelnes Polygon oder Multipolygon auf.</p></td></tr></tbody></table>

### VALIDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>VALIDATE(spatial geometry)</code></td></tr><tr><td>Ausgabe</td><td>Geometrie</td></tr><tr><td>Definition</td><td>Bestätigt die topologische Korrektheit der Geometrie in Ihrem räumlichen Wert.Wenn der Wert aufgrund von Problemen wie z. B. einem sich selbst schneidenden Umfang eines Polygons nicht für die Analyse verwendet werden kann, ist das Ergebnis Null.Wenn die Geometrie korrekt ist, ist das Ergebnis die ursprüngliche Geometrie.</td></tr><tr><td>Beispiel</td><td><p><code>UNION(VALIDATE([Geometry]))</code></p></td></tr></tbody></table>

## Verwenden einer räumlichen Berechnung

### Erstellen einer räumlichen Datenquelle mit MAKEPOINT

Mit MAKEPOINT können Sie eine Datenquelle räumlich aktivieren, sodass sie über eine räumliche Verknüpfung mit einer räumlichen Datei verknüpft werden kann. Um MAKEPOINT verwenden zu können, müssen Ihre Daten Breiten- und Längengradkoordinaten enthalten.

1. Öffnen Sie Tableau und verbinden Sie sich mit einer räumlichen Datenquelle.
2. Klicken Sie unter Verbindungen auf Hinzufügen, um eine zweite, nicht räumliche Datenquelle hinzuzufügen.
    
    Die beiden Datenquellen werden der Grafik hinzugefügt.
    
    > [!TIP]
    > 
    > Tipp: Um das Dialogfeld "Verknüpfen" anzuzeigen, doppelklicken Sie (bzw. bei Mac-Computern klicken Sie mit gedrückter Control-Taste) auf eine Datenquelle in dem Arbeitsbereich.
3. Ziehen Sie die nicht-räumliche Datenquelle in das Dialogfeld "Verknüpfen".
4. Klicken Sie auf das Symbol "Verknüpfen".
5. Gehen Sie im nun angezeigten Dialogfeld "Verknüpfen" wie folgt vor:
    - Wählen Sie einen Verknüpfungstyp aus.
    - Wählen Sie unter Datenquelle ein räumliches Feld aus Ihrer räumlichen Datei aus, an dem Sie es verknüpfen möchten. Räumliche Felder haben neben ihnen ein Globussymbol.
6. Wählen Sie für die nicht-räumliche Datenquelle als Verknüpfungsklausel Verknüpfungs-Berechnung erstellen aus.  
    ![Das Verknüpfungsdialogfeld mit der Option „Verknüpfungs-Berechnung erstellen“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_spatialcalcs_csvspatial.png)
    
    Die Berechnung sollte in etwa so aussehen:
    
    `MAKEPOINT(Latitude,Longitude)`
7. Wählen Sie OK aus.
8. Wählen Sie den JOIN-Klausel-Operator "Intersects" aus, um eine Datenquelle für räumliche Analysen zu erstellen.
9. Schließen Sie dann das Dialogfeld "Verknüpfen".

Für weitere Informationen zu räumlichen Verknüpfungen siehe [Verknüpfen räumlicher Dateien in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_spatial_join.htm).

### Erstellen einer Visualisierung mit MAKELINE

Laden Sie in Tableau Desktop die Arbeitsmappe Flight Path von Tableau Public herunter, [verfügbar hier](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link).

1. Navigieren Sie zu einem neuen Arbeitsblatt.
2. Wählen Sie „Analyse“ > „Berechnetes Feld erstellen“ aus.
3. Gehen Sie in der sich öffnenden Berechnung wie folgt vor:

- Geben Sie dem berechneten Feld den Namen "Flugrouten".
- Geben Sie die folgende Formel ein:

`MAKELINE(MAKEPOINT([Lat],[Lng]),MAKEPOINT([Dest Lat],[Dest Lng]))`

Diese Formel nimmt Breiten- und Längengradkoordinaten von Ihren Ausgangs- und Zielorten und verwandelt sie in geographische Punkte für die räumliche Analyse. Diese Koordinaten werden verwendet, um Linien aus zwei Punkten zwischen Ursprung und Ziel zu erstellen.

7. Klicken Sie auf OK, wenn Sie fertig sind.

Das neue berechnete Feld wird im Bereich "Daten" unter "Dimensionen" angezeigt. Wie bei Ihren anderen Feldern ist die Verwendung in mindestens einer Visualisierung möglich.

9. Doppelklicken Sie im Bereich Daten auf Flugrouten, um sie Ihrer Visualisierung hinzuzufügen, die automatisch als Karte gerendert werden soll.

![Eine Karte, die Flugrouten innerhalb der Vereinigten Staaten und Mexikos zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_spatialcalcs_flight.png)

Die Berechnung erzeugt automatisch gekrümmte geodätische Linien, wenn die Linien längere Weiten der Erde überspannen.

### Visualisieren eines Bereichs mit PUFFER

Laden Sie in Tableau Desktop die Arbeitsmappe Flight Path von Tableau Public herunter, [verfügbar hier](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link).

1. Navigieren Sie zu einem neuen Arbeitsblatt.
2. Klicken Sie mit der rechten Maustaste in den Datenbereich und wählen Sie Parameter erstellen aus.
3. Legen Sie im geöffneten Dialogfeld "Parameter" die folgenden Optionen fest:
    
    - Benennen Sie den Parameter mit "Pufferentfernung"
    - Legen Sie Datentyp auf "Ganzzahl" fest.
    - Legen Sie "Zulässige Werte" auf "Bereich" fest
    - Legen Sie den Mindestbereich auf 100, den maximalen Bereich auf 1.000 und die Schrittgröße auf 100 fest.
    
    ![Dialogfeld „Parameter erstellen“ mit dem Namen „Pufferdistanz“, dem Datentyp „Integer“, den zulässigen Werten „Bereich“, dem Mindestbereich „100“, dem Höchstbereich „1000“ und der Schrittweite „100“.](/tableau/current/de-de/public/desktop/de-de/Img/map_buffer_2.png)
4. Klicken Sie auf OK, wenn Sie fertig sind.

Dieser Parameter ermöglicht es uns, den Radius unseres Puffers anzupassen, von 100 bis 1.000 Meilen. Klicken Sie mit der rechten Maustaste auf den Parameter, und wählen Sie Parameter anzeigen aus.

6. Wählen Sie Analyse > Berechnetes Feld erstellen aus.
7. Gehen Sie in der sich öffnenden Berechnung wie folgt vor:

- Geben Sie dem berechneten Feld den Namen "Puffer".
- Geben Sie die folgende Formel ein:

`BUFFER(MAKEPOINT([Dest Lat],[Dest Lng]),[Buffer Distance],"miles")`

Die PUFFER-Berechnung verwendet räumliche Datenpunkte und konvertiert sie in Formen mit einem Radius in Meilen, der durch den Parameter "Pufferentfernung" bestimmt wird.

Hinweis: Da "PUFFER" nur mit räumlichen Datenpunkten verwendet werden kann, konvertieren wir die Breitengrad- und Längengraddaten mit "MAKEPOINT" in einen Punkt, wie im vorherigen Beispiel gezeigt.

12. Klicken Sie auf OK, wenn Sie fertig sind.

Das neue berechnete Feld wird im Datenbereich angezeigt. Wie bei Ihren anderen Feldern ist die Verwendung in mindestens einer Visualisierung möglich.

14. Doppelklicken Sie im Datenbereich auf Puffer, um es Ihrer Visualisierung hinzuzufügen, wo es automatisch als Karte gerendert werden sollte.
15. Ziehen Sie Ziel in den Bereich "Farbe" auf der Karte "Markierungen", um die Visualisierung fertigzustellen.

![Pufferkarte mit Kartentypmarkierungen.](/tableau/current/de-de/public/desktop/de-de/Img/map_buffer_1.png)

**Hinweis:** Wenn Ihre Ansicht anders als oben gezeigt aussieht, vergewissern Sie sich, dass der Typ "Markierung" auf Karte und nicht auf Kreis festgelegt ist. Weitere Informationen zu Markierungstypen finden Sie unter [Ändern des Markierungstyps in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_marktypes.htm).