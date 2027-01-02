---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5c82a747f15295cb64027c1382efc507a8579c474d1680f09b4bdd7a98d19aa
title: Erstellen von Karten mit Verhältnissen oder aggregierten Daten in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 805f87df6e5f4256c0e7ed8b0839238fbdb51e7112485b8017e5ac9b4ac493d9
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Karten mit Verhältnissen oder aggregierten Daten in Tableau

In Tableau Desktop können Sie Karten mit Verhältnissen oder aggregierten Daten erstellen, ähnlich wie in dem unten stehenden Beispiel. Diese Kartentypen werden als Choroplethenkarten oder gefüllte Karten bezeichnet.

Choroplethenkarten sind am besten dazu geeignet, Verhältnisse oder aggregierte Daten für Polygone anzuzeigen. Bei diesen Polygonen kann es sich um Länder, Regionen, Bundesstaaten oder beliebige in Tableau geocodierte Bereiche oder Regionen handeln. Es können sogar in Tableau erstellte benutzerdefinierte Gebiete sein. Weitere Informationen finden Sie im Thema über das [Erstellen von Gebieten auf einer Karte](https://help.tableau.com/current/pro/desktop/de-de/maps_custom_territories.htm).

![Choroplethenkarte](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps1.png)

Hinweis: Seien Sie bei der Verwendung aggregierter Daten vorsichtig mit der Verwendung von Zählungen. Zählungen beziehen sich häufig auf die Größe oder Bevölkerung von Regionen. Zum Beispiel werden Sie in Regionen mit einer größeren Anzahl von Menschen wahrscheinlich eine höhere Anzahl von Verkäufen haben.

In diesem Thema wird die Erstellung einer Choroplethenkarte mithilfe eines Beispiels veranschaulicht. Folgen Sie dem Beispiel in diesem Thema, um zu erfahren, wie Sie Ihre Datenquelle einrichten und die Ansicht für eine Choropleth-Karte erstellen.

## Ihre Datenquelle

Zum Erstellen einer Choroplethenkarte sollte Ihre Datenquelle die folgenden Informationstypen enthalten:

- quantitative oder qualitative Werte
- Ortsnamen (falls von Tableau erkannt) oder benutzerdefinierte Polygone. Weitere Informationen finden Sie unter [Erstellen von Tableau-Karten aus räumlichen Dateien](https://help.tableau.com/current/pro/desktop/de-de/maps_shapefiles.htm).

Die folgende Tabelle ist ein Ausschnitt aus der Datenquelle "countyObesity + (Obesity\_State\_County)", die in der [Beispielarbeitsmappe zum Erstellen von Choroplethenkarten in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) auf Tableau Public enthalten ist. Sie enthält die Spalten "State" (Bundesstaat), "County" (Kreis) und "Obesity Percent - 2012" (Fettleibigkeit in Prozent – 2012).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Bundesstaat</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kreis</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Obesity Percent - 2012</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autauga County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30,9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Baldwin County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26,7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Barbour County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40,8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bibb County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40,1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Blount County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bullock County</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44,5000</td></tr></tbody></table>

## Einfache Blöcke zum Erstellen von Karten:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container "Spalten"</b>:</td><td><i>Längengrad</i> (fortlaufende Kennzahl, geografische Rolle für Längengrad zugewiesen)</td></tr><tr><td><b>Container "Zeilen"</b>:</td><td><i>Breitengrad</i> (fortlaufende Kennzahl, geografische Rolle für Breitengrad zugewiesen)</td></tr><tr><td><b>Detail</b>:</td><td>Eine oder mehrere <i>geografische Einheiten</i> (Dimensionen mit zugewiesenen geografischen Rollen)</td></tr><tr><td><b>Farbe</b>:</td><td><i>Kennzahl</i> oder <i>Dimension</i></td></tr><tr><td><b>Markierungstyp</b>:</td><td><i>Automatisch</i> oder <i>Karte</i></td></tr></tbody></table>

## Erstellen der Kartenansicht

Um dieses Beispiel nachzuverfolgen, laden Sie die [Beispielarbeitsmappe zum Erstellen von Choroplethenkarten in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) von Tableau Public herunter und öffnen Sie sie in Tableau Desktop.

1. Öffnen Sie ein neues Arbeitsblatt.
2. Doppelklicken Sie im Bereich **Daten** unter dem Ordner State, County (Bundesland, Landkreis) auf **State** (Bundesland).
    
    "State" wird "Detail" auf der Karte "Markierungen" hinzugefügt, und "Längengrad" und "Breitengrad" werden den Containern "Spalten" und "Zeilen" hinzugefügt. Eine Kartenansicht mit einem Datenpunkt für jeden Bundesstaat in Ihrer Datenquelle wird erstellt.
3. Wählen Sie in der Kartenansicht die Datenpunkte **Alaska** und **Hawaii** aus, und klicken Sie in der anschließend angezeigten QuickInfo auf Exclude (Ausschließen).  
      
    ![Eine Nahaufnahme eines Datenpunkts auf einer Choroplethenkarte der Vereinigten Staaten für den Bundesstaat Alaska, mit den Optionen „Nur behalten“ oder „Ausschließen“.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps2.png)
4. Klicken Sie auf der Karte "Markierungen" auf das Plussymbol im Feld **State**, um einen Drilldown bis zur Detailtiefe "Kreis" durchzuführen.
    
    Jetzt wird ein Datenpunkt für jedes County in Ihrer Datenquelle angezeigt.
5. Ziehen Sie im Datenbereich unter dem Ordner "countyObesity$" den Wert **Percent-2012** auf der Karte "Markierungen" auf Farbe.
    
    Die Kartenansicht ändert sich in einen gefüllten Kartenmarkierungstyp, und die Polygone werden in grüner Farbe angezeigt. Beachten Sie, dass als Standardaggregation für die Kennzahl "Percent-2012" SUM verwendet wird.  
      
    ![Eine Choroplethenkarte der Vereinigten Staaten mit Countys, die durch einen Prozentsatz des Gesamtwerts schattiert sind.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps3.png)
6. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf das Feld **Percent-2012**, und wählen Sie Attribut.
    
    Da die Daten in diesem Feld bereits als Prozentwert vorliegen, ist es nicht sinnvoll, sie als Summe zu aggregieren.
7. Klicken Sie auf der Karte "Marks" (Markierungen) auf Color (Farbe), und wählen Sie Edit Colors (Farben bearbeiten) aus.  
      
    ![Markierungskarte mit Einstellungen für Farbe, Größe, Beschriftung und Effekte für Markierungen.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps4.png)
8. Klicken Sie in dem anschließend geöffneten Dialogfeld "Edit Color" (Farbe bearbeiten) auf die Dropdown-Liste für Farbe, wählen Sie Orange aus, und klicken Sie auf OK.
9. Klicken Sie auf der Karte "Marks" (Markierungen) auf Color (Farbe) und danach unter "Effects" (Effekte) auf die Dropdown-Liste **Border** (Rahmen), und wählen Sie None (Keine) aus.  
      
    ![Markiert die Karte mit den angezeigten Rahmenfarboptionen.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps5.png)

Ihre Choropleth-Karte ist nun fertig. Für jedes Polygon (County) in der Kartenansicht wird ein Prozentsatz für Fettleibigkeit angezeigt.  
![Eine Choroplethenkarte der Vereinigten Staaten mit Countys, die durch einen Prozentsatz des Attributwerts schattiert sind.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps6.png)

### Hinzufügen von zusätzlichem räumlichen Kontext

Sie können zusätzlichen räumlichen Kontext, wie z. B. Staatsgrenzen, hinzufügen, indem Sie eine weitere Ebene zu Ihrer Karte hinzufügen.

1. Ziehen Sie im Bereich "Daten" State (Bundesland) auf das Arbeitsblatt und legen Sie es auf Markierungsebene hinzufügen ab.  
      
    ![Die Dimension „State (Bundesland)“ wurde auf die Ebene „Markierungen hinzufügen“ abgelegt.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_choropleth_layer.png)  
    Jetzt können Sie zwei Ebenen auf Ihrer Karte "Markierungen" sehen: State (Bundesland) und County (Landkreis).
2. Legen Sie auf der Ebene "State" (Bundesland) auf Ihrer Karte "Markierungen" den Markierungstyp auf Karte fest.
3. Klicken Sie auf Farbe und ziehen Sie dann den Deckkraftprozentsatz von 80 % auf 0 %.  
      
    ![Choroplethenkarte der Vereinigten Staaten.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_choropleth_layer_color.png)

Ihre Karte wird aktualisiert, um Staatsgrenzen für zusätzlichen Kontext zu den Landkreisdaten anzuzeigen.

### Hinweis zur Farbverteilung

Die von Ihnen für die Farbe der Polygone angegebene Verteilung hat großen Einfluss darauf, wie Ihre Daten von Personen interpretiert werden. Beispielsweise wurde für die von Ihnen im Bereich [Erstellen der Kartenansicht](#Build) erstellte Karte die Standardfarbverteilung von Tableau verwendet. Die Farbe wurde über alle Werte hinweg gleichmäßig verteilt. Die Kartenansicht sah wie folgt aus:  
  
![Eine Choroplethenkarte der Vereinigten Staaten.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps8.png)  

Wenn Sie sich jedoch für eine Verteilung der Werte auf fünf Farben entscheiden (abgestufte Farbe, in Tableau), könnte die Kartenansicht wie folgt aussehen:  
  
![Eine Choroplethenkarte der Vereinigten Staaten.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps8.png)  

Möglicherweise möchten Sie auch Quartile anzeigen. Wenn Sie in Ihren Daten Perzentile und dann abgestufte Farben für vier Schritte verwenden, umfasst jeder Schritt 25 % der Daten und könnte wie folgt aussehen:  
  
![Eine Choroplethenkarte der Vereinigten Staaten.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps9.png)  

Ist Ihnen aufgefallen, dass die hohen Fettleibigkeitsquoten im Süden bei Verwendung von Quartilen besser sichtbar sind?

Die von Ihnen gewählte Farbverteilung ist von den Informationen abhängig, die Sie anzeigen möchten.

Wenn Sie beispielsweise verdeutlichen möchten, dass die Fettleibigkeitsquoten im Süden höher sind, sollten Sie das Quartilbeispiel wählen. Wenn Sie jedoch verdeutlichen möchten, dass die Fettleibigkeitsraten in den USA generell hoch sind, sollten Sie das erste Beispiel mit gleichmäßiger Farbverteilung wählen. Es gibt keine richtigen oder falschen Karten – die Inhalte werden nur auf unterschiedliche Art und Weise kommuniziert.

### Hinweis zur Detailgenauigkeit

Die in einer Choroplethenkarte angegebene Detailgenauigkeit bestimmt die Muster, die Sie in den Daten sehen. Wenn Sie ein vereinfachtes Muster sehen möchten, sollten Sie eine Aggregation auf einer höheren Detailgenauigkeitsebene erwägen. Wenn Sie kleinere Trends finden möchten, sollten Sie eine Aggregation auf einer niedrigeren Detailgenauigkeitsebene erwägen.

Die im Abschnitt [Erstellen der Kartenansicht](#Build) erstellte Kartenansicht wurde mit der Detailgenauigkeit "Kreis" aggregiert. Die Detailgenauigkeit "Kreis" entspricht der niedrigsten Detailgenauigkeitsebene in der Datenquelle. Wenn es für Ihren Datensatz angemessen ist, können Sie auf einer höheren Detailebene aggregieren, z. B. nach State (Bundesland).

## Siehe auch:

[Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps_build.htm)

[Zuweisen geografischer Rollen](https://help.tableau.com/current/pro/desktop/de-de/maps_geographicroles.htm)

[Erstellen von Karten mit Mengenwerten in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_symbol.htm)

[Erstellen von Gebieten auf einer Karte](https://help.tableau.com/current/pro/desktop/de-de/maps_custom_territories.htm)