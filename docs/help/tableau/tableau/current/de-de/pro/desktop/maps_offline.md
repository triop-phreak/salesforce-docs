---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a67803cddf2014c5fec1534fa32fd08d1ee922ec7163f92d4eeda0c8d852a285
title: Speichern von Karten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10e6876d0c8cfd45c26e368dcf7980cc2cd0b89e91b18747e32905a1cbd2739a
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Speichern von Karten

Wenn Sie über den Onlinekartenanbieter Kartenansichten erstellen, speichert Tableau die Bilder, aus denen die Karte besteht, im Zwischenspeicher. Dadurch müssen Sie beim Fortführen Ihrer Analyse nicht warten, bis die Karten abgerufen wurden. Zusätzlich können Sie, indem Sie die Karten speichern, einige Arbeiten erledigen, wenn Sie offline sind. Weitere Informationen finden Sie unter [Hintergrundkarten auswählen](https://help.tableau.com/current/pro/desktop/de-de/maps_mapsources.htm).

Der Cache für die Karten wird zusammen mit Ihren temporären Internetdateien gespeichert. Er kann jederzeit gelöscht werden, indem Sie die temporären Dateien aus Ihrem Browser löschen.

Gespeicherte Kartenbilder und Legenden bleiben etwa 30 Tage gültig. Danach verwendet Tableau nicht mehr das gespeicherte Bild. Dafür werden Sie aufgefordert, eine neue Verbindung herzustellen, damit eine aktualisierte Karte abgerufen werden kann. Auf diese Weise wird verhindert, dass die Kartenbilder veraltet sind.