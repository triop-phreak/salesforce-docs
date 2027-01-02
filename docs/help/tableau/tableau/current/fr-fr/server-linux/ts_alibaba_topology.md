---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c4905e192b7108dabd6abcb06e066e7de8b2aac4f3976eb159999fc500478ce
title: Topologie de Tableau Server sur Alibaba Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_alibaba_topology.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_alibaba_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f14e54f1c99f0e7098d35ec08f3f4c545bcc5ddd6fa0e4a600debf005a55f51d
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Topologie de Tableau Server sur Alibaba Cloud

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Lorsque vous déployez Tableau Server sur Alibaba Cloud, vous pouvez choisir le niveau et la profondeur d’intégration entre Tableau Desktop et Tableau Server sur votre instance Alibaba Cloud Elastic Compute Service (ECS). Vous pouvez utiliser Tableau Desktop et sa fonction d’extraction de données depuis vos sources de données comme pont entre vos données et Tableau Server. Selon vos besoins, ou si vous avez déjà beaucoup de données sur Alibaba Cloud, vous pouvez choisir d’utiliser la gamme complète de services Alibaba Cloud en conjonction avec Tableau Server. Le diagramme suivant montre l’intégration de source de données avec Tableau Desktop et Tableau Server.

![Un diagramme du processus de transformation des données depuis les données brutes jusqu’à l’accès utilisateur via Tableau Desktop et une machine virtuelle basée sur le cloud.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tableau_cloud_topology.png)

Dans le diagramme suivant, toutes vos données sont hébergées sur Alibaba Cloud. Vous pouvez analyser à la fois les données structurées et non structurées gérées de manière sûre et évolutive. Vous ne pouvez utiliser que les données résidant sur Alibaba Cloud, les données non gérées résidant hors d’Alibaba Cloud, ou une combinaison des deux. Cette flexibilité augmente considérablement la capacité de votre entreprise à prendre en charge les déplacements vers le cloud depuis des données locales, étant donné que les deux types de données sont prises en charge de manière égale.

![Un diagramme illustrant le processus de collecte, de stockage, d’analyse et de visualisation des données avec des données Alibaba Cloud.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tableau_alibaba_data_sources.png)