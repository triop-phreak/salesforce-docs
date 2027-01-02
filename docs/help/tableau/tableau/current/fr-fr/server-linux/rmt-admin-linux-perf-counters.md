---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 658730d40b1d1e95cb02817d6a99f996c489733f3802005048141c1431841721
title: Outils utilisés dans la collecte de données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87825f0034bb2f19e8c0d656584fa91a8a95f1ca231045ac4f315f1dba46a327
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Outils utilisés dans la collecte de données

Voici une liste des classes spécifiques utilisées pour collecter les données de surveillance :

| Classe | Commande | Catégorie de surveillance |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | Processeur |
| `LinuxProcessPerformanceCollector` | top | Processus |
| `LinuxSystemMemoryCollector` | free | Mémoire |
| `LinuxDiskQueueLengthCollector` | iostat | Disque |
| `LinuxDiskUsageCollector` | df | Disque |