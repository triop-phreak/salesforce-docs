---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2c4539ca33850b4202a50779833fcb4796b412d5c9d85d357005f09fe556a02
title: Tableau Server-Protokolldateien
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f42c9ef04b8f0f83509b3c1b5b1b402fd8247a09f345563311a0135bcb30289
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Protokolldateien

Tableau Resource Monitoring Tool\-Agenten überwachen die Tableau-Protokolldateien nahezu in Echtzeit und senden Protokollnachrichten zur Verarbeitung und für das Berichtswesen an den RMT-Server.

Nachfolgend finden Sie eine Liste der spezifischen Tableau Logdateien, die überwacht werden.

Alle Verzeichnispfade sind verhältnismäßig zum Datenverzeichnis des Tableau Servers angegeben. Standardmäßig befindet sich diese unter: `/var/opt/tableau/tabrmt/data/tabsvc`

| Verzeichnis | Dateiname |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |