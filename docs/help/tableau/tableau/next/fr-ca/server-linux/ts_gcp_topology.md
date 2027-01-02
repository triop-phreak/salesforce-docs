---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ea5dca1d2e1a2ada63d3a915407cfcf05c0e75b4a8a54bffa1e52f6295a6966
title: Topologie de Tableau Server sur Google Cloud Platform
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85bd12bdabc7847422cbbf1f541eff377b953a4bf2c1bbbd68f0c06243df90ba
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Topologie de Tableau Server sur Google Cloud Platform

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Lorsque vous déployez Tableau Server sur Google Cloud Platform, vous pouvez choisir le niveau et la profondeur d’intégration entre Tableau Desktop et Tableau Server sur vos machines virtuelles (VM) Google Compute Engine (GCE). Vous pouvez utiliser Tableau Desktop et sa fonction d’extraction de données depuis vos sources de données comme pont entre vos données et Tableau Server. Selon vos besoins, ou si vous avez déjà beaucoup de données sur Google Cloud Platform, vous pouvez choisir d’utiliser la gamme complète de services Google Cloud Platform en conjonction avec Tableau Server. Le diagramme suivant montre l’intégration de source de données avec Tableau Desktop et Tableau Server.

![Un diagramme du processus de transformation des données brutes en données accessibles par l’utilisateur via Tableau Desktop et une machine virtuelle dans le nuage.](/tableau/next/fr-ca/server-linux/fr-ca/Img/tableau_cloud_topology.png)

Dans le diagramme suivant, toutes vos données sont hébergées sur Google Cloud Platform. Vous pouvez analyser à la fois les données structurées et non structurées gérées de manière sûre et évolutive. Vous ne pouvez utiliser que les données résidant sur Google Cloud Platform, les données non gérées résidant hors de Google Cloud Platform, ou une combinaison des deux. Cette flexibilité augmente considérablement la capacité de votre entreprise à prendre en charge les déplacements vers le nuage depuis des données sur site, étant donné que les deux types de données sont pris en charge de manière égale.

![Un diagramme montrant le processus de collecte, de stockage, d’analyse et de visualisation des données provenant de Google](/tableau/next/fr-ca/server-linux/fr-ca/Img/tableau_google_data_sources.png)