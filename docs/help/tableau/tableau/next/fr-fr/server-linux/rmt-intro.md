---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 447921bb2dfe7195275da95682bd9ddeb95731333de9ed544d2c4b9e1d5f1c1f
title: À propos de Resource Monitoring Tool
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06ffd117072d6776ea6d0300eb5bce29e25200cb7f2697998a8be4030ef70262
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Resource Monitoring Tool

Ce document fournit une vue d’ensemble de Tableau Resource Monitoring Tool.

## Qu’est-ce que Resource Monitoring Tool ?

Resource Monitoring Tool est un outil que vous pouvez utiliser pour surveiller l’intégrité et les performances de Tableau Server. Il recueille des données depuis Tableau Server pour fournir un aperçu complet de l’intégrité de Tableau Server. Cet outil vous permet d’identifier les causes de la lenteur des temps de chargement, des échecs d’extraits et d’autres problèmes critiques. Pour utiliser Resource Monitoring Tool, vous devez avoir activé Advanced Management sur votre serveur. Pour plus d’informations sur Advanced Management, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-fr/itm_intro.htm)

Resource Monitoring Tool contient deux composants principaux : Serveur Resource Monitoring Tool (Serveur RMT) et Agent.

- C’est sur le Serveur RMT que les données de Tableau Server sont rassemblées et diffusées via une interface Web. C’est également là que vous pouvez configurer, surveiller et analyser l’intégrité et les performances de Tableau Server.
- Un Agent s’exécute sur chacun des nœuds de votre cluster Tableau afin de surveiller leurs performances et leur activité. Le diagramme suivant illustre l’interaction entre un nœud nœud Tableau Server et le Serveur RMT.

![Un diagramme qui illustre la transmission des métriques de matériel, des métriques d’utilisation et de performances, ainsi que leurs noms conviviaux et structures de données correspondants d’un serveur principal à un nœud.](/tableau/next/fr-fr/server-linux/fr-fr/Img/rmt-data-flows-linux.png)

## Autres articles de cette section