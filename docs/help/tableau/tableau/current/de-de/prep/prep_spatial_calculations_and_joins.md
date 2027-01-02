---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a0cae3e1141e162887393045a3ce926734192591c732571f6318ff9cc243414
title: Erstellen von räumlichen Berechnungen und Verknüpfungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_spatial_calculations_and_joins.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_spatial_calculations_and_joins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bae59318b587f3f95b90e7e753df69d1e54135618bc1d8a428bfea88d7bbb178
description: Create spatial calculations and spatial joins in Tableau Prep.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von räumlichen Berechnungen und Verknüpfungen

_Unterstützt in Tableau Prep Builder ab Version 2026.1 und in der Web-Version._

Ab sofort können Sie in Tableau Prep Builder und Tableau Prep in der Web-Version eine Verbindung zu räumlichen Dateien und räumlichen Datenquellen herstellen.Ab Version 2026.1 können Sie Ihre räumlichen Daten auch bereinigen und transformieren, indem Sie räumliche Funktionen für berechnete Felder verwenden.Im Verknüpfungsschritt können Sie auch räumliche Verknüpfungen erstellen.Dadurch lassen sich in Tableau Prep komplexe räumliche Aufgaben ausführen, sodass räumliche Daten in Tableau benutzerfreundlicher und effizienter analysiert werden können.Informationen zu den räumlichen Dateiformaten und Datenbanken, zu denen Sie eine Verbindung herstellen können, finden Sie unter „Herstellen der Verbindung zu räumlichen Dateien und Datenbanken“ in [Herstellen einer Verbindung zu Daten](https://help.tableau.com/current/prep/de-de/prep_connect.htm#herstellen-einer-verbindung-%C3%BCber-integrierte-connectoren-f%C3%BCr-bekannte-datentypen).

Tableau Prep unterstützt viele der in Tableau Desktop verfügbaren Berechnungsarten.Beispielsweise können Sie die MAKEPOINT-Funktion verwenden, um Feldwerte für Breiten- und Längengrade in Textdateien in Tableau-Punktwerte umzuwandeln.Mit der VALIDATE-Funktion können Sie die topologische Korrektheit von Punkt-, Polygon- oder Linienfeldwerten überprüfen.Sie können Tableau Agent sogar anweisen, diese Berechnungen für Sie zu erstellen.

Das Verknüpfen räumlicher Daten in Tableau kann wertvolle Ressourcen binden und sich auf Ihre Gesamtleistung auswirken.Wenn Sie räumliche Verknüpfungen in Tableau Prep ausführen, können Sie diesen Prozess vorziehen und die Visualisierungserstellung vereinfachen, da Ihnen bereits vor der räumlichen Analyse saubere räumliche Daten zur Verfügung stehen.

## Einschränkungen

Obwohl Tableau Prep viele der räumlichen Funktionen von Tableau Desktop unterstützt, gibt es einige Einschränkungen.

- Tableau Agent kann räumliche Berechnungen erstellen, aber noch keine räumlichen Verknüpfungen.
- MIF- und SHP-Dateien können nicht zur Webdokumenterstellung hochgeladen werden.
- Tableau Prep kann räumliche Tableau-Werte nicht in WKT (Well Known Text Format), GeoJSON oder ein anderes räumliches Datentypformat umwandeln.
- Erweiterte räumliche Verarbeitung, wie das Entfernen von Löchern aus Polygonen oder das Konvertieren von Polygonen in Polylinien, wird von dieser Funktion nicht unterstützt.
- Räumliche Verknüpfungen in Tableau Prep unterstützen nur die Verknüpfung über räumliche Feldtypen.Um räumliche Daten mit nicht-räumlichen Daten wie Längen- und Breitengradfeldern in einer Textdatei zu verknüpfen, erstellen Sie zunächst ein berechnetes Feld mithilfe der räumlichen Funktionen für diese Daten.Verwenden Sie beispielsweise die räumliche Funktion MAKEPOINT, um Breitengrad- und Längengradfelddaten in ein Punktfeld zu konvertieren.
- Schemata, die räumliche Daten enthalten, können nur als .hyper-Dateien oder als veröffentlichte Datenquelle ausgegeben werden.Andere Ausgabetypen werden derzeit nicht unterstützt.
- Räumliche Vereinigungen können in berechneten Feldern mithilfe der räumlichen Funktion UNION (Tableau Prep ab Version 2026.3) durchgeführt werden, direkte räumliche Vereinigungen im Schritt „Vereinigen“ werden derzeit jedoch nicht unterstützt.

## Erstellen von räumlichen Berechnungen

Sie können die Funktion Räumlich verwenden, um Felder für Längen- und Breitengrade oder andere Felder, die einen Standort bezeichnen (z. B. eine Postleitzahl oder einen Ländernamen), in räumliche Feldtypen umzuwandeln.Tableau Prep unterstützt die folgenden räumlichen Funktionen.Weitere Informationen zu diesen Funktionen und dieser Syntax finden Sie unter [Räumliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_spatial.htm) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Funktion</b></td><td><b>Syntax</b></td><td><b>Wann sollte dies verwendet werden?</b></td></tr><tr><td>AREA</td><td><code>AREA(Spatial Polygon, 'units')</code></td><td><p>Berechnung des Werts des Grundstücks</p><p>Beispiel: Bestimmen Sie die Gesamtfläche eines Grundstücks, um den Preis pro Quadratmeter zu berechnen.</p></td></tr><tr><td>BUFFER</td><td><code>BUFFER(Spatial point, distance, 'units')</code></td><td><p>Analyse des Handelsgebiets</p><p>Beispiel: Erstellen Sie ein 15-Kilometer-Einzugsgebiet um einen neuen Geschäftsstandort herum, um zu ermitteln, welche Kunden in unmittelbarer Nähe wohnen.</p></td></tr><tr><td>DIFFERENCE</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td><td><p>Ausschließen von Gebieten</p><p>Beispiel: Verwenden Sie ein Verkaufsgebietspolygon und „schneiden“ Sie ein geschütztes Waldgebiet oder das Gebiet eines Mitbewerbers aus, um die tatsächliche steuerpflichtige Fläche zu ermitteln.</p></td></tr><tr><td>DISTANCE</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td><td><p>Lieferoptimierung</p><p>Beispiel: Berechnen Sie, wie weit ein Lager von einem Versandzentrum entfernt ist, um Sendungen zu kennzeichnen, die einen „lokalen“ Versandtarif überschreiten.</p></td></tr><tr><td>INTERSECTION</td><td><code>INTERSECTION (spatial, spatial)</code></td><td><p>Suche nach gemeinsam genutzten Gebieten</p><p>Beispiel: Identifizieren Sie den überlappenden Lebensbereich zweier Wildtierarten, um die Interaktion der Arten zu untersuchen.</p></td></tr><tr><td>INTERSECTS</td><td><code>INTERSECTS (geometry1, geometry2)</code></td><td><p>Filtern von Daten</p><p>Beispiel: Gibt „true“ oder „false“ zurück.Filtern Sie mit dieser Option die Geschäftsfilialen heraus, die in bestimmten Schulbezirken mit „hohem Wachstum“ liegen.</p></td></tr><tr><td>LENGTH</td><td><code>LENGTH (geometry,'units')</code></td><td><p>Infrastrukturplanung</p><p>Beispiel: Messen Sie die Gesamtlänge einer Glasfaserkabeltrasse, um die Materialkosten für eine Netzwerkerweiterung abzuschätzen.</p></td></tr><tr><td>MAKELINE</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td><td><p>Logistikplanung</p><p>Beispiel: Stellen Sie die Entfernung zwischen einem Abflug- und einem Zielflughafen dar, um die globalen Flugrouten zu visualisieren.</p></td></tr><tr><td>MAKEPOINT</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td><td><p>Geocodierung von Rohdaten</p><p>Beispiel: Wandeln Sie ein Arbeitsblatt mit Breiten- und Längengradkoordinaten in geografische Punkte um, die Tableau kartieren kann.</p></td></tr><tr><td>OUTLINE</td><td><code>OUTLINE(spatial polygon)</code></td><td><p>Hervorheben von Grenzen</p><p>Beispiel: Extrahieren Sie den Rand eines komplexen Stadtgebiets, um eine saubere Kontur für ein Karten-Overlay zu erstellen.</p></td></tr><tr><td>SHAPETYPE</td><td><code>SHAPETYPE(geometry)</code></td><td><p>Datenprüfung</p><p>Beispiel: Identifizieren Sie, ob eine räumliche Spalte Punkte, Linien oder Polygone enthält, um sicherzustellen, dass Ihr Datensatz konsistent ist, bevor Sie ihn mit anderen Daten verknüpfen.</p></td></tr><tr><td>SYMDIFFERENCE</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td><td><p>Änderungserkennung</p><p>Beispiel: Vergleichen Sie eine Karte eines Überschwemmungsgebiets aus den Jahren 2020 und 2024 und suchen Sie nur die Bereiche, die in einem Jahr überflutet wurden, nicht aber in beiden.</p></td></tr><tr><td>PARSE_WKT (ab Version&nbsp;2026.3)</td><td>PARSE_WKT(wkt_string)</td><td><p>Konvertieren einer WKT-Zeichenfolgendarstellung (Well-Known Text) in ein gültiges räumliches Geometrieobjekt.</p><p>Beispiel: Konvertieren Sie Begrenzungskoordinaten für tägliche Fahrzeug-GPS-Protokolle in einer CSV-Datei in ein räumliches Objekt.</p></td></tr><tr><td>UNION (ab Version&nbsp;2026.3)</td><td><p>UNION(geometry1, geometry2)</p><p>OR</p><p>UNION(UNION(geometry1, geometry2),geometry3)</p></td><td><p>Kombinieren zweier räumlicher Geometrien zu einem einzigen zusammengeführten räumlichen Geometrieobjekt.Um drei oder mehr räumliche Geometrien zu kombinieren, verschachteln Sie die Funktion.</p><p>Beispiel: Führen Sie separate Gebietspolygonfelder zu einer zusammenhängenden Geometrie zusammen, um eine vereinheitlichte äußere Grenze zu erhalten, und entfernen Sie doppelte innere Grenzen, sodass Sie nachgelagerte räumliche Verknüpfungen ausführen oder den gesamten Abdeckungsbereich berechnen können.</p></td></tr><tr><td>VALIDATE</td><td><code>VALIDATE(spatial geometry)</code></td><td><p>Datenbereinigung</p><p>Beispiel: Überprüfen Sie, ob Punkte, Linien und Polygone (z.&nbsp;B. Postleitzahl, Stadt, Bundesland usw.) gültig oder fehlerhaft sind.Verwenden Sie diese Option, um beschädigte Formen herauszufiltern, die Probleme in Ihrem Schema verursachen könnten.Die Ausführung dieser Berechnung kann einige Zeit in Anspruch nehmen.</p></td></tr></tbody></table>

### Erstellen eines berechneten Felds für räumliche Daten

1. Stellen Sie eine Verbindung zu einer Datenquelle her, die räumliche Daten enthält.
2. Klicken Sie in der Symbolleiste des Profilbereichs auf Berechnetes Feld erstellen, oder klicken Sie auf einer Profilkarte oder in einer Datentabelle auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png), und wählen Sie Berechnetes Feld erstellen > Benutzerdefinierte Berechnung aus.
3. Geben Sie im Berechnungs-Editor einen Namen für Ihre Berechnung ein, und wählen Sie im Dropdown-Menü des Felds Referenz die Option Räumlich aus.
    
    ![Der Berechnungs-Editor-Dialog zeigt räumliche Berechnungsoptionen an.](/tableau/current/de-de/prep/de-de/Img/prep_spatial_calc_editor_264.png)
4. Wählen Sie die räumliche Funktion aus, die Sie berechnen möchten, und geben Sie dann Ihren Ausdruck ein.

Wenn Sie beispielsweise eine Datei haben, die Breiten- und Längengradwerte enthält, und Sie die Anzahl der Personen berechnen möchten, die im Umkreis von 5 Kilometern um ein Geschäft wohnen, können Sie mithilfe der BUFFER-Funktion und der unten gezeigten Syntax ein berechnetes Feld erstellen.

![Der Berechnungs-Editor von Tableau Prep mit der räumlichen Funktion BUFFER und einem Syntaxbeispiel.](/tableau/current/de-de/prep/de-de/Img/prep_spatial_calc_editor_example_264.png)

## Erstellen von räumlichen Verknüpfungen

Verknüpfungen mit räumlichen Daten werden wie alle anderen Verknüpfungstypen im Schritt Verknüpfen ausgeführt.Wenn Ihre Datenquellen räumliche Daten enthalten, also Felder, denen ein Geodatentyp ![Ein Globussymbol, das einen geologischen oder geografischen Datentyp darstellt.](/tableau/current/de-de/prep/de-de/Img/prep_spatial_geo_data_type_icon.png) zugewiesen ist, ist in der Verknüpfungsklausel für Überschneidungen ein neuer Operator verfügbar.Für räumliche Verknüpfungen unterstützt Tableau Prep alle bisher verfügbaren Verknüpfungsfunktionen sowie einige zusätzliche Funktionen.Weitere Informationen zum Verknüpfen von Daten in Tableau Prep finden Sie unter [Verknüpfen Ihrer Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm#join-your-data).

Wenn Tableau Prep in unseren Datensätzen räumliche Felder identifiziert, wird auf übereinstimmende Felder standardmäßig der Verknüpfungstyp „Überschneidungen“ angewendet.Alle zusätzlichen räumlichen Feldübereinstimmungen werden im Abschnitt Empfehlungen für Verknüpfungsklausel angezeigt. Sie können sie hinzufügen, indem Sie darauf klicken.

Bei räumlichen Verknüpfungen können Sie mit der Maus auf den Operator für Überschneidungen zeigen, um eine visuelle QuickInfo zur Verknüpfung anzuzeigen.Überprüfen Sie Ihre Ergebnisse in Tableau Desktop, indem Sie auf die Schaltfläche Vorschau in Tableau Desktop klicken, die im Abschnitt Zusammenfassung der Verknüpfungsergebnisse angezeigt wird.

![Bereich der Verknüpfungseinstellungen von Tableau Prep mit Verknüpfungsklauseln und Ergebnissen, visuellen QuickInfos und der Schaltfläche „Vorschau in Tableau Desktop“.](/tableau/current/de-de/prep/de-de/Img/prep_spatial_join_clause.png)

Sie können nur räumliche Feldtypen verknüpfen.Wenn Sie nicht-räumliche Daten mit räumlichen Daten verknüpfen müssen, können Sie mithilfe einer räumlichen Funktion ein berechnetes Feld für die nicht-räumlichen Daten (z. B. Längen- oder Breitengradfelder) erstellen und anschließend die Verknüpfung durchführen.

Zu den unterstützten räumlichen Verknüpfungen gehören:

- Punkt zu Punkt
- Punkt zu Linie
- Punkt zu Polygon
- Linie zu Linie
- Linie zu Polygon
- Polygon zu Polygon

### Welchen Verknüpfungstyp benötige ich?

Welchen Verknüpfungstyp Sie auswählen, hängt vom Zweck Ihrer Visualisierung ab.

- **Innere Verknüpfung**: Wählen Sie diesen Verknüpfungstyp aus, um beide Datensätze zu filtern und nur Geometrien zu visualisieren, die in beiden Datensätzen enthalten sind.
- **Links- oder Rechtsverknüpfung**: Wählen Sie diesen Verknüpfungstyp aus, um die Daten nur einer Datenquelle zu filtern und alle Geometrien der anderen Datenquelle sowie die Punkte, die in beiden Datenquellen enthalten sind, zu visualisieren.
- **Äußere Verknüpfung**: Wählen Sie diesen Verknüpfungstyp aus, um alle Geometrien in beiden Datenquellen zu visualisieren.

Räumliche Verknüpfungen unterstützen alle Verknüpfungstypen in Tableau Prep.Weitere Informationen zu den Verknüpfungstypen finden Sie unter [Verknüpfen Ihrer Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm).

### Verknüpfen von räumlichen Daten

Gehen Sie wie folgt vor, um eine räumliche Verknüpfung zu erstellen:

1. Fügen Sie dem Bereich Schema mindestens zwei Tabellen mit räumlichen Daten hinzu, wählen Sie dann die zugehörige Tabelle aus, und ziehen Sie sie zu der anderen Tabelle, bis die Option Verknüpfung angezeigt wird.Dadurch wird im Schema der neue Schritt Verknüpfung erstellt.
    
    ![Die Schema-Arbeitsfläche von Tableau Prep mit der Drag-and-Drop-Funktion zum Verknüpfen von Datenquellen.](/tableau/current/de-de/prep/de-de/Img/prep_spatial_join_drag_drop.png)
2. Überprüfen Sie auf der Registerkarte Einstellungen im Schritt „Verknüpfung“ den Bereich Angewandte Verknüpfungsklauseln.Standardmäßig erstellt Tableau Prep für den Abgleich von räumlichen Feldern eine Verknüpfungsklausel mithilfe des Überschneidungs-Operators.Bearbeiten Sie die Verknüpfungsklausel, indem Sie auf die Felder oder den Operator klicken.Zeigen Sie mit der Maus auf den Operator Überschneidungen, um eine visuelle QuickInfo zur Verknüpfung zu erhalten.
    
    ![Dropdown-Optionen für angewandte Verknüpfungsklauseln in Tableau Prep zum Bearbeiten einer Verknüpfungsklausel.](/tableau/current/de-de/prep/de-de/Img/prep_spatial_join_clause_dropdown.png)
3. Klicken Sie im Abschnitt Verknüpfungstypen in das Ven-Diagramm, um den Verknüpfungstyp zu ändern.
4. In der Zusammenfassung der Verknüpfungsergebnisse finden Sie die Anzahl der Felder, die aufgrund des Verknüpfungstyps und der Verknüpfungsbedingungen einbezogen und ausgeschlossen wurden.Im Bereich Verknüpfungsklauseln finden Sie die Werte der einzelnen Felder in der Verknüpfungsklausel.Die Werte, die die Kriterien der Verknüpfungsklausel nicht erfüllen, werden in rot dargestellt.Sie können auch auf Preview in Desktop (Vorschau am Desktop) klicken, um Ihre Ergebnisse in Tableau zu testen.
    
    ![Zusammenfassung der räumlichen Verknüpfung in Tableau Prep.](/tableau/current/de-de/prep/de-de/Img/prep_spatial_summary_join_results.png)
5. Im Abschnitt Verknüpfungsklausel-Empfehlungen können Sie empfohlene Verknüpfungsklausel-Übereinstimmungen anzeigen und der Liste Angewandte Verknüpfungsklauseln hinzufügen.