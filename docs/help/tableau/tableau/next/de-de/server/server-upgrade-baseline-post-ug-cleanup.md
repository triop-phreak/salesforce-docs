---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33768a5d42601c8dcdbbb5cbbf81256765206732653a0a086cb913e14453ab4e
title: Bereinigung nach dem Upgrade
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5d6010443172b94cb49ee108ff4fabc4b5f4b0469b466743e36bdd09042d87b
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Bereinigung nach dem Upgrade

Wie unter [Funktionsweise von Tableau Server-Upgrades](https://help.tableau.com/v0.0/server/de-de/server-upgrade-how-upgrade-works.htm) beschrieben, installiert der Tableau Server-Upgradeprozess eine neue Version neben Ihrer vorhandenen Version. Nachdem das Upgrade abgeschlossen und überprüft wurde, können Sie die ältere Version von Tableau Server entfernen, um Festplattenplatz freizugeben. Dies ist ein optionaler Schritt.

## Deinstallieren der vorherigen Version

So deinstallieren Sie eine Version von Tableau Server:

1. Öffnen Sie die Systemsteuerung, klicken Sie auf Programm deinstallieren, und suchen Sie die zu deinstallierende Version.
    
    Stellen Sie sicher, dass Sie die korrekte Version für die Deinstallation auswählen:
    
    - Eine Deinstallation von vorherigen Versionen von Tableau Server hat keinen Einfluss auf die ausgeführte Version und entfernt lediglich nicht benötigte Dateien aus diesen vorherigen Versionen.
    - Deinstallieren Sie **nicht** die aktuelle Version. Durch die Deinstallation der aktuellen, ausgeführten Version von Tableau Server wird der Server angehalten, und serverspezifische Dateien und Ordner werden entfernt. Einige Elemente bleiben jedoch möglicherweise erhalten. Bei der Deinstallation wird keine Sicherung Ihrer Repository-Daten erstellt.
2. Wählen Sie die Tableau Server-Version aus, und klicken Sie auf Deinstallieren.

## Löschen von Tableau Server-Ordnern aus dem `\packages`\-Verzeichnis

Nach einem Upgrade werden im Ordner "\\packages" mehrere Versionen von Tableau Server-Ordnern angezeigt. Wenn das Upgrade erfolgreich abgeschlossen wurde, können Sie die Ordner löschen, die sich auf die ältere Version beziehen, von der aus Sie das Upgrade durchgeführt haben. Sie erkennen diese am Versionscode im Ordnernamen. Beispiel: `scripts.<version_code>` Für weitere Informationen zu den Versionscodes, siehe [Anzeigen der Server-Version](https://help.tableau.com/v0.0/server/de-de/version_server_view.htm).