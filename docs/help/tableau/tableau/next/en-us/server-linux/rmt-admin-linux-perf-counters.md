---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d56ff57f47ff6f486b26d43dbca30642262fcd6b55234c4aa0924dacb0be11f8
title: Tools used in Data Collection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57c21735cc47027574308649fa30f47a032ea8bd850a871da9704369f881b451
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Tools used in Data Collection

Below is a list of the specific classes used to collect monitoring data :

  
| Class | Command | Monitoring Category |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | CPU |
| `LinuxProcessPerformanceCollector` | top | Process |
| `LinuxSystemMemoryCollector` | free | Memory |
| `LinuxDiskQueueLengthCollector` | iostat | Disk |
| `LinuxDiskUsageCollector` | df | Disk |