---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e623e4fa706c5db74a377a8e04ad6c4c40221f19f26d091766b15a24f0015007
title: Ferramentas utilizadas na Coleta de dados
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b68e2dee5bff81f438382bf3e5e1e778d891c33a282b64e7d8b31695695d69d
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Ferramentas utilizadas na Coleta de dados

Abaixo está uma lista das classes específicas usadas para coletar dados de monitoramento :

| Classe | Comando | Categoria de monitoramento |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | superior | CPU |
| `LinuxProcessPerformanceCollector` | superior | Processo |
| `LinuxSystemMemoryCollector` | livre | Memória |
| `LinuxDiskQueueLengthCollector` | iostat | Disco |
| `LinuxDiskUsageCollector` | df | Disco |