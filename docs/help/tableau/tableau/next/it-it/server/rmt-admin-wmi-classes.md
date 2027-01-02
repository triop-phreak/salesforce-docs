---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 858c04ec0e20425d2954d6d4c2859492b867b1a469fddaf05925c1093436f278
title: Classi WMI
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/rmt-admin-wmi-classes.htm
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