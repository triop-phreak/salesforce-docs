---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbdedc450875136c5b15a8380553c0b04e31e247c7807d22d81960e21db0cc63
title: WMI-klassen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebd70af14ce1057491f8dc254147328bbc62b5040b2403eccd345959e83d6eca
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# WMI-klassen

Resource Monitoring Tool van Tableau\-agents voeren regelmatig query's uit op verschillende WMI-klassen om verschillende aspecten van de serverprestaties te monitoren.

Hieronder vindt u een lijst met de specifieke WMI-klassen waarvoor query's worden uitgevoerd.

| Klasse | Monitoringcategorie |
| --- | --- |
| `__InstanceCreationEvent` | Processen |
| `__InstanceDeletionEvent` | Processen |
| `Win32_LogicalDisk` | Schijf |
| `Win32_NetworkAdapter` | Netwerk |
| `Win32_OperatingSystem` | Geheugen |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | Netwerk |
| `win32_perfrawdata_perfdisk_physicaldisk` | Schijf |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | Netwerk |
| `Win32_Process` | Processen |
| `Win32_Service` | Processen |