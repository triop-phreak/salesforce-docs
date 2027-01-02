---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a457ea19affbcf06013f9561d7dff6a4990cef45d99b427d4acf98ac99959e9d
title: Verwenden von Mapbox-Karten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_mapsources_mapbox.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_mapbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3033d414095e5ed069bba6b564eaa7853fbf45c78c1dbfa93e52d52bb76f0289
description: Add and use Mapbox maps in your Tableau workbooks and map views.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Mapbox-Karten

Falls Sie auf Mapbox-Karten zugreifen können, können Sie sie Ihren Arbeitsmappen hinzufügen oder zur Erstellung von Kartenansichten in Tableau Desktop verwenden. Eine Liste der verfügbaren länderspezifischen Daten finden Sie unter [Unterstützte Map-Daten](https://www.tableau.com/de-de/mapdata).

Wenn Sie eine Ansicht, die Mapbox-Karten verwendet, in Tableau Server, Tableau Cloud oder Tableau Public veröffentlichen, können Ihre Besucher Ihre Daten und Ihre Mapbox-Karte sehen, ohne dass sie über ein Mapbox-Konto verfügen müssen.

Ab Tableau Desktop 2019.2 sind die Mapbox-Stile "Straßen", "Im Freien" und "Satellit" standardmäßig im Bereich "Kartenebenen" von Tableau verfügbar. Weitere Informationen zu Kartenstilen und Kartenebenen finden Sie unter [Anpassen der Darstellung der Karte](https://help.tableau.com/current/public/desktop/de-de/maps_options.htm).

## Hinzufügen einer Mapbox-Karte zu Ihrer Arbeitsmappe

In Tableau Desktop können Sie Ihrer Arbeitsmappe eine Mapbox-Karte hinzufügen und sie als eine Hintergrundkarte verwenden.

Nach dem Hinzufügen einer Mapbox-Karte zu Ihrer Arbeitsmappe wird sie zusammen mit der Arbeitsmappe gespeichert. Sie ist dann für jeden verfügbar, für den Sie die Arbeitsmappe freigeben. Sie können eine Mapbox-Karte auch als Tableau-Kartenquelle (.tms) speichern und so an andere weitergeben, damit sie bequem eine Verbindung zu ihr herstellen und sie in ihren eigenen Arbeitsmappen verwenden können. Weitere Informationen finden Sie unter [Speichern einer Kartenquelle](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_export.htm). So fügen Sie eine Mapbox-Karte hinzu:

1. Wählen Sie in Tableau Desktop Karte > Hintergrundkarten > Mapbox-Karte hinzufügen aus.
2. Im Dialogfeld "Mapbox-Karte hinzufügen" fügen Sie hinzu:
    
    - Geben Sie unter Stilname einen Namen für die Mapbox-Karte ein. Sie können einen beliebigen Namen eingeben. Dieser wird nach dem Hinzufügen der Karte im Menü "Hintergrundkarten" angezeigt.
    - Geben Sie unter URL die Stil-URL für die hinzuzufügende Mapbox-Karte ein.
        
        Diese URL beinhaltet die Stil-ID für Ihre Mapbox-Karte, Ihren Zugangstoken sowie Ihren Benutzernamen. Sie kann wie im folgenden Beispiel aussehen:
        
        `https://api.mapbox.com/styles/v1/<username>/<styleid>?access_token=<access token>`
    
    ![Dialogfeld "Mapbox-Karte hinzufügen".](/tableau/current/de-de/public/desktop/de-de/Img/map_mapsources_mapbox4.png)
    
    Weitere Informationen zu den obigen Elementen finden Sie in den Abschnitten [Zugriffstoken](https://docs.mapbox.com/api/overview/#access-tokens-and-token-scopes), [Karten](https://docs.mapbox.com/api/maps/) und [Stile](https://docs.mapbox.com/api/maps/styles/) der Hilfe zur Mapbox-API.
3. Wenn Sie mit der Auswahl fertig sind, klicken Sie auf OK, um das Dialogfeld "Mapbox-Karte hinzufügen" zu verlassen, und dann auf Schließen, um zur Ansicht zurückzukehren.

## Erstellen einer Kartenansicht mit einer Mapbox-Karte

Um eine Kartenansicht mit einer Mapbox-Karte zu erstellen, wählen Sie Map (Karte) > Background Maps (Hintergrundkarten) und dann die zu verwendende Mapbox-Karte aus. Erstellen Sie anschließend die Kartenansicht. Weitere Informationen finden Sie unter [Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm).

![Erweitertes Kartenmenü, in dem "Hintergrundkarten" und "Ihre Mapbox-Karte" ausgewählt sind.](/tableau/current/de-de/public/desktop/de-de/Img/map_mapsources_mapbox3.png)

Wenn Sie in Mapbox Studio benutzerdefinierte Karten erstellen, muss Ihre Karte die Mercator-Projektion verwenden. Tableau verwendet diese Projektion, um sicherzustellen, dass Ihre Datenpunkte korrekt an der Hintergrundkarte ausgerichtet sind. Informationen zum Anpassen der Projektion Ihrer Karte finden Sie unter

[Adjust the projection of the map](https://docs.mapbox.com/help/tutorials/create-a-custom-style/?step=5) (Anpassen der Projektion der Karte) auf der Mapbox-Dokumentationswebsite an.

### Hinzufügen von Kartenebenen zu der Ansicht oder Entfernen von Ebenen aus der Ansicht

Wenn Sie eine Mapbox Studio-Karte zu Tableau hinzufügen, werden auch alle Ebenen der Karte hinzugefügt. Ebenengruppen und einzelne Ebenen in Mapbox Studio werden als einzelne Ebenen im Kartenebenenfenster in Tableau angezeigt und behalten die in Mapbox Studio festgelegte Ebenenkonfiguration bei.

Wenn eine Layergruppe in Mapbox Studio deaktivierte Unterebenen enthält, werden diese Unterebenen auch deaktiviert, wenn die Karte zu Tableau hinzugefügt wird, und die Ebenengruppe wird als einzelne Ebene im Kartenebenenbereich angezeigt. Wenn die Ebenengruppe in Tableau deaktiviert und wieder aktiviert wird, werden alle Unterebenen dieser Ebenengruppe aktiviert.

Kartenebenen unterscheiden sich von den Datenebenen in Tableau. In Tableau sind Datenebenen vorgefertigte Kacheln, die demografische Informationen auf verschiedenen Ebenen enthalten, z.B. Bundesstaat und Landkreis. Datenebenen und Mapbox sind in Tableau unabhängig voneinander. Weitere Informationen zur Funktionsweise von Datenebenen finden Sie im Abschnitt [Anpassen der Darstellung der Karte](https://help.tableau.com/current/public/desktop/de-de/maps_options.htm).

**Anmerkung:** Wenn Sie eine benutzerdefinierte Karte aus Mapbox Studio hinzufügen, importiert Tableau die Daten für jede Ebene, auch wenn die Ebene deaktiviert ist. Die Leistung Ihrer Karte kann beeinträchtigt werden, wenn sie viele Ebenen und Unterebenen umfasst. Um die Leistung zu verbessern, fügen Sie in Mapbox Studio Ebenen und Unterebenen hinzu oder entfernen Sie sie, bevor Sie Ihre Karte zu Tableau hinzufügen.

## Siehe auch:

[Verwenden von WMS-Servern (Web Map Service)](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_wms.htm)

[Speichern einer Kartenquelle](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_export.htm)

[Importieren einer Kartenquelle](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_import.htm)

[Hintergrundkarten auswählen](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources.htm)

[Anpassen der Darstellung der Karte](https://help.tableau.com/current/public/desktop/de-de/maps_options.htm)