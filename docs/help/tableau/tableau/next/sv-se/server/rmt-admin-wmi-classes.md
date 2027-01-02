---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47abafa8b8a068f27de55cd57ee876569d6722a39c6fcb41a33869102d978145
title: WMI-klasser
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0a19522152cd953e054f8c473f8033c47511611086f3f84ae5913caf03e7496
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# WMI-klasser

Tableau Resource Monitoring Tool\-agenter skickar regelbundet frågor till flera WMI-klasser för att övervaka olika aspekter av serverprestandan.

Här följer en lista över de specifika WMI-klasser till vilka frågor skickas.

| Klass | Övervakningskategori |
| --- | --- |
| `__InstanceCreationEvent` | Processer |
| `__InstanceDeletionEvent` | Processer |
| `Win32_LogicalDisk` | Disk |
| `Win32_NetworkAdapter` | Nätverk |
| `Win32_OperatingSystem` | Minne |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | Nätverk |
| `win32_perfrawdata_perfdisk_physicaldisk` | Disk |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | Nätverk |
| `Win32_Process` | Processer |
| `Win32_Service` | Processer |