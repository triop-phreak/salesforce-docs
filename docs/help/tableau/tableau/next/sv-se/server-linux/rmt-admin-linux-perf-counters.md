---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bf5795b6ed62cc9ccc1a4a9961454bdd524b852d1048ec1aca32282d577b942
title: Verktyg som används vid datainsamling
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 155b9a3a58dd44541b3ee6dae81003dc18e93221de318e8b5d33fb39f4dd75b5
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Verktyg som används vid datainsamling

Nedan följer en lista över de specifika klasser som används för att samla in övervakningsdata:

| Klass | Kommando | Övervakningskategori |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | CPU |
| `LinuxProcessPerformanceCollector` | top | Process |
| `LinuxSystemMemoryCollector` | free | Minne |
| `LinuxDiskQueueLengthCollector` | iostat | Disk |
| `LinuxDiskUsageCollector` | df | Disk |