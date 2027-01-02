---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 337e9d45470a6d494813d3eaa05ddecc4c8904e575c1824e4a113a1b91861b64
title: Tableau Server-loggfiler
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/rmt-admin-tableau-logs.htm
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