---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3ca29ed1d2af3d95ea9725c1a13fdb72abcfb29ec8b8a0a257dd38cb5ff5a3d
title: À propos de Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b65609ae70099ff0e7c8467f1363d0a835ac21730cd10f9de0dbd1aa6fc48be6
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Resource Monitoring Tool

Ce document fournit une vue d’ensemble de Tableau Resource Monitoring Tool.

## Qu’est-ce que Resource Monitoring Tool?

Resource Monitoring Tool est un outil que vous pouvez utiliser pour surveiller l’intégrité et les performances de Tableau Server. Il recueille des données depuis Tableau Server pour fournir un aperçu complet de l’intégrité de Tableau Server. Cet outil vous permet d’identifier les causes de la lenteur des temps de chargement, des échecs d’extraits et d’autres problèmes critiques. Pour utiliser Resource Monitoring Tool, vous devez avoir activé Advanced Management sur votre serveur. Pour plus d’informations sur Advanced Management, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/itm_intro.htm),

Resource Monitoring Tool contient deux composants principaux : Serveur Resource Monitoring Tool (Serveur RMT) et Agent.

- C’est sur le Serveur RMT que les données de Tableau Server sont rassemblées et diffusées via une interface Web. C’est également là que vous pouvez configurer, surveiller et analyser l’intégrité et les performances de Tableau Server.
- Un Agent s’exécute sur chacun des nœuds de votre groupement Tableau afin de surveiller leurs performances et leur activité. Le diagramme suivant illustre l’interaction entre un nœud nœud Tableau Server et le Serveur RMT.

![Un diagramme qui illustre la transmission des métriques de matériel, des métriques d’utilisation et de performances, ainsi que leurs noms conviviaux et structures de données correspondants entre un serveur maître et un nœud.](/tableau/current/fr-ca/server-linux/fr-ca/Img/rmt-data-flows-linux.png)

## Autres articles de cette section