---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f80135d616e93f27f295579e9fb633823c27918762a91e6f9e7fdd8de5578bd
title: Tableau Server-loggfiler
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/rmt-admin-tableau-logs.htm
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