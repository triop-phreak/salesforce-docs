---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5176247c61fa7b950419f336156e0d637ef2c2eddc7d25763cde3cff6e77e3b
title: Speichern einer Kartenquelle
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 064c00a98b7a0710290e8f2c5c364e0de91214e94caeca24612d3b28c677c88a
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Speichern einer Kartenquelle

Nachdem Sie eine Mapbox-Karte oder einen WMS-Server zu Ihrer Arbeitsmappe hinzugefügt haben, können Sie die Karte bzw. den Server als Tableau-Kartenquelle (.tms) speichern.

Durch das Speichern einer Mapbox-Karte oder eines WMS-Servers als Tableau-Kartenquelle können Sie Ihre Karte mit anderen teilen, sodass sie sie schnell in ihre eigenen Arbeitsmappen importieren und zum Erstellen neuer Kartenansichten verwenden können. Weitere Informationen zum Importieren einer Tableau-Kartenquelle in eine Arbeitsmappe finden Sie unter [Importieren einer Kartenquelle](https://help.tableau.com/v0.0/pro/desktop/de-de/maps_mapsources_import.htm).

1. Wählen Sie Karte > Hintergrundkarten > Kartendienste aus. Dadurch wird das Dialogfeld "Kartendienste" geöffnet.
2. Wählen Sie die Karte aus, die Sie als Tableau-Kartenquelle speichern wollen, und klicken Sie dann auf Exportieren. Daraufhin wird das Dialogfeld "Verbindung exportieren" geöffnet.
3. Geben Sie einen Namen für die Datei ein, wählen Sie den Speicherort aus, und klicken Sie dann auf Speichern.

Die Tableau-Kartenquelle enthält alle Standard-Kartenebeneneinstellungen, die Sie in der Arbeitsmappe festgelegt haben. Beispielsweise enthält die Kartenquelle alle benutzerdefinierten Kartenebenen, für die Sie angegeben haben, dass diese standardmäßig angezeigt werden sollen. Weitere Informationen finden Sie unter [Anpassen der Darstellung der Karte](https://help.tableau.com/v0.0/pro/desktop/de-de/maps_options.htm#SetDefaultMapLayers) im Thema "Festlegen von Kartenebenen".

**Hinweis:** Falls Sie die Standardeinstellungen für die Kartenebenenoptionen ändern, sollten Sie die Karten erneut exportieren, um die neuen Einstellungen in die Tableau-Kartenquellendatei einzufügen.

## Siehe auch:

[Hintergrundkarten auswählen](https://help.tableau.com/v0.0/pro/desktop/de-de/maps_mapsources.htm)