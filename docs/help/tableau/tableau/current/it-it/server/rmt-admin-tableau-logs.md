---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c43cd35826204b13f57f017f89b072b386cb5aee622eda8f0e67f62605cc3ce9
title: File di log di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d658ed5241c77f15d26095d0b11d84a29f681a723fb7cc53fc5d2b41a5dc4c5
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# File di log di Tableau Server

Gli agenti Tableau Resource Monitoring Tool monitorano i file di log di Tableau quasi in tempo reale e inviano messaggi di log al server RMT per l’elaborazione e il reporting.

Di seguito è riportato un elenco dei file di log specifici di Tableau che vengono monitorati.

Tutti i percorsi delle directory sono relativi alla directory dati di Tableau Server. Per impostazione predefinita, si trova in: `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Directory | Nome file |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |