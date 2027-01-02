---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c4a4af9ab0bcd2e6bc8d980f760ad787c0b0e96258db775be705a1304792eb2
title: Hinzufügen von Google Maps und OpenStreetMap als Hintergrundbilder in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/bkimages_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/bkimages_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 978f76d9ac7ba97e150ef0f32540740b592c42e1d455a6448eb4d8bae0fbd49d
description: Add Google Maps or OpenStreetMap images as static backgrounds and plot data using coordinates.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Google Maps und OpenStreetMap als Hintergrundbilder in Tableau

Sie können Bilder aus Google Maps oder OpenStreetMap als statische Hintergrundbilder in Tableau hinzufügen und dann Datenpunkte darauf plotten. Zum Plotten von Datenpunkten auf einem Hintergrundbild aus GoogleMaps oder OpenStreetMap benötigen Sie sowohl die Längen- als auch die Breitengrad-Koordinaten Ihrer Daten.

In diesem Thema wird beschrieben, wie Sie die Längen- und Breitengrad-Koordinaten für Google Maps und OpenStreetMap erhalten und sie auf ein Hintergrundbild in Tableau plotten.

## Schritt 1: Auffinden der Kartenkoordinaten

Führen Sie die unten stehenden Schritte aus, um Kartenkoordinaten für Google Maps oder OpenStreetMaps zu finden.

### Option 1: Verknüpfen von Datenpunkten mit Google Maps

1. Gehen Sie zu [http://www.gorissen.info/Pierre/maps/googleMapLocation.php](http://www.gorissen.info/Pierre/maps/googleMapLocation.php) und suchen Sie den geografischen Bereich, auf den Sie Datenpunkte plotten möchten.
2. Sobald Sie den gewünschten Bereich gefunden haben, zeigen Sie mit der Maus auf den östlichsten Teil des Bereichs und notieren Sie die Längengradkoordinate (wird in der unteren rechten Ecke der Karte gezeigt). Wiederholen Sie den Vorgang für den westlichsten Teil des Bereichs.
3. Zeigen Sie mit der Maus auf den nördlichsten Teil des Bereichs und notieren Sie die Breitengradkoordinate. Wiederholen Sie den Vorgang für den südlichsten Teil des Bereichs.
    
    Jetzt sollten Sie über zwei Breitengradkoordinaten (einen oben und einen unten) und zwei Längengradkoordinaten (einen östlichen und einen westlichen) verfügen.
    
    ![Die Kartenkoordinaten werden in vier Fenstern angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/bkimages_maps1.png)
    
    Mit diesen Koordinaten legen Sie die Skalierung Ihres Hintergrundbilds in Tableau fest und stellen sicher, dass Sie mithilfe von Breiten- und Längengradkoordinaten Datenpunkte auf das Bild plotten können.
4. Erstellen Sie einen Screenshot Ihrer Karte und speichern Sie ihn auf Ihrem Computer.
5. Befolgen Sie die Schritte unter "[Schritt 2: Hinzufügen eines Hintergrundbilds als Karte](#Step2)" zum Hinzufügen des Bilds als Hintergrundbild in Tableau.

### Option 2: Verknüpfen von Datenpunkten mit einer Karte in OpenStreetMap

1. Gehen Sie zu [http://www.openstreetmap.org](http://www.openstreetmap.org/#map=11/47.6076/-122.5484) und zoomen Sie auf den geografischen Bereich, auf den Sie Datenpunkte plotten möchten.
2. Klicken Sie in der oberen Menüleiste auf **Export**.
    
    Unter "Exportieren" werden die Breiten- und Längengradkoordinaten des Bereichs in der Ansicht angezeigt. Sie können diese Koordinaten bearbeiten, um einen anderen Bereich auszuwählen.
3. Notieren Sie sich die im Feld angezeigten Koordinaten.
4. Klicken Sie rechts auf der Seite auf das Teilen-Symbol und dann auf die Schaltfläche **Herunterladen**.
5. Führen Sie die nachfolgend im Abschnitt "[Schritt 2: Hinzufügen eines Hintergrundbilds als Karte](#Step2)" aufgeführten Schritte zum Hinzufügen des Bilds als Hintergrundbild in Tableau aus.

## Schritt 2: Hinzufügen eines Hintergrundbilds als Karte

1. Öffnen Sie Tableau Desktop und stellen Sie eine Verbindung zu den Daten her, die Sie auf das Kartenbild plotten möchten.
2. Wählen Sie Karten\> Hintergrundbilder und dann die Datenquelle aus, die Sie zum Platten der Daten auf das Hintergrundbild verwenden möchten.
3. Klicken Sie im Dialogfeld "Hintergrundbilder" auf Bild hinzufügen.
4. Klicken Sie im Dialogfeld "Hintergrundbild hinzufügen" auf Durchsuchen und navigieren Sie dann zum Speicherort des Kartenbilds, das Sie zuvor in Schritt 1 erstellt haben: Auffinden der Kartenkoordinaten.
5. Gehen Sie im Dialogfeld "Hintergrundbild hinzufügen" wie folgt vor:
    
    - Wählen Sie in der Dropdown-Liste **X-Feld** die Option Längengrad (erzeugt) aus.
    - Geben Sie im Feld **Links** den östlichsten Längengrad Ihres Kartenbilds ein.
    - Geben Sie im Feld **Rechts** den westlichsten Längengrad Ihres Kartenbilds ein.
    - Wählen Sie in der Dropdown-Liste Y-Feld die Option Breitengrad (erzeugt) aus.
    - Geben Sie im Feld Unten den südlichsten Längengrad Ihres Kartenbilds ein.
    - Geben Sie im Feld Oben den nördlichsten Längengrad Ihres Kartenbilds ein.
6. Wenn Sie mit der Eingabe fertig sind, klicken Sie in den Dialogfeldern "Hintergrundbild hinzufügen" und "Hintergrundbilder" auf OK.
7. Wählen Sie Karten > Hintergrundkarten > Keine aus.
    
    Das Hintergrundbild wird nur angezeigt, wenn es keine Hintergrundkarte gibt.
8. Ziehen Sie **Breitengrad (erzeugt)** vom Bereich "Kennzahlen" zum Container Zeilen und **Längengrad (erzeugt)** zum Container Spalten.
    
    Das Hintergrundbild sollte in der Ansicht angezeigt werden. Wenn dies nicht der Fall ist oder der falsche Maßstab angezeigt wird, führen Sie folgende Schritte aus, um die Achsen zu fixieren.
9. Doppelklicken Sie in der Ansicht auf die Y-Achse.
10. Wählen Sie im Dialogfeld "Achse bearbeiten" die Option **Fixiert**.
11. Geben Sie im Textfeld **Fester Anfang** den untersten Längengrad Ihres Kartenbilds ein.
12. Geben Sie im Textfeld **Festes Ende** den obersten Längengrad Ihres Kartenbilds ein.
13. Klicken Sie auf **OK**.
14. Wiederholen Sie für die andere Achse die Schritte 9 bis 13.

In den Schritten 1, 2 und 4 unter [Ermitteln der Koordinaten von Hintergrundbildern](https://help.tableau.com/current/public/desktop/de-de/bkimages_coordinates.htm) erfahren Sie, wie Sie Ihre Daten auf das Hintergrundbild plotten.

## Siehe auch:

[Verwenden von Hintergrundbildern in Ihren Ansichten](https://help.tableau.com/current/public/desktop/de-de/bkimages.htm)

[Ermitteln der Koordinaten von Hintergrundbildern](https://help.tableau.com/current/public/desktop/de-de/bkimages_coordinates.htm)

[Verwenden von Mapbox-Karten](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_mapbox.htm)

[Verwenden von WMS-Servern (Web Map Service)](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_wms.htm)

[Hintergrundkarten auswählen](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources.htm)