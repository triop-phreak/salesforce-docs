---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f942f5fec2a49721af7c5f0d3487532b78557857469deb4168564f80109b2a37
title: Tools used in Data Collection
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b6a8a85eb70712de0c78b737bd54e7573b95243531c9b679fb35a1d656830e0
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