---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c773fd4ad1c5f0e8d4ddf8b3ed59599f4a529064e477659f2eae805c06423d9e
title: Tableau Server-Protokolldateien
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6192ea6e97716c22555610f6f5e41ded63c613b0c60fdb5536131f82bddab508
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Protokolldateien

Tableau Resource Monitoring Tool\-Agenten überwachen die Tableau-Protokolldateien nahezu in Echtzeit und senden Protokollnachrichten zur Verarbeitung und für das Berichtswesen an den RMT-Server.

Nachfolgend finden Sie eine Liste der spezifischen Tableau Logdateien, die überwacht werden.

Alle Verzeichnispfade sind verhältnismäßig zum Datenverzeichnis des Tableau Servers angegeben. Standardmäßig befindet sich diese unter: `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Verzeichnis | Dateiname |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |