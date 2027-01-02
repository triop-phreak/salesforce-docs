---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2942f64c2fdb964f75c83f7bd956492e897b15816e3310fbc0bede589ae77fbf
title: Topologie de Tableau Server sur Google Cloud Platform
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10f1c5cf5b8cbb1702974e9107e5220d935078c18bda063ff6bc9861786e47dc
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Topologie de Tableau Server sur Google Cloud Platform

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Lorsque vous déployez Tableau Server sur Google Cloud Platform, vous pouvez choisir le niveau et la profondeur d’intégration entre Tableau Desktop et Tableau Server sur vos machines virtuelles (VM) Google Compute Engine (GCE). Vous pouvez utiliser Tableau Desktop et sa fonction d’extraction de données depuis vos sources de données comme pont entre vos données et Tableau Server. Selon vos besoins, ou si vous avez déjà beaucoup de données sur Google Cloud Platform, vous pouvez choisir d’utiliser la gamme complète de services Google Cloud Platform en conjonction avec Tableau Server. Le diagramme suivant montre l’intégration de source de données avec Tableau Desktop et Tableau Server.

![Un diagramme du processus de transformation des données depuis les données brutes jusqu’à l’accès utilisateur via Tableau Desktop et une machine virtuelle basée sur le cloud.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tableau_cloud_topology.png)

Dans le diagramme suivant, toutes vos données sont hébergées sur Google Cloud Platform. Vous pouvez analyser à la fois les données structurées et non structurées gérées de manière sûre et évolutive. Vous ne pouvez utiliser que les données résidant sur Google Cloud Platform, les données non gérées résidant hors de Google Cloud Platform, ou une combinaison des deux. Cette flexibilité augmente considérablement la capacité de votre entreprise à prendre en charge les déplacements vers le cloud depuis des données locales, étant donné que les deux types de données sont prises en charge de manière égale.

![Un diagramme illustrant le processus de collecte, de stockage, d’analyse et de visualisation des données avec des données Google](/tableau/current/fr-fr/server-linux/fr-fr/Img/tableau_google_data_sources.png)