---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2220fe972e82e23a3ef215ed4b014e9430c30a2608c3f244f31a1642d4b1b71
title: À propos de Resource Monitoring Tool
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff86b16bef97e765e43f873be5e6d460f2dec4e330c8cfab2c04e0e87b53f7d5
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Resource Monitoring Tool

Ce document fournit une vue d’ensemble de Tableau Resource Monitoring Tool.

## Qu’est-ce que Resource Monitoring Tool ?

Resource Monitoring Tool est un outil que vous pouvez utiliser pour surveiller l’intégrité et les performances de Tableau Server. Il recueille des données depuis Tableau Server pour fournir un aperçu complet de l’intégrité de Tableau Server. Cet outil vous permet d’identifier les causes de la lenteur des temps de chargement, des échecs d’extraits et d’autres problèmes critiques. Pour utiliser Resource Monitoring Tool, vous devez avoir activé Advanced Management sur votre serveur. Pour plus d’informations sur Advanced Management, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/v0.0/server/fr-fr/itm_intro.htm)

Resource Monitoring Tool contient deux composants principaux : Serveur Resource Monitoring Tool (Serveur RMT) et Agent.

- C’est sur le Serveur RMT que les données de Tableau Server sont rassemblées et diffusées via une interface Web. C’est également là que vous pouvez configurer, surveiller et analyser l’intégrité et les performances de Tableau Server.
- Un Agent s’exécute sur chacun des nœuds de votre cluster Tableau afin de surveiller leurs performances et leur activité. Le diagramme suivant illustre l’interaction entre un nœud nœud Tableau Server et le Serveur RMT.

![Un diagramme illustrant le flux de données d’un serveur principal vers un nœud.](/tableau/next/fr-fr/server/fr-fr/Img/rmt-data-flow.png)

## Autres articles de cette section