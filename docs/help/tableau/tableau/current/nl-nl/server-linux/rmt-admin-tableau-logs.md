---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87a6971efc3ca4733726cf0a9bc5eaa8fd8f62009f8ef2ae81b246079cbdb2b3
title: Tableau Server-logboekbestanden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfb004b2f7eeb55dcf83ec66ce4c0b001d9eaabe441834c18ab4e3279ff8d9f8
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-logboekbestanden

Resource Monitoring Tool van Tableau\-agents monitoren de Tableau-logboekbestanden bijna in realtime en verzenden logboekberichten naar de RMT-server voor verwerking en rapportage.

Hieronder vindt u een lijst met de specifieke Tableau-logboekbestanden die worden gemonitord.

Alle directorypaden zijn relatief ten opzichte van de Tableau Server-datadirectory. Deze bevindt zich standaard op: `/var/opt/tableau/tabrmt/data/tabsvc`

| Directory | Bestandsnaam |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |