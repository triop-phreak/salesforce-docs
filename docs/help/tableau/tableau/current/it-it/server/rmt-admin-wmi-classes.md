---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b25ecf9984bf78e2a95f84a8b9e153799a45a6479a23d4b246e1a65a2db33f9e
title: Classi WMI
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 121e3f5a9b784cf76ccd6a2b6a79b9b466c5a2c29cb5c366cdafbc9944f24ea4
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Classi WMI

Gli agenti Tableau Resource Monitoring Tool eseguono query su diverse classi WMI a intervalli regolari per monitorare diversi aspetti delle prestazioni del server.

Di seguito è riportato un elenco delle specifiche classi WMI che vengono interrogate.

| Classe | Categoria di monitoraggio |
| --- | --- |
| `__InstanceCreationEvent` | Processi |
| `__InstanceDeletionEvent` | Processi |
| `Win32_LogicalDisk` | Disco |
| `Win32_NetworkAdapter` | Rete |
| `Win32_OperatingSystem` | Memoria |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | Rete |
| `win32_perfrawdata_perfdisk_physicaldisk` | Disco |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | Rete |
| `Win32_Process` | Processi |
| `Win32_Service` | Processi |