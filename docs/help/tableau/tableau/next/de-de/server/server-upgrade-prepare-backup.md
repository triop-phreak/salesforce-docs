---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3c0737d63701be7104be22adf7ea150424475fce49ca48d1b89e2d59ef0c0dd
title: Server-Upgrade –- Sichern von Tableau Server
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce48e743329429a852a6c2834568e47c58b8934ccf8549aa3637a61e270058e6
description: Back up Tableau Server before beginning an upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade –- Sichern von Tableau Server

Wie empfehlen _dringend_, vor Beginn eines Upgrade-Prozesses eine Sicherung Ihrer Tableau Server\-Installation anzufertigen. Eine vor Beginn des Upgrades erstellte Sicherung stellt Daten bereit, die Sie benötigen werden, um eine Testversion der aktualisierten Umgebung einzurichten, und gibt Ihnen außerdem die Möglichkeit, die alte Umgebung wiederherzustellen, wenn der Upgrade-Prozess fehlschlägt. Sicherungen sind kein Schritt, der während eines Upgrades inklusive ist, es sei denn, das Upgrade beinhaltet ein Nebenversions-Upgrade von Postgres – und dann wird während des Upgrades lediglich ein Postgrade-Upgrade für die interne Verwendung erstellt.

**Hinweise:** 

- Wir empfehlen Ihnen, Abonnements und Zeitpläne in Ihrer Produktionsumgebung unmittelbar vor der Erstellung des Backups zu deaktivieren und sie nach Abschluss des Backups wieder zu aktivieren. Auf diese Weise können Sie vermeiden, dass Ihre Benutzer doppelte Abonnements und E-Mail-Nachrichten erhalten, wenn Sie Ihr Backup in Ihrer Testumgebung wiederherstellen.
- Das komplette Backup kann einige Zeit dauern, wenn Sie eine große Installation oder viele Auszüge haben.
- Alle Änderungen, die zwischen der Erstellung des Backups und dem Durchführen des Upgrades vorgenommen werden, gehen verloren, da sie nicht im Backup enthalten sind.
- [Entfernen überflüssiger Dateien](https://help.tableau.com/v0.0/server/de-de/maintenance_cleanup.htm).

Verwenden Sie zum Sichern der Serverkonfigurationsdaten den Befehl `tsm settings`.

Wenn Sie den Befehl `tsm maintenance backup` verwenden, wird das aktuelle Datum an die Sicherungsdatei angehängt:

tsm maintenance backup -f <backup\_file> -d

Weitere Informationen finden Sie unter [tsm maintenance backup](https://help.tableau.com/v0.0/server/de-de/cli_maintenance_tsm.htm#tsm).

Fahren Sie mit [Server-Upgrade – Herunterladen von Tableau Setup](https://help.tableau.com/v0.0/server/de-de/server-upgrade-prepare-download-setup.htm) fort.