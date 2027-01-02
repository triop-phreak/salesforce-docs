---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cef09bc82348317bb09fd5d58aaf9d6a19f86208cf4f5de2cd4e3acf96940a23
title: Herramientas utilizadas en la recopilación de datos
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bd6942f41c773a33e365e9c45c9c6e1986cceda55d6b09912bb6027b30383d2
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Herramientas utilizadas en la recopilación de datos

A continuación se muestra una lista de las clases específicas utilizadas para recopilar datos de seguimiento:

| Clase | Comando | Categoría de supervisión |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | CPU |
| `LinuxProcessPerformanceCollector` | top | Proceso |
| `LinuxSystemMemoryCollector` | free | Memoria |
| `LinuxDiskQueueLengthCollector` | iostat | Disco |
| `LinuxDiskUsageCollector` | df | Disco |