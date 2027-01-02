---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2843ba5644dc2f923689e0c6d3c3058ddeeaef7baf5e281b082eacf66a9c33de
title: Fehlerbehebung bei der Tableau Service Manager-Sicherung (TSM)
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b29887601a64a14f5df77f2eeaaead8170c546a9a848fc828fa4644c1c09c0ac
description: Troubleshoot TSM backup failures on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung bei der Tableau Service Manager-Sicherung (TSM)

## Sicherung kann nicht gestartet werden, da Dienste nicht gestartet werden

Wenn Sie Tableau Server sichern, müssen Sie zunächst sicherstellen, dass die Schlüsselservices ausgeführt werden, und wenn dies nicht der Fall ist, müssen Sie sie starten. Wenn diese Dienste nicht gestartet werden können:

- Aktives Repository
- Dateispeicher
- Clustercontroller

Jeder Versuch, Tableau Server zu sichern, schlägt mit einem der folgenden Fehler fehl:

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

Um Tableau Server erfolgreich zu sichern, stellen Sie sicher, dass diese Prozesse gestartet werden können.