---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15bae7da1ffc1d1c078cda077880becb9de5d34a606b4c5079262bb8a6f093c8
title: Clases de WMI
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/rmt-admin-wmi-classes.htm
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