---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 871d8c811772272062cef709907691d09a66a8f904046fb2390afa071d38ff06
title: Outils utilisés dans la collecte de données
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/rmt-admin-linux-perf-counters.htm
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