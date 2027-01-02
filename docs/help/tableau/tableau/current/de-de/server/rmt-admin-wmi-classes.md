---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a744786eb6f110753b86c303ac1b27da2513055f2f3a2ea640e3262ff6405af
title: WMI-Klassen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 938668f3a84724ef99a4e50ead6c59231c66cf9c8ad87d839211e4c252d5d128
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# WMI-Klassen

Tableau Resource Monitoring Tool Agenten fragen in regelmäßigen Abständen mehrere WMI-Klassen ab, um verschiedene Aspekte Ihrer Serverleistung zu überwachen.

Nachfolgend finden Sie eine Liste der spezifischen WMI-Klassen, die abgefragt werden.

| Klasse | Überwachungskategorie |
| --- | --- |
| `__InstanceCreationEvent` | Prozesse |
| `__InstanceDeletionEvent` | Prozesse |
| `Win32_LogicalDisk` | Festplatte |
| `Win32_NetworkAdapter` | Netzwerk |
| `Win32_OperatingSystem` | Arbeitsspeicher |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | Netzwerk |
| `win32_perfrawdata_perfdisk_physicaldisk` | Festplatte |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | Netzwerk |
| `Win32_Process` | Prozesse |
| `Win32_Service` | Prozesse |