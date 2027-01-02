---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: caae726809a9afa99bf5da690b8d6a704f6a80220b2051600dc3f8d9afd26f8c
title: Automatisieren von Lizenzierungsaufgaben
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 438db70849180b7b5f11b5d2e406402d655fbf77fc846e95cbf5bc74e172f5cb
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisieren von Lizenzierungsaufgaben

Sie können `[tsm licenses](https://help.tableau.com/v0.0/server-linux/de-de/cli_licenses_tsm.htm)` verwenden, um Lizenzierungsaufgaben durchzuführen, beispielsweise die Online- oder Offline-Aktivierung bzw. -Deaktivierung eines Tableau Server Produktschlüssels und das Abrufen der zugehörigen Dateien für die Offline-Aktivierung oder -Deaktivierung.Tableau Server muss jedoch bereits bereitgestellt und konfiguriert sein.Sie können diese Lizenzierungsaufgaben mit der [Tableau Services Manager-API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/de-de/index.htm) automatisieren.

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`