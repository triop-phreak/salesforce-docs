---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65f01c0d5ed8aaf9f4f7291b4070fc1d5289d0aede0619816c8762c939a9e8a8
title: Speichern von Karten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80cef9ce9af964e3c29bdae67d0d7ef777ae9de048f45f91193fd818fe3506a8
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Speichern von Karten

Wenn Sie über den Onlinekartenanbieter Kartenansichten erstellen, speichert Tableau die Bilder, aus denen die Karte besteht, im Zwischenspeicher. Dadurch müssen Sie beim Fortführen Ihrer Analyse nicht warten, bis die Karten abgerufen wurden. Zusätzlich können Sie, indem Sie die Karten speichern, einige Arbeiten erledigen, wenn Sie offline sind. Weitere Informationen finden Sie unter [Hintergrundkarten auswählen](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources.htm).

Der Cache für die Karten wird zusammen mit Ihren temporären Internetdateien gespeichert. Er kann jederzeit gelöscht werden, indem Sie die temporären Dateien aus Ihrem Browser löschen.

Gespeicherte Kartenbilder und Legenden bleiben etwa 30 Tage gültig. Danach verwendet Tableau nicht mehr das gespeicherte Bild. Dafür werden Sie aufgefordert, eine neue Verbindung herzustellen, damit eine aktualisierte Karte abgerufen werden kann. Auf diese Weise wird verhindert, dass die Kartenbilder veraltet sind.