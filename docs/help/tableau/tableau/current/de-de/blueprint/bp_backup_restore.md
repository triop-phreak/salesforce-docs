---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cf5b91ea85d8969ef0d86fb429c64681e2d4fbe74b587513053e0244ec2ab9c
title: Sichern und Wiederherstellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d377b95ec240f31bdb5bd8c33d3938566b0be32cce4de0c398c5d20b513583ee
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Zum Hauptinhalt springen](#main-content)

# Sichern und Wiederherstellen

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Hinweis: Dieses Thema gilt nur für Tableau Server.

Ein Tableau Server-Administrator sollte täglich Sicherungen von Tableau Server und den Daten durchführen. Dadurch kann die Gefahr eines Datenverlusts bei der Ausführung von Tableau Server auf ein Minimum reduziert werden. Mit dem TSM-Befehlszeilentool (Tableau Services Manager) können Sie Tableau-Daten inklusive der PostgreSQL-Datenbank von Tableau Server, in der Metadaten von Arbeitsmappen und Benutzern, Datenextraktdateien, Serverkonfigurationsdaten und Protokolldateien gespeichert werden, sichern und wiederherstellen ([Windows](https://help.tableau.com/current/server/de-de/db.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/db.htm)). Für Tableau Server 2018.2 verwenden sowohl die Windows- als auch die Linux-Version TSM.