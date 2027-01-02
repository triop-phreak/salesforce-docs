---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 114a2d4fed62b67aaed3a183d9c0248fcc7ed83fa0b3b9e9419e65d48df1558e
title: Classes WMI
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d935e5648b0a02233cb6f19584f52cd7dcda94bef3468672fccea90426e53412
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Classes WMI

Les agents Tableau Resource Monitoring Tool interrogent plusieurs classes WMI à intervalles réguliers afin de surveiller divers aspects des performances de votre serveur.

Vous trouverez ci-dessous une liste des classes WMI spécifiques qui sont interrogées.

| Classe | Catégorie de surveillance |
| --- | --- |
| `__InstanceCreationEvent` | Processus |
| `__InstanceDeletionEvent` | Processus |
| `Win32_LogicalDisk` | Disque |
| `Win32_NetworkAdapter` | Réseau |
| `Win32_OperatingSystem` | Mémoire |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | Réseau |
| `win32_perfrawdata_perfdisk_physicaldisk` | Disque |
| `Win32_PerfRawData_PerfOS_Processor` | Processeur |
| `Win32_PerfRawData_PerfProc_Process` | Processeur |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | Réseau |
| `Win32_Process` | Processus |
| `Win32_Service` | Processus |