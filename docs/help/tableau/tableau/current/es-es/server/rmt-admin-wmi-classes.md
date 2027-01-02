---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59349114f2e5910656d99f93315345acb9d9502c47c4c24a645f7916032c11db
title: Clases de WMI
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30bb4012b65cec353d73bc8ed1c9cda3112d88c609d7e9a4434b62b342c09d9c
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Clases de WMI

Los agentes de Resource Monitoring Tool de Tableau realizan consultas a varias clases de WMI a intervalos regulares para supervisar distintos aspectos del rendimiento de su servidor.

Abajo se enumeran las clases específicas a las que se consulta.

| Clase | Categoría de supervisión |
| --- | --- |
| `__InstanceCreationEvent` | Procesos |
| `__InstanceDeletionEvent` | Procesos |
| `Win32_LogicalDisk` | Disco |
| `Win32_NetworkAdapter` | Red |
| `Win32_OperatingSystem` | Memoria |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | Red |
| `win32_perfrawdata_perfdisk_physicaldisk` | Disco |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | Red |
| `Win32_Process` | Procesos |
| `Win32_Service` | Procesos |