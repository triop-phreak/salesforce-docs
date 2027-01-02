---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee57cdb21bc42b362e0b3faedda97d034e3a66ca60a4f1f597e501b0831414e7
title: Architecture de la plate-forme Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96a6307eff6bf43c36739b354badd18c4a03ca094e39c94b1f9bb1fbf2af1c1e
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Architecture de la plate-forme Tableau

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Tableau Server fournit aux utilisateurs une plate-forme analytique moderne et exhaustive. L’architecture de Tableau est flexible, ce qui vous permet d’exécuter la plate-forme quasiment depuis tout emplacement. Vous pouvez installer Tableau Server sur site, dans votre data center ou cloud privé ou encore sur Amazon EC2, Google Cloud Platform, MS Azure et Alibaba Cloud. Tableau Server peut également être exécuté sur des plates-formes de virtualisation.

Plusieurs processus fonctionnent ensemble pour proposer des services à différents niveaux. Pour découvrir comment ces processus se complètent, consultez la visualisation sur les [processus de Tableau Server](https://public.tableau.com/fr-fr/s/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) dans Tableau Public. Tableau Server s'intègre à de nombreux composants de votre infrastructure IT. Il est donc important de comprendre comment fonctionne cette intégration. Pour en savoir plus sur les processus, consultez la rubrique Processus Tableau Server ([Windows](https://help.tableau.com/current/server/fr-fr/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/processes.htm)). Pour en savoir plus sur les processus Tableau Server déployés dans l'architecture de référence pour un déploiement minimal de Tableau Server adapté à l'entreprise, consultez le Guide de déploiement de Tableau Server : [Partie 2 - Comprendre l’architecture de référence du déploiement de Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/fr-fr/edg_part2.htm).

## Tableau Cloud

Tableau Cloud est un logiciel SaaS (Software-as-a-service) évolutif conçu pour proposer des centaines de sites à des milliers d'utilisateurs répartis dans le monde entier au sein d'un environnement partagé multi-locataire. Grâce à ses fonctionnalités hautement disponibles et à ses meilleures pratiques sur l'architecture cloud, Tableau Cloud est une solution extrêmement fiable. Tableau Cloud prend en charge une architecture de données hybride composée d'un ensemble divers de réseaux, que ce soit sur site, dans un cloud privé ou dans un cloud public. Le schéma suivant synthétise un déploiement interne de Tableau Cloud :

![Un diagramme illustre le chemin des demandes de données des clients, via diverses bases de données et plates-formes cloud, jusqu'à un serveur Tableau Cloud.](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_tol_architecture.png)

Tableau gère une grande variété de sources de données, notamment SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query ou encore des fichiers plats dans divers réseaux. Les connexions aux données d'un cloud public sont généralement directes. Pour les connexions privées, un pool de services Tableau Bridge permet d'interroger en direct les bases de données d'un cloud virtuel privé ou d'un réseau sur site et de planifier des actualisations d'extraits.

Pour en savoir plus, consultez les ressources suivantes :

- [Livre blanc sur la scalabilité de Tableau Cloud (en anglais)](https://www.tableau.com/fr-fr/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Connexions directes aux données d'un cloud](https://help.tableau.com/current/online/fr-fr/to_connect_live_sql.htm)
- [Prise en main de Tableau Bridge](https://help.tableau.com/current/online/fr-fr/qs_refresh_local_data.htm)
- [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm)