---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a750b5be924a77d3ab6a071b9de98a00a4be595a43482bc937758194b35509d
title: Classes WMI
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b722779ac061d026421b6b54990ac05957386ef001130da3de5831c617edfe20
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Classes WMI

Os agentes do Resource Monitoring Tool do Tableau consultam várias classes WMI em intervalos regulares para monitorar vários aspectos do desempenho do servidor.

Abaixo está uma lista das classes WMI específicas que são consultadas.

| Classe | Categoria de monitoramento |
| --- | --- |
| `__InstanceCreationEvent` | Processos |
| `__InstanceDeletionEvent` | Processos |
| `Win32_LogicalDisk` | Disco |
| `Win32_NetworkAdapter` | Rede |
| `Win32_OperatingSystem` | Memória |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | Rede |
| `win32_perfrawdata_perfdisk_physicaldisk` | Disco |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | Rede |
| `Win32_Process` | Processos |
| `Win32_Service` | Processos |