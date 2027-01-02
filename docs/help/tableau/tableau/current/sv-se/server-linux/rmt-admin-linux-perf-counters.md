---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1445fa87d0e168d1c0a4a22658d82ccb7f7f2c78bed3adb86fa0f7d5ee0cb4cf
title: Verktyg som används vid datainsamling
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-admin-linux-perf-counters.htm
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