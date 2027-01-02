---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0f64a66b0921d5bfb74e1c084c8500668b656b4d85e8d91b579951b64976faf
title: Déploiement de Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b5390b790c5153af251b90ea7ba54d07826243a4604ce5e5567c011ff8be2df
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[Passer au contenu principal](#main-content)

# Déploiement de Tableau

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Les données et l'analytique sont désormais une priorité. Et l'on peut dire que cela arrive à point nommé. Quelle que soit sa taille, votre entreprise collecte d'ores et déjà des données, et en analyse très probablement une partie pour résoudre des problématiques métier, générer un avantage concurrentiel et booster sa transformation. Or, on assiste à une véritable explosion des données d'entreprise, des technologies de base de données et de la demande en matière de compétences analytiques. Aujourd'hui, les entreprises IT les plus efficaces se focalisent sur la facilitation du libre-service. Pour cela, elles déploient et administrent Tableau à grande échelle, tout en organisant, gérant et unifiant des sources de données disparates, que leurs utilisateurs métier et experts peuvent exploiter pour créer du contenu.

Tableau n'impose pas d'architecture, mais vous donne le choix et la flexibilité de mettre en place celle qui convient à vos besoins. Tableau Server et Tableau Cloud s'appuient sur votre technologie existante et s'intègrent à votre infrastructure IT pour fournir une plate-forme analytique moderne en libre-service à vos collaborateurs. Grâce à des options d'installation sur site, dans le cloud ou en solution hébergée, Tableau s'adapte à toutes vos exigences. Voici un comparatif des trois types d'installation

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>Type</td><td>Avantages</td><td>Inconvénients</td></tr></thead><tbody><tr><td>Tableau&nbsp;Server - Sur site</td><td><p>Contrôle total du matériel et du logiciel</p><p>L'infrastructure et les données restent derrière votre pare-feu</p></td><td><p>Vous devez dédier des administrateurs pour gérer les aspects matériels et logiciels</p><p>Infrastructure supplémentaire nécessaire pour un accès hors réseau (mobile, externe)</p></td></tr><tr><td>Tableau Server - Cloud public (IaaS)</td><td><p>Contrôle total du logiciel sur du matériel géré</p><p>L'infrastructure et les données sont au même endroit (migration vers le cloud)</p><p>Possibilité d'augmenter ou de réduire les ressources matérielles selon les besoins</p></td><td><p>Vous devez dédier des administrateurs pour gérer les aspects logiciels</p><p>Infrastructure supplémentaire nécessaire pour un accès hors réseau (mobile, externe)</p></td></tr><tr><td>Tableau&nbsp;Cloud (SaaS)</td><td><p>Solution entièrement hébergée (matériel, mises à niveau logicielles)</p><p>Déploiement rapide</p><p>Facilité d'accès pour le public externe</p></td><td><p>Site unique dans un environnement multilocataire</p><p>Cubes non pris en charge</p><p>Pas d'accès en invité</p></td></tr></tbody></table>

Au cours de la phase de découverte, l'IT a utilisé [Enquête Tableau sur l'architecture de l'entreprise](https://help.tableau.com/current/blueprint/fr-fr/bp_enterprise_architecture.htm) afin de réaliser l'enquête sur l'architecture de l'entreprise pour le type de déploiement concerné et collecter des informations auprès des services et équipes de votre entreprise dans le cadre de l'[Enquête données et analytique de Tableau](https://help.tableau.com/current/blueprint/fr-fr/bp_data_analytics_survey.htm). L'enquête sur l'architecture de l'entreprise vous permet d'identifier les normes et processus d'entreprise applicables à la technologie et aux plates-formes que vous allez intégrer à Tableau.

En fonction des rôles et responsabilités, Tableau Server doit être installé par un administrateur système et par l'administrateur de Tableau Server désigné, en coordination avec les rôles IT pertinents. Tableau Cloud s'intègre aux technologies existantes. Il suffit donc de définir les réglages de site. L'enquête données et analytique, destinée aux équipes métier, identifie les cas d'utilisation des données, l'ampleur de l'audience et les utilisateurs, pour déterminer leur priorité. Les informations collectées dans le cadre de ces deux enquêtes vous permettent de planifier votre stratégie de déploiement, dont le dimensionnement, l'installation et la configuration de Tableau Server ou l'intégration et la configuration de Tableau Cloud. En plus d'installer Tableau Server ou de configurer Tableau Cloud, les administrateurs doivent également planifier, le cas échéant, l'installation du logiciel client de Tableau Prep Builder, Tableau Desktop, Tableau Mobile et Tableau Bridge pour Tableau Cloud.

Ce document présente les meilleures pratiques pour l'intégration système et le déploiement. Il vous permet de planifier la stratégie de votre déploiement. Avant d'effectuer l'installation de Tableau Server, consultez les rubriques Planification ([Windows](https://help.tableau.com/current/server/fr-fr/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/plan.htm)) et Configurations de base ([Windows](https://help.tableau.com/current/server/fr-fr/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/server_baseline_config.htm)). Pour accéder à la documentation complète, consultez la rubrique Démarrer avec Tableau Server ([Windows](https://help.tableau.com/current/server/fr-fr/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/get_started_server.htm)). Il est également conseillé aux administrateurs IT des entreprises de consulter le [Guide de déploiement de Tableau Server en entreprise](https://help.tableau.com/current/guides/enterprise-deployment/fr-fr/edg_intro.htm). Il inclut des conseils de déploiement pour des scénarios d'entreprise dans le contexte d'une architecture de référence. L'architecture de référence reflète les déploiements en entreprise standard. Nous avons testé l'architecture de référence pour vérifier la conformité avec les benchmarks de sécurité, d'évolutivité et de performance conformes aux meilleures pratiques de l'industrie.

Pour la configuration et l'administration de site Tableau Cloud, consultez la rubrique [Administrer un site](https://help.tableau.com/current/online/fr-fr/to_site_startup.htm).

## Autres articles de cette section