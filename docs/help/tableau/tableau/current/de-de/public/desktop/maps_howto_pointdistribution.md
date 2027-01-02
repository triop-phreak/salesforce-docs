---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a6b49cf07dc70cee57c42f4b2282e65bf3fe3cd6af6e2d78fd3a9c1a1e98f1a
title: Erstellen von Karten, in denen visuelle Datencluster in Tableau hervorgehoben werden
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46ba8401c144bd7198807d40a2b64043f76e9b9fabad613127d301498c4f347f
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Karten, in denen visuelle Datencluster in Tableau hervorgehoben werden

In Tableau Desktop können Sie Karten erstellen, mit deren Hilfe Sie visuelle Cluster suchen können, ähnlich wie in dem Beispiel unten. Diese Kartentypen werden als Punktverteilungskarten bezeichnet.

Punktverteilungskarten eignen sich hervorragend für die Anzeige der Verteilung der Standorte Ihrer Datenpunkte.

In diesem Thema wird die Erstellung einer Punktverteilungskarte mithilfe eines Beispiels veranschaulicht. Folgen Sie dem Beispiel in diesem Thema, um zu erfahren, wie Sie die Datenquelle einrichten und die Ansicht für eine Punktverteilungskarte erstellen.

![Eine Karte mit punktförmigen Datenpunkten, die im Osten der USA gruppiert sind.](/tableau/current/de-de/public/desktop/de-de/Img/pointdistribution_maps1.png)

## Ihre Datenquelle

Zum Erstellen einer Punktverteilungskarte sollte Ihre Datenquelle die folgenden Informationstypen enthalten:

- Breiten- und Längengradkoordinaten für all Ihre Standorte

Die folgende Tabelle ist beispielsweise ein Ausschnitt aus der Hagel-Datenquelle, die in der [Beispielarbeitsmappe zum Erstellen von Punktverteilungskarten in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) von Public Tableau enthalten ist. Sie enthält Spalten für die Breiten- und Längengradkoordinaten von Hagelstürmen in den USA von 1955 bis 2013.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breitengrad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Längengrad</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101,5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38,5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92,5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89,6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39,2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39,5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90,0800</td></tr></tbody></table>

## Grundlegende Kartenbausteine

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container "Spalten"</b>:</td><td><i>Längengrad</i> (fortlaufende Dimension, geografische Rolle für Längengrad zugewiesen)</td></tr><tr><td><b>Container "Zeilen"</b>:</td><td><i>Breitengrad</i> (fortlaufende Dimension, geografische Rolle für Breitengrad zugewiesen)</td></tr><tr><td><b>Markierungstyp</b>:</td><td><i>Automatisch</i></td></tr></tbody></table>

## Erstellen der Kartenansicht

Um dieses Beispiel nachzuverfolgen, laden Sie die [Beispielarbeitsmappe zum Erstellen von Punktverteilungskarten in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) von Tableau Public herunter und öffnen Sie sie in Tableau Desktop.

1. Öffnen Sie ein neues Arbeitsblatt.
2. Stellen Sie sicher, dass die geografische Rolle **Breitengrad** Ihrem Breitengradfeld und die geografische Rolle **Längengrad** Ihrem Längengradfeld zugewiesen ist.
    
    Weitere Informationen finden Sie unter [Zuweisung einer geografischen Rolle zu einem Feld](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm#AssignRole).
3. Doppelklicken Sie im Bereich "Daten" auf **Breitengrad** und **Längengrad**, um sie der Ansicht hinzuzufügen.
    
    Die Felder "Breitengrad" und "Längengrad" werden den Containern "Spalten" und "Zeilen" hinzugefügt und es wird eine Kartenansicht mit einem Datenpunkt erstellt.
    
    ![Eine Karte der Vereinigten Staaten mit einem blauen Punkt, der Missouri markiert.](/tableau/current/de-de/public/desktop/de-de/Img/pointdistribution_maps2.png)
4. Klicken Sie im Container "Spalten" mit der rechten Maustaste auf **Längengrad** und wählen Sie Dimension aus.
    
    ![Ein Dropdown-Menü mit Optionen zum Filtern, Formatieren und Ändern der Dimension des durchschnittlichen Längengrads.](/tableau/current/de-de/public/desktop/de-de/Img/pointdistribution_maps3.png)
5. Klicken Sie im Container "Zeilen" mit der rechten Maustaste auf **Breitengrad** und wählen Sie Dimension aus.
    
    Die Kartenansicht wird mit allen Standorten in Ihrer Datenquelle aktualisiert.
    
    **Hinweis:** Möglicherweise müssen Sie in der Ansicht einige Datenpunkte filtern.
6. Klicken Sie auf der Karte "Markierungen" auf Größe und bewegen Sie dann den Schieberegler nach links.
    
    ![Schieberegler für die Größe auf der Karte „Markierungen“.](/tableau/current/de-de/public/desktop/de-de/Img/pointdistribution_maps4.png)

Ihre Punktverteilungskarte ist nun abgeschlossen. Auf der Karte wird nun ein Datenpunkt für jeden Standort in der Datenquelle abgebildet (abzüglich der aus der Ansicht gefilterten). Sie können nun nachvollziehen, dass die Mehrheit der Hagelstürme in der Osthälfte der USA auftritt.

![Eine Karte der Vereinigten Staaten mit blauen Markierungen, die Datenpunkte anzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/pointdistribution_maps5.png)

## Siehe auch:

[Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm)

[Erstellen von Karten mit Mengenwerten in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_howto_symbol.htm)