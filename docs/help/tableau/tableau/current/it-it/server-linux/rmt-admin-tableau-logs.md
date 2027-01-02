---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 479b605a91d0ea6639632eb748711404123ee7f41491ff602c9d0725d0bafdde
title: File di log di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a878dc8a4053368ac840ad01fb2869a7003e3326680628227b70b058d896445
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# File di log di Tableau Server

Gli agenti Tableau Resource Monitoring Tool monitorano i file di log di Tableau quasi in tempo reale e inviano messaggi di log al server RMT per l’elaborazione e il reporting.

Di seguito è riportato un elenco dei file di log specifici di Tableau che vengono monitorati.

Tutti i percorsi delle directory sono relativi alla directory dati di Tableau Server. Per impostazione predefinita, si trova in: `/var/opt/tableau/tabrmt/data/tabsvc`

| Directory | Nome file |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |