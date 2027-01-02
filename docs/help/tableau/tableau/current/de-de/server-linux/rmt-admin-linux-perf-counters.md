---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a573bf117b0205bda57310ce74abf9529ea8adc161639d9abaecf35bbc8d677c
title: Bei der Datenerfassung verwendete Tools
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28ebfd1bbd4f4e8f6586e225d32ec158c1425473d1b9c082574656dcbde44cde
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Bei der Datenerfassung verwendete Tools

Im Folgenden finden Sie eine Liste der spezifischen Klassen, die für die Erfassung von Überwachungsdaten verwendet werden:

| Klasse | Befehl | Überwachungskategorie |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | CPU |
| `LinuxProcessPerformanceCollector` | top | Prozess |
| `LinuxSystemMemoryCollector` | kostenlos | Arbeitsspeicher |
| `LinuxDiskQueueLengthCollector` | iostat | Festplatte |
| `LinuxDiskUsageCollector` | df | Festplatte |