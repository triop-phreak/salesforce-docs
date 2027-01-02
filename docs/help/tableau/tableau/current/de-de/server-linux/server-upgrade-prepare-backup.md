---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 612409730fb4b0a6917955dff2643a6e373ef8bcc7c03617b1dc5b3a82cddb25
title: Server-Upgrade –- Sichern von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7f64c49c6b03fd5be8a77c9cc1abf5304483dc27d81dc0f8484aab7cd7622ca
description: Back up Tableau Server before beginning an upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade –- Sichern von Tableau Server

Wie empfehlen _dringend_, vor Beginn eines Upgrade-Prozesses eine Sicherung Ihrer Tableau Server\-Installation anzufertigen. Eine vor Beginn des Upgrades erstellte Sicherung stellt Daten bereit, die Sie benötigen werden, um eine Testversion der aktualisierten Umgebung einzurichten, und gibt Ihnen außerdem die Möglichkeit, die alte Umgebung wiederherzustellen, wenn der Upgrade-Prozess fehlschlägt. Sicherungen sind kein Schritt, der während eines Upgrades inklusive ist, es sei denn, das Upgrade beinhaltet ein Nebenversions-Upgrade von Postgres – und dann wird während des Upgrades lediglich ein Postgrade-Upgrade für die interne Verwendung erstellt.

**Hinweise:** 

- Wir empfehlen Ihnen, Abonnements und Zeitpläne in Ihrer Produktionsumgebung unmittelbar vor der Erstellung des Backups zu deaktivieren und sie nach Abschluss des Backups wieder zu aktivieren. Auf diese Weise können Sie vermeiden, dass Ihre Benutzer doppelte Abonnements und E-Mail-Nachrichten erhalten, wenn Sie Ihr Backup in Ihrer Testumgebung wiederherstellen.
- Das komplette Backup kann einige Zeit dauern, wenn Sie eine große Installation oder viele Auszüge haben.
- Alle Änderungen, die zwischen der Erstellung des Backups und dem Durchführen des Upgrades vorgenommen werden, gehen verloren, da sie nicht im Backup enthalten sind.
- [Entfernen überflüssiger Dateien](https://help.tableau.com/current/server-linux/de-de/maintenance_cleanup.htm).

Verwenden Sie zum Sichern der Serverkonfigurationsdaten den Befehl `tsm settings`.

Wenn Sie den Befehl `tsm maintenance backup` verwenden, wird das aktuelle Datum an die Sicherungsdatei angehängt:

tsm maintenance backup -f <backup\_file> -d

Weitere Informationen finden Sie unter [tsm maintenance backup](https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm#tsm).

Fahren Sie mit [Server-Upgrade – Herunterladen von Tableau Setup](https://help.tableau.com/current/server-linux/de-de/server-upgrade-prepare-download-setup.htm) fort.