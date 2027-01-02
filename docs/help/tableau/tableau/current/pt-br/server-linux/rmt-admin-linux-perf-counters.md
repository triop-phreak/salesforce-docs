---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bde2fe8dd59eb6fea176190444385d76b1d6df33c4f4e6cdb5f6494ea4768b2
title: Ferramentas utilizadas na Coleta de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-linux-perf-counters.htm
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