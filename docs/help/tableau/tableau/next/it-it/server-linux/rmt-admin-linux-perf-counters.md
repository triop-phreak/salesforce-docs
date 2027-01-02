---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e1ae5d878cffa11d27f8be203b4363d7ca17de944f5a283abb08b7260158611
title: Strumenti utilizzati nella raccolta dei dati
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/rmt-admin-linux-perf-counters.htm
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