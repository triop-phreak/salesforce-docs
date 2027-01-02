---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 493e3f687a9d9d3ddd201f85ddde7d3a67e2b709bf99cc9a4fabea6102ad9efc
title: Classes WMI
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/fr-fr/rmt-admin-wmi-classes.htm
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