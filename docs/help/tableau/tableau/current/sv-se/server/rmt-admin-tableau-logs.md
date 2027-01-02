---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af3648cd597ce7f2fc3f394b7b18add0a31d88b0267f9a8d99e1e965494890fa
title: Tableau Server-loggfiler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb0b31d7392ea5f5bd5ff297bcb018345b9f64ec00f43f3e081058ab94eca20b
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server-loggfiler

Tableau Resource Monitoring Tool agenter övervakar Tableau-loggfilerna i näst intill realtid och skickar loggmeddelanden till RMT-servern där de bearbetas och rapporteras.

Nedan finns en lista över de specifika Tableau-loggfiler som övervakas.

Alla katalogsökvägar är relativa till Tableau Server-datakatalogen. Som standard finns den här: `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Mapp | Filnamn |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |