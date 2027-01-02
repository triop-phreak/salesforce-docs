---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a98fbde8f9b58beb45465ae765748eaf7298d68a94013529120fb80801989d0
title: Erstellen einer einfachen Karte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d604833c2a23a238a18dad962421e0314584ba73e4b3645b377261c44a17bd6
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer einfachen Karte

Sie können für Ihre geografische Analyse in Tableau verschiedene Kartentypen erstellen. Wenn Sie noch nicht lange mit Karten arbeiten oder einfach die integrierten Funktionen zur Kartenerstellung von Tableau nutzen möchten, können Sie wie in den Beispielen unten eine einfache Punkt- oder (gefüllte) Polygonkarte erstellen.

**Voraussetzungen**: Zum Erstellen einer einfachen Karte muss Ihre Datenquelle Standortdaten enthalten (z. B. Standortnamen oder Längen- und Breitengradkoordinaten). Ist dies nicht der Fall, finden Sie im Abschnitt [Kartendaten](https://help.tableau.com/current/public/desktop/de-de/maps_data.htm) Möglichkeiten zum Herstellen einer Verbindung mit Standortdaten.

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/maps_simple6.png" alt="Eine Punktkarte der Vereinigten Staaten, wobei die Verkaufsdaten nach Bundesstaaten durch die Markierungsgröße codiert sind."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/maps_simple5.png" alt="Eine einfache gefüllte Karte der Vereinigten Staaten."></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

In diesem Thema wird die Erstellung einer einfachen Karte mithilfe eines Beispiels veranschaulicht. Öffnen Sie wie im Beispiel unten gezeigt Tableau Desktop, und stellen Sie eine Verbindung zur standardmäßig in Tableau enthaltenen Datenquelle **Beispiel – Superstore** her.

## Erstellen einer einfachen Punktkarte

1. Navigieren Sie zu einem Arbeitsblatt.
2. Öffnen Sie im Bereich "**Daten**" den Ordner "Location" (Standort) und doppelklicken Sie auf State (Bundesland).
    
    Es wird automatisch eine Kartenansicht erstellt, da es sich beim Feld "Bundesland" um ein geografisches Feld handelt. Weitere Informationen zu geografischen Feldern und deren Erstellung finden Sie unter [Zuweisung einer geografischen Rolle zu einem Feld](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm#AssignRole).
    
    ![Eine einfache Punktkarte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple1.png)
3. Ziehen Sie **"Umsätze"** aus der Tabelle "Bestellungen" im Datenbereich zu **"Größe"** auf der Karte "Markierungen".
    
    Die Datenpunkte auf der Karte werden aktualisiert und zeigen dann proportional die Anzahl an Verkäufen.
    
    ![Eine Punktkarte der Vereinigten Staaten, wobei die Verkaufsdaten nach Bundesstaaten durch die Markierungsgröße codiert sind.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple2.png)
4. Wählen Sie **Karten** > **Hintergrundebenen** aus.
5. Klicken Sie im Bereich "Hintergrund" auf die Dropdown-Liste Stil und wählen Sie Normal aus.
6. Löschen Sie unter "Hintergrundkartenebenen" den Eintrag Namen von Ländern/Regionen. Die Hintergrundkarte wird mit den neuen Einstellungen aktualisiert.  
    ![Eine Punktkarte der Vereinigten Staaten mit Verkaufsdaten nach Bundesstaaten, die durch die Markierungsgröße codiert sind und im Bereich „Hintergrundebene“ angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple7.png)

## Erstellen einer (gefüllten) Polygonkarte

1. Navigieren Sie zu einem neuen Arbeitsblatt.
2. Öffnen Sie im Bereich "**Daten**" den Ordner "Location" (Standort) und doppelklicken Sie auf **State** (Bundesland).
    
    Es wird automatisch eine Kartenansicht erstellt.
    
    ![Eine einfache Punktkarte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple1.png)
3. Klicken Sie auf der Markierungskarte auf die Dropdown-Liste „Markierungstyp“, und wählen Sie **Karte** aus.
    
    ![Das Dropdown-Menü „Markierungstyp“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple3.png)
    
    Die Kartenansicht wird in eine (gefüllte) Polygonkarte aktualisiert.
    
    ![Eine Karte der Vereinigten Staaten mit den Staatsgrenzen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple4.png)
4. Ziehen Sie **"Umsätze"** aus der Tabelle "Bestellungen" im Datenbereich zu **"Farbe"** auf der Karte "Markierungen".
    
    Die Polygone auf der Karte werden aktualisiert und zeigen dann die Anzahl an Verkäufen mit Farben.
    
    ![Eine einfache gefüllte Karte der Vereinigten Staaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple5.png)

## Erstellen einer Heatmap (Dichtekarte)

Mithilfe von Heatmaps, die auch als Dichtekarten bezeichnet werden, können Sie Stellen identifizieren, zu denen mehr oder weniger Datenpunkte vorliegen. Heatmaps sind am effektivsten, wenn Sie mit einem Datensatz arbeiten, der viele Datenpunkte enthält, bei denen sich die Markierungen auf der Karte erheblich überschneiden.

Weitere Informationen zu Heatmaps und dazu, wie sie erstellt und angepasst werden, finden Sie unter [Erstellen von Heatmaps mit Trends oder Dichte in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_howto_heatmap.htm).

Um dieses Beispiel nachzuvollziehen, laden Sie die [Beispielarbeitsmappe "heatmap\_taxi\_howto"](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_heatmap.htm) herunter. (Klicken Sie oben rechts auf "Download" und öffnen Sie die Datei in Tableau Desktop.)

1. Navigieren Sie zu einem neuen Arbeitsblatt.
2. Ziehen Sie die Felder "Breitengrad Abholpunkt" und "Längengrad Abholpunkt" aus dem Datenbereich in den Arbeitsbereich.

Es wird automatisch eine Kartenansicht erstellt.  
![Eine Karte von New York City mit einem einzelnen blauen Punkt, der einen Taxi-Abholort darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple10.png)

Hinweis: Da Tableau den Breiten- und Längengrad der Daten mittelt, gibt es nur eine Markierung in dem Arbeitsbereich. Diese wird aktualisiert, wenn Sie eine Kennzahl hinzufügen.

1. Ziehen Sie ein Kennzahlfeld (z. B. ID) zu Details auf der Karte "Markierungen".
2. Klicken Sie auf der Markierungskarte auf die Dropdown-Liste „Markierungstyp“, und wählen Sie Dichte aus.  
    ![Das Dropdown-Menü „Markierungstyp“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple3.png)

Die Markierungen auf der Karte werden aktualisiert, um die Konzentration der Taxistopps pro Standort anzuzeigen. Die

dunkleren Farben zeigen Standorte mit mehr Taxistopps an, und hellere Farben zeigen Standorte mit weniger Taxistopps an.  
![Eine Dichtekarte der Taxifahrten in New York City.](/tableau/current/de-de/public/desktop/de-de/Img/maps_simple9.png)

## Siehe auch:

[Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm)

[Erstellen von Karten in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build2.htm)

[Anpassen der Darstellung der Karte](https://help.tableau.com/current/public/desktop/de-de/maps_options.htm)