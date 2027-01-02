---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8839bb00441932daff4f7039bd26a067afd96391b78e4c776b10e48da2f5fc5
title: Erstellen von Karten, für die in Tableau eine zeitabhängige Veränderung angezeigt wird
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc7c52ece7fe3d3ad38aac6119e980f683d3a7e2357e4a390d199bf78bdf2f53
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Karten, für die in Tableau eine zeitabhängige Veränderung angezeigt wird

In Tableau Desktop können Sie Karten erstellen, die einen Pfad im Laufe der Zeit zeigen, ähnlich wie in dem Beispiel unten. Diese Kartentypen werden als Strömungs- oder Pfadkarten bezeichnet.

Strömungskarten eignen sich hervorragend für die Darstellung der Bewegungsrichtung im Laufe der Zeit, beispielsweise für den Wegverlauf eines Sturms.

In diesem Thema wird die Erstellung einer Strömungskarte mithilfe eines Beispiels veranschaulicht. Folgen Sie dem Beispiel unten, um zu erfahren, wie Sie die Datenquelle einrichten und die Ansicht für eine Strömungskarte erstellen.

![Tableau-Strömungskarte](/tableau/current/de-de/pro/desktop/de-de/Img/flow_maps1.png)

## Ihre Datenquelle

**Hinweis**: Wenn Sie in Tableau Version 10.4 starten, können Sie eine Verbindung zu räumlichen Dateien herstellen, die lineare Geometrien enthalten. Wenn Sie räumliche Daten mit linearen Geometrien haben, müssen Sie die unten aufgeführten Schritte möglicherweise nicht ausführen. Informationen zur Erstellung einer Karte mithilfe von räumlichen Dateien mit linearen Geometrien finden Sie unter [Erstellen von Tableau-Karten aus räumlichen Dateien](https://help.tableau.com/current/pro/desktop/de-de/maps_shapefiles.htm)

Zum Erstellen einer Strömungskarte sollte Ihre Datenquelle die folgenden Informationstypen enthalten:

- Breiten- und Längengradkoordinaten für jeden Datenpunkt in einem Pfad
- Eine Spalte zum Definieren der Verbindungsreihenfolge für die Punkte (dabei kann es sich um Datumsinformationen oder manuell angewandte Zahlen wie 1, 2, 3, 4, 5 handeln)
- Eine eindeutige ID für jeden Pfad
- Genügend Datenpunkte zum Formen einer Linie aus den einzelnen Pfaden

Die folgende Tabelle ist beispielsweise ein Ausschnitt aus der Sturm-Datenquelle, die in der [Beispielarbeitsmappe zum Erstellen von Strömungskarten in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) von Tableau Public enthalten ist. Sie enthält Daten zum Wegverlauf der Stürme und Spalten für **Breitengrad** und **Längengrad**, **Datum** und **Sturmname**. In diesem Beispiel dient die Spalte "Datum" als Verbindungsreihenfolge der Datenpunkte und die Spalte "Sturmname" gilt als eindeutige ID für die einzelnen Pfade.

Obwohl in diesem Beispiel für den Sturm PAKHAR nur wenige Datenpunkte angezeigt werden, sind in der tatsächlichen Datenquelle genügend Einträge für die Angabe eines detaillierten Pfads für jeden im Jahr 2012 aufgezeichneten Sturm vorhanden.

Beachten Sie, dass die Tabelle auch zwei optionale Spalten beinhaltet: "Becken" und "Windgeschwindigkeit". Mithilfe dieser Felder lässt sich die Ansicht schnell filtern und ihr können visuelle Details hinzugefügt werden. Weitere Informationen dazu finden Sie im Abschnitt [Erstellen der Kartenansicht](#Build).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Sturmname</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Datum</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breitengrad</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Längengrad</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Becken</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Windgeschwindigkeit (kt)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26.3.2012 00:00:00 Uhr</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Westpazifik</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26.3.12 6:00:00 Uhr</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Westpazifik</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26.3.12 12:00:00 Uhr</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Westpazifik</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26.3.12 18:00:00 Uhr</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Westpazifik</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">27.3.12 12:00:00 Uhr</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Westpazifik</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27.3.12 6:00:00 Uhr</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114,300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Westpazifik</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## Einfache Blöcke zum Erstellen von Karten:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container "Spalten"</b>:</td><td><i>Längengrad</i> (fortlaufende Kennzahl, geografische Rolle für Längengrad zugewiesen)</td></tr><tr><td><b>Container "Zeilen"</b>:</td><td><i>Breitengrad</i> (fortlaufende Kennzahl, geografische Rolle für Breitengrad zugewiesen)</td></tr><tr><td><b>Detail</b>:</td><td><i>Dimension</i> (eindeutige ID für die einzelnen Pfade)</td></tr><tr><td><b>Pfad</b>:</td><td><i>Datumsfeld</i> oder <i>Reihenfolgenfeld</i> zum Definieren der Verbindungsreihenfolge der Datenpunkte</td></tr><tr><td><b>Markierungstyp</b>:</td><td><i>Linie</i></td></tr></tbody></table>

## Erstellen der Kartenansicht

Um dieses Beispiel nachzuverfolgen, laden Sie die [Beispielarbeitsmappe zum Erstellen von Strömungskarten in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) von Tableau Public herunter und öffnen Sie sie in Tableau Desktop.

1. Öffnen Sie ein neues Arbeitsblatt.
2. Doppelklicken Sie im Bereich “**Daten**" unter "Kennzahlen" auf **Breitengrad** und dann auf **Längengrad**.
    
    Die Felder "Breitengrad" und "Längengrad" werden den Containern "Spalten" und "Zeilen" hinzugefügt und es wird eine Kartenansicht mit einem Datenpunkt erstellt.
3. Ziehen Sie unter "Dimensionen" den Eintrag **Sturmname** zum Detail auf der Karte "Markierungen".
    
    Die Kartenansicht wird mit einem Datenpunkt für jeden Sturm in der Datenquelle aktualisiert. In den nächsten Schritten werden die Stürme auf die Stürme eingegrenzt, die im Jahr 2012 am Westpazifik aufgetreten sind.
4. Ziehen Sie unter "Dimensionen" das **Datum** in den Container Filter.
5. Wählen Sie im daraufhin angezeigten Dialogfeld "Feld filtern \[Datum\]" den Eintrag Jahre aus und klicken Sie dann auf Weiter.
6. Klicken Sie im daraufhin angezeigten Dialogfeld "Filter \[Jahr des Datums\]" auf 2012 und klicken Sie dann auf OK.
    
    Die Kartenansicht wird aktualisiert, sodass nur die im Jahr 2012 aufgetretenen Stürme angezeigt werden.
7. Ziehen Sie unter "Dimensionen" den Eintrag Becken in den Container Filter.
8. Wählen Sie im daraufhin angezeigten Dialogfeld "Feld filtern \[Becken\]" den Eintrag **Westpazifik** aus und klicken Sie dann auf OK.
    
    Die Kartenansicht wird aktualisiert, sodass nur die im westlichen Teil des Pazifiks aufgetretenen Stürme angezeigt werden.
    
    ![Eine Karte mit blauen Kreisen, die über den westlichen Pazifik verteilt sind und die Sturmstandorte darstellen.](/tableau/current/de-de/pro/desktop/de-de/Img/flow_maps2.png)
9. Klicken Sie auf der Karte "Markierungen" auf die Dropdown-Liste für den Markierungstyp und wählen Sie Line aus.
    
    ![Das Dropdown-Menü in der Markierungskarte wurde erweitert, um verschiedene Diagrammtypoptionen anzuzeigen (mit ausgewähltem Liniendiagramm).](/tableau/current/de-de/pro/desktop/de-de/Img/flow_maps3.png)
    
    Auf der Karte "Markierungen" wird die Schaltfläche "Pfad" angezeigt und die Kartenansicht wird mit einer Linie zum Verbinden der einzelnen Datenpunkte aktualisiert.
    
    ![Eine Karte der Sturmpfade durch Ostasien im Jahr 2012.](/tableau/current/de-de/pro/desktop/de-de/Img/flow_maps4.png)
10. Ziehen Sie unter "Dimensionen" das **Datum** zum Pfad auf der Karte "Markierungen".
    
    Die Linie wird ausgeblendet. Die Ursache dafür ist die Festlegung des Felds "Datum" auf diskrete Jahre. Da das Datumsfeld in der Datenquelle "Sturm" den Tag, Monat, das Jahr und die Uhrzeit beinhaltet, ist dies nicht die korrekte Detailgenauigkeit für dieses Feld.
11. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf das Feld **JAHR(Datum)** und wählen Sie Genaues Datum aus.
    
    Die Kartenansicht wird nun mit einem Datenpunkt für jedes aufgezeichnete Datum und für jede aufgezeichnete Uhrzeit aktualisiert. Sie können nun die einzelnen Pfade sämtlicher Stürme anzeigen.
    
    ![Eine Karte der Sturmpfade durch Ostasien im Jahr 2012.](/tableau/current/de-de/pro/desktop/de-de/Img/flow_maps5.png)
12. Ziehen Sie unter "Kennzahlen" den Eintrag **Windgeschwindigkeit** zu Größe auf der Karte "Markierungen".
    
    Die Kartenansicht wird aktualisiert, sodass sie die variierenden Windgeschwindigkeiten entlang der einzelnen Sturmpfade zeigt.
13. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf **SUM(Windgeschwindigkeit)** und wählen Sie Kennzahl > Mittelwert aus.
14. Ziehen Sie unter "Dimensionen" den Eintrag **Sturmname** zu Farbe auf der Karte "Markierungen".
    
    Jedem Sturmpfad wird eine Farbe zugewiesen. Daraufhin ist die Strömungskarte abgeschlossen.

Sie sehen nun die Pfade für alle aufgezeichneten Stürme, die im Jahr 2012 im westpazifischen Becken aufgetreten sind. Zudem sehen Sie, an welchem Pfadpunkt die Windstärke am höchsten war.

![Eine Karte der Sturmpfade durch Ostasien im Jahr 2012.](/tableau/current/de-de/pro/desktop/de-de/Img/flow_maps6.png)

## Siehe auch:

[Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps_build.htm)

[Erstellen von Karten mit Pfaden zwischen Ursprung und Ziel in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_origin_destination.htm)

Beitrag der Tableau-Community: [Ursprung-Ziel-Karten (oder Strömungskarten)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)