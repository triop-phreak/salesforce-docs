---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 724f0ccab257935142e32dc37e1a322317943f39793c027607a073b24fb843df
title: Tableau Server sur la topologie AWS
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_aws_topology.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b542871794730ad177107b13804da82175d6c0e414299adf56c2789b1acb7692
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Tableau Server sur la topologie AWS

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Lorsque vous déployez Tableau Server sur AWS, vous pouvez choisir le niveau et la profondeur d’intégration entre Tableau Desktop et Tableau Server sur votre ou vos instances Amazon EC2. Vous pouvez utiliser Tableau Desktop et sa fonction d’extraction de données depuis vos sources de données comme pont entre vos données et Tableau Server. Selon vos besoins, ou si vous avez déjà beaucoup de données dans le nuage AWS, vous pouvez choisir d’utiliser la gamme complète de services AWS en conjonction avec Tableau Server. Le diagramme suivant montre l’intégration de source de données avec Tableau Desktop et Tableau Server.

![Un diagramme du processus de transformation des données brutes en données accessibles par l’utilisateur via Tableau Desktop et une machine virtuelle dans le nuage.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tableau_cloud_topology.png)

Dans le diagramme suivant, toutes vos données sont hébergées sur AWS. Vous pouvez analyser à la fois les données structurées et non structurées gérées de manière sûre et évolutive. Vous ne pouvez utiliser que les données résidant sur AWS, les données non gérées résidant hors d’AWS, ou une combinaison des deux. Cette flexibilité augmente considérablement la capacité de votre entreprise à prendre en charge les déplacements vers le nuage depuis des données sur site, étant donné que les deux types de données sont pris en charge de manière égale.

![Un diagramme montrant le processus de collecte, de stockage, d’analyse et de visualisation des données provenant d’AWS.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tableau_aws_data_sources.png)