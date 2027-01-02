---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5343ffb2c114aa1362aafa2bf0a322087dc2b9bb3de5704baaf5e9bc558c6bb
title: Classes WMI
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79fcab7b70b641d88fce1cc926a2d0dc9d3fd86055a22502ee0ab774154e07dc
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
| `Win32_PerfRawData_PerfOS_Processor` | Unité centrale de traitement |
| `Win32_PerfRawData_PerfProc_Process` | Unité centrale de traitement |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | Réseau |
| `Win32_Process` | Processus |
| `Win32_Service` | Processus |