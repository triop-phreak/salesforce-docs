---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edcecd5979f0460e96a51163c3c2d2eacf80262acf7849d8b7dacbcbf9e196c7
title: Tableau Server sur la topologie Microsoft Azure
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/ts_azure_topology.md
canonical_url: https://help.tableau.com/current/server/fr-ca/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc46c3a7978dea82e21a44fe97238e4981bb9d38e25abfdc00575aa879d47a2b
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Tableau Server sur la topologie Microsoft Azure

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le et la section [Déployer](https://help.tableau.com/current/server/fr-ca/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Lorsque vous déployez Tableau Server sur Microsoft Azure, vous pouvez choisir le niveau et la profondeur d’intégration entre Tableau Desktop et Tableau Server sur vos machines virtuelles (VM) Microsoft Azure. Vous pouvez utiliser Tableau Desktop et sa fonction d’extraction de données depuis vos sources de données comme pont entre vos données et Tableau Server. Selon vos besoins, ou si vous avez déjà beaucoup de données sur Microsoft Azure, vous pouvez choisir d’utiliser la gamme complète de services Microsoft Azure en conjonction avec Tableau Server. Le diagramme suivant montre l’intégration de source de données avec Tableau Desktop et Tableau Server.

![Un diagramme du processus de transformation des données brutes en données accessibles par l’utilisateur via Tableau Desktop et une machine virtuelle dans le nuage.](/tableau/current/fr-ca/server/fr-ca/Img/tableau_cloud_topology.png)

Dans le diagramme suivant, toutes vos données sont hébergées sur Microsoft Azure. Vous pouvez analyser à la fois les données structurées et non structurées gérées de manière sûre et évolutive. Vous ne pouvez utiliser que les données résidant sur Microsoft Azure, les données non gérées résidant hors de Microsoft Azure, ou une combinaison des deux. Cette flexibilité augmente considérablement la capacité de votre entreprise à prendre en charge les déplacements vers le nuage depuis des données sur site, étant donné que les deux types de données sont pris en charge de manière égale.

![Un diagramme montrant le processus de collecte, de stockage, d’analyse et de visualisation des données provenant d’Azure.](/tableau/current/fr-ca/server/fr-ca/Img/tableau_azure_data_sources.png)