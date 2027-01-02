---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2533d68737faab8310cd5868f527184be9e6d16d4eb45a8a6722646c42aa3852
title: Automatisieren von Lizenzierungsaufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 918d39bf2b9ac3e27e9054f31888243aa74252e227015d2262631e6a29e5fdca
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisieren von Lizenzierungsaufgaben

Sie können `[tsm licenses](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm)` verwenden, um Lizenzierungsaufgaben durchzuführen, beispielsweise die Online- oder Offline-Aktivierung bzw. -Deaktivierung eines Tableau Server Produktschlüssels und das Abrufen der zugehörigen Dateien für die Offline-Aktivierung oder -Deaktivierung.Tableau Server muss jedoch bereits bereitgestellt und konfiguriert sein.Sie können diese Lizenzierungsaufgaben mit der [Tableau Services Manager-API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/de-de/index.htm) automatisieren.

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`