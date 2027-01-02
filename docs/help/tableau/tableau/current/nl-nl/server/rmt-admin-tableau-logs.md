---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8de83bed9991eb643dc8d45217a6d663fc2afc07b082ad7cc6be625ec4fa63e0
title: Tableau Server-logboekbestanden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29b775c0f65f1b8daedc6b05faafe4ed12d07e6571d36ecdd9d340a58cec0f39
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-logboekbestanden

Resource Monitoring Tool van Tableau\-agents monitoren de Tableau-logboekbestanden bijna in realtime en verzenden logboekberichten naar de RMT-server voor verwerking en rapportage.

Hieronder vindt u een lijst met de specifieke Tableau-logboekbestanden die worden gemonitord.

Alle directorypaden zijn relatief ten opzichte van de Tableau Server-datadirectory. Deze bevindt zich standaard op: `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Directory | Bestandsnaam |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |