---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e90a3433b5df57b1dfdb17cf61e80afb54fd849bd1e8a80734ae63b09cb29a4f
title: Speichern von Karten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/de-de/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04a8878974e2a9fde283f5df5c2010d94f4d9318e32096776e370169c8e32aa5
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Speichern von Karten

Wenn Sie über den Onlinekartenanbieter Kartenansichten erstellen, speichert Tableau die Bilder, aus denen die Karte besteht, im Zwischenspeicher. Dadurch müssen Sie beim Fortführen Ihrer Analyse nicht warten, bis die Karten abgerufen wurden. Zusätzlich können Sie, indem Sie die Karten speichern, einige Arbeiten erledigen, wenn Sie offline sind. Weitere Informationen finden Sie unter [Hintergrundkarten auswählen](https://help.tableau.com/v0.0/public/desktop/de-de/maps_mapsources.htm).

Der Cache für die Karten wird zusammen mit Ihren temporären Internetdateien gespeichert. Er kann jederzeit gelöscht werden, indem Sie die temporären Dateien aus Ihrem Browser löschen.

Gespeicherte Kartenbilder und Legenden bleiben etwa 30 Tage gültig. Danach verwendet Tableau nicht mehr das gespeicherte Bild. Dafür werden Sie aufgefordert, eine neue Verbindung herzustellen, damit eine aktualisierte Karte abgerufen werden kann. Auf diese Weise wird verhindert, dass die Kartenbilder veraltet sind.