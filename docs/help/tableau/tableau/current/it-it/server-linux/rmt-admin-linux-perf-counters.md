---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 795dcda7a361b0cc7c749542a6c268b85a8ec5e78f1af106b81cc9e725a4a7bf
title: Strumenti utilizzati nella raccolta dei dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6183ddab4194f75d4dff8e1329fd4bc209d04c3a8345b9596fae269d47d9effc
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Strumenti utilizzati nella raccolta dei dati

Di seguito è riportato un elenco delle specifiche classi utilizzate per raccogliere i dati di monitoraggio:

| Classe | Comando | Categoria di monitoraggio |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | CPU |
| `LinuxProcessPerformanceCollector` | top | Processo |
| `LinuxSystemMemoryCollector` | free | Memoria |
| `LinuxDiskQueueLengthCollector` | iostat | Disco |
| `LinuxDiskUsageCollector` | df | Disco |