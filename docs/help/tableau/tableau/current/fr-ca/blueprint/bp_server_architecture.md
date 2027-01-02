---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 641169a91e780fac77bf4599114bd93b46caeb6a747060658d63957868416e9e
title: Architecture de la plateforme Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad3bcd5792f1c877452e5a6e21e162265852eb62f6b195de97d0dc87e3f9cde8
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Architecture de la plateforme Tableau

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Tableau Server fournit aux utilisateurs une plateforme analytique moderne et exhaustive. L’architecture de Tableau est flexible, ce qui vous permet d’exécuter la plateforme quasiment depuis tout emplacement. Vous pouvez installer Tableau Server sur site, dans votre nuage privé, dans votre centre de données ou encore sur Amazon EC2, Google Cloud Platform, MS Azure ou Alibaba Cloud. Tableau Server peut également être exécuté sur des plateformes de virtualisation.

Plusieurs processus de serveur fonctionnent ensemble pour fournir des services de différents niveaux. Pour découvrir l’enchaînement de ces processus, consultez la visualisation sur les [processus de Tableau Server](https://public.tableau.com/fr-ca/s/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) sur Tableau Public. Tableau Server s’intègre à de nombreux composants de votre infrastructure informatique. Il est donc important de comprendre comment fonctionne cette intégration. Pour en savoir plus sur les processus, consultez l’article sur les processus de Tableau Server ([Windows](https://help.tableau.com/current/server/fr-ca/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/processes.htm)). Pour en savoir plus sur les processus de Tableau Server tel qu’il est déployé dans l’architecture de référence pour un déploiement minimal de Tableau Server adapté à l’entreprise, consultez la partie 2 du Guide de déploiement de Tableau Server : [Partie 2 – Comprendre l’architecture de référence du déploiement de Tableau Server.](https://help.tableau.com/current/guides/enterprise-deployment/fr-ca/edg_part2.htm).

## Tableau Cloud

Tableau Cloud est un logiciel-service extensible conçu pour offrir des milliers de sites à des milliers d’utilisateurs répartis dans le monde entier dans un environnement partagé multilocataire. Grâce à la haute disponibilité offerte par un tel produit et à des meilleures pratiques d’architecture infonuagique, Tableau Cloud est une solution extrêmement fiable. Tableau Cloud prend en charge une architecture de données hybride composée d'un ensemble divers de réseaux, que ce soit sur site, dans un nuage privé ou dans un nuage public. Le schéma suivant synthétise un déploiement interne de Tableau Cloud :

![Un diagramme montre le chemin des requêtes de données des clients, via diverses bases de données et plateformes infonuagiques, vers un serveur Tableau Cloud.](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_tol_architecture.png)

Tableau permet de gérer une grande variété de sources de données, notamment SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query et des fichiers plats dans divers réseaux. Les connexions aux données d’un nuage public sont généralement directes. Pour les connexions privées, un ensemble de services Tableau Bridge permet d’interroger en direct les bases de données sur site ou dans un nuage privé virtuel, et de programmer des actualisations d’extraits.

Pour en savoir plus, consultez :

- [Document technique sur l’extensibilité de Tableau Cloud (en anglais)](https://www.tableau.com/fr-ca/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Connexions directes aux données dans le nuage](https://help.tableau.com/current/online/fr-ca/to_connect_live_sql.htm)
- [Prise en main de Tableau Bridge](https://help.tableau.com/current/online/fr-ca/qs_refresh_local_data.htm)
- [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_scale.htm)