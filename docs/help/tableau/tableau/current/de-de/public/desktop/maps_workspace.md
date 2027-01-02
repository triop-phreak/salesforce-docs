---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75b0acd109ee36b6f9422ef0cef84e6ff21a18fa57a310d8166b1060bb1d54c5
title: Arbeitsbereich zur Kartenerstellung in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_workspace.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f14a34547c8bd25cc2d43b9ea21e3fbea967f6a903b5903cb39b07d97934c34
description: Understand the elements of the Tableau mapping workspace.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Arbeitsbereich zur Kartenerstellung in Tableau

Der Arbeitsbereich zur Kartenerstellung in Tableau besteht aus folgenden Elementen.

  

![Mit 6 Punkten beschrifteter Kartenarbeitsbereich.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace1.png)

## ![Symbol der Nummer 1.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace_number1.png) Datenbereich

Im Datenbereich werden Ihre Standortdaten in Dimensionen und Kennzahlen eingeteilt. In der Regel handelt es sich bei Standortfeldern (beispielsweise Namen von Ländern, Bundesländern und Städten) um Dimension und bei Längen- und Breitengradfeldern um Kennzahlen. In einigen Szenarios können Längen- und Breitengradfelder allerdings auch Dimensionen sein.

Im Datenbereich bedeutet ein Globus-Symbol neben einem Standortfeld, dass diesem Feld eine geografische Rolle zugewiesen ist. Weitere Informationen finden Sie im Abschnitt [Zuweisen geografischer Rollen](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm).

![Datenbereich mit Beschriftungen, die auf Felder verweisen, auf die geografische Rollen angewendet wurden.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace2.png)

**A**: Globus-Symbol – Bei einem Feld handelt es sich um ein geografisches Feld, das automatisch von Tableau zugeordnet werden kann.

**B**: Standortfelder – Kategorische Felder, oft Standortnamen, die unter "Dimensionen" gefunden werden können. Sie werden vielmals durch Tableau erkannt.

**C**: Generierte Längen- und Breitengradfelder – Sind geografische Felder in Ihrer Datenquelle enthalten, generiert Tableau häufig Längen- und Breitengradfelder. Verwenden Sie diese zum Erstellen Ihrer Karte, oder nehmen Sie eigene Längen- und Breitengradfelder auf.

## ![Symbol der Nummer 2.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace_number2.png) Karte "Markierungen"

Auf der Karte "Markierungen" steuern Sie die Granularität und die visuellen Details Ihrer Kartenansicht. Ziehen Sie auf der Karte "Markierungen" Standorte auf "Detail" für erhöhte Granularität, Felder auf "Farbe", "Größe" oder "Beschriftung" für mehr Details, oder ändern Sie den Kartentyp von Punktkarte in Polygonkarte.

![Die Markierungskarte mit Beschriftungen, die auf Bereiche der Markierungskarte verweisen, in denen Sie den Markierungstyp ändern, eine Beschriftung hinzufügen oder Details hinzufügen können.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace3.png)

**A**: Fügen Sie unter "Detail" Standortfelder hinzu, um eine Karte zu erstellen und der Ansicht mehr Granularität zu verleihen.

**B**: Wählen Sie für eine Punktkarte den Typ "Automatische Markierung" und für eine (gefüllte) Polygonkarte den Typ "Kartenmarkierung".

**C**: Fügen Sie Felder zu "Farbe", "Größe" und "Beschriftung" hinzu, um die visuellen Details der Markierungen (Datenpunkte) in der Ansicht zu ändern.

## ![Symbol der Nummer 3.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace_number3.png) Ansichtssymbolleiste

In der Ansichtssymbolleiste finden Sie viele der Werkzeuge, die Sie unter Umständen zum Erkunden Ihrer Kartendaten benötigen.

![Die Symbolleiste des Karten-Arbeitsbereichs.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace4.png)

**A**: Mit dem Symbol für die Kartensuche können Sie nach Orten in der Kartenansicht suchen.

**B**: Mit den Plus- und Minuszeichen können Sie in der Karte zoomen.

**D**: Mit dem Symbol für den Zoombereich können Sie in einem bestimmten Bereich der Karte zoomen.

**E**: Mit dem Schenksymbol können Sie in der Karte schwenken.

**F**: Mit den Auswahltools können Sie Datenpunkte in einem viereckigen, runden oder selbst gezeichneten Bereich auswählen. Anhand des Auswahltools für Kreise können Sie auch Entfernungen messen. Weitere Informationen finden Sie unter [Messen von Entfernungen zwischen Datenpunkten und Orten in einer Karte](https://help.tableau.com/current/public/desktop/de-de/maps_measure_distance.htm).

## ![Symbol der Nummer 4.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace_number4.png) Kartenmenü

Im Kartenmenü finden Sie mehrere kartenspezifische Optionen:

- Wählen Sie **Karte** > **Hintergrundkarten**, um einen Kartendienst (wie Mapbox oder einen WMS-Server) hinzuzufügen oder zwischen den Hintergrundkarten, die in Ihrer Arbeitsmappe zur Verfügung stellen, zu wechseln. Weitere Informationen finden Sie unter [Importieren eigener Hintergrundkarten](https://help.tableau.com/current/public/desktop/de-de/maps_options.htm#Import).
- Wählen Sie **Karte** > **Hintergrundbilder**, um Ihrer Ansicht statt einer Hintergrundkarte ein statisches Bild hinzuzufügen.
- Wählen Sie **Karte** > **Geokodierung**, um Orte, die Tableau nicht erkennt, zu Ihrer Arbeitsmappe hinzuzufügen. Weitere Informationen finden Sie unter [Geokodieren von Orten, die Tableau nicht erkennt, und Darstellen dieser Standorte auf einer Karte.](https://help.tableau.com/current/public/desktop/de-de/custom_geocoding.htm).
- Wählen Sie **Karte** > **Orte bearbeiten**, um Ihre Standortdaten so zu bearbeiten, dass Sie mit den Kartendaten von Tableau übereinstimmen. Weitere Informationen finden Sie unter [Unbekannte oder mehrdeutige Orte bearbeiten](https://help.tableau.com/current/public/desktop/de-de/maps_editlocation.htm).
- Wählen Sie **Karte** > **Kartenebenen**, um den Stil Ihrer Hintergrundkarte anzupassen, um Kartenebenen hinzuzufügen oder zu entfernen und um US-Datenebenen hinzuzufügen. Weitere Informationen finden Sie unter [Anpassen der Darstellung der Karte](https://help.tableau.com/current/public/desktop/de-de/maps_options.htm).
- Wählen Sie **Karte** > **Kartenoptionen**, um festzulegen, ob geschwenkt und gezoomt, nach Orten gesucht und die Ansichtssymbolleiste verwendet werden kann. Weitere Informationen finden Sie unter [Anpassen der Interaktion mit der Karte](https://help.tableau.com/current/public/desktop/de-de/maps_customize_interaction.htm).

## ![Symbol der Nummer 5.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace_number5.png) Container "Spalten" und "Zeilen"

In den Containern "Spalten" und "Zeilen" platzieren Sie Ihre Längen- und Breitengradfelder. Längengrade werden im Spalten-Container, Breitengrade im Zeilen-Container platziert – unabhängig davon, ob es sich um Ihre Längen- und Breitengradfelder oder die von Tableau generierten Felder handelt.

![Die Zeilen- und Spalten-Container auf einem Tableau-Arbeitsblatt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace5.png)

## ![Symbol der Nummer 6.](/tableau/current/de-de/public/desktop/de-de/Img/maps_workspace_number6.png) Kartenvisualisierung

Hierbei handelt es sich um Ihre Karte. Die Visualisierung wird aktualisiert, wenn Sie Änderungen an Ihrer Karte vornehmen. Diese Visualisierung ist dynamisch und ermöglicht Interaktionen. Zeigen Sie mit der Maus auf die Markierungen, um weitere Informationen zu den jeweiligen Orten zu erhalten. Sie können die Informationen in den Quickinfos bearbeiten, die anhand der Schaltfläche "Quickinfo" auf der Karte "Markierungen" angezeigt werden. Weitere Informationen finden Sie unter [Hinzufügen von Quickinfos zu Markierungen](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties.htm#TooltipProp) und [Erstellen von Ansichten in QuickInfos (Visualisierung in einer QuickInfo)](https://help.tableau.com/current/public/desktop/de-de/viz_in_tooltip.htm).

  

Zusätzlich zu den Optionen, die im Arbeitsbereich zur Kartenerstellung zur Verfügung stehen, bietet Tableau viele weitere Möglichkeiten zur Analyse Ihrer Daten. Sie können [benutzerdefinierte Gebiete erstellen](https://help.tableau.com/current/public/desktop/de-de/maps_custom_territories.htm), [Daten aus Ihrer Ansicht filtern](https://help.tableau.com/current/public/desktop/de-de/filtering.htm), [Parameter einrichten](https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm), [Datensätze erstellen](https://help.tableau.com/current/public/desktop/de-de/sortgroup_sets_create.htm) und vieles mehr.

## Siehe auch

[Erste Schritte für die Zuordnung mit Tableau](https://help.tableau.com/current/public/desktop/de-de/buildexamples_maps.htm)