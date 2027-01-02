---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b997fcfc7846f5b589b5a1c72a5f0aee696b1c064b1359a7cb0d84fd92c6479
title: Tools die worden gebruikt bij het verzamelen van data
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f3f46a1ec797bf2dff264eb15a305651e582d9640600b0edeb6688568c6e9ee
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tools die worden gebruikt bij het verzamelen van data

Hieronder vindt u een lijst met de specifieke klassen die worden gebruikt om monitoringdata te verzamelen:

| Klasse | Opdracht | Monitoringcategorie |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | boven | CPU |
| `LinuxProcessPerformanceCollector` | boven | Proces |
| `LinuxSystemMemoryCollector` | vrij | Geheugen |
| `LinuxDiskQueueLengthCollector` | iostat | Schijf |
| `LinuxDiskUsageCollector` | df | Schijf |