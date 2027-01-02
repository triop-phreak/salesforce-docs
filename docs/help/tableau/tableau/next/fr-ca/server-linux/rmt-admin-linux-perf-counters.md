---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8f87a3eacb491906dd44bab61e3d79cba2590fec14021ec8c67d69e65533a23
title: Outils utilisés dans la collecte de données
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6fb2bd99845367351d79bfc60b1525a5f8ffebb7dd9bcf60487c26398245705
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Outils utilisés dans la collecte de données

Voici une liste des classes spécifiques utilisées pour collecter les données de surveillance :

| Classe | Commande | Catégorie de surveillance |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | Unité centrale de traitement |
| `LinuxProcessPerformanceCollector` | top | Processus |
| `LinuxSystemMemoryCollector` | free | Mémoire |
| `LinuxDiskQueueLengthCollector` | iostat | Disque |
| `LinuxDiskUsageCollector` | df | Disque |