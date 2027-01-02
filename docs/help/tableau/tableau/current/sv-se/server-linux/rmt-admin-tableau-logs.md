---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e5107e77564d05517071d5304f925f6bd514f605aef0bd00eb74e4360bd3a21
title: Tableau Server-loggfiler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b75d0ec167b6932d7db07915787ab033f343467ed94161bdc038c5aa817ddaa
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server-loggfiler

Tableau Resource Monitoring Tool agenter övervakar Tableau-loggfilerna i näst intill realtid och skickar loggmeddelanden till RMT-servern där de bearbetas och rapporteras.

Nedan finns en lista över de specifika Tableau-loggfiler som övervakas.

Alla katalogsökvägar är relativa till Tableau Server-datakatalogen. Som standard finns den här: `/var/opt/tableau/tabrmt/data/tabsvc`

| Mapp | Filnamn |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |