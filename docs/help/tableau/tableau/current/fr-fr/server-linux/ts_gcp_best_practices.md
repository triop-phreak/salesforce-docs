---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40e666a0ff8ae8f2397ae49b79c80265836f3cecc5d190d9370881a1970ba71a
title: Meilleures pratiques pour l’installation de Tableau Server sur Google Cloud Platform.
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df4dfc9fcd7800e5b451d8050dbb8bc523eff20baf357ef25fae8ec7a259ea50
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour l’installation de Tableau Server sur Google Cloud Platform.

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Les meilleures pratiques suivantes facilitent l’installation de Tableau Server dans le cloud.

- Lisez la section [Planification de votre déploiement](https://help.tableau.com/current/server-linux/fr-fr/plan.htm) de Tableau Server.
- Lisez la [Configuration requise pour Tableau Server sur Google Cloud Platform](https://help.tableau.com/current/server-linux/fr-fr/ts_gcp_prerequisites.htm).
- Lisez la [Liste de contrôle pour une sécurité renforcée](https://help.tableau.com/current/server-linux/fr-fr/security_harden.htm).
- Si vous découvrez le cloud, utilisez le [niveau Google Cloud Platform gratuit](https://cloud.google.com/free/) pour vous familiariser avec le cloud avant de déployer Tableau Server sur Google Cloud Platform.
- Lisez les [Bonnes pratiques pour les entreprises](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations) concernant Google Cloud Platform.
- Consultez la [topologie réseau](https://cloud.google.com/vpc/docs/vpc) sur Google Cloud Platform et apprenez comment s’organise son architecture.

## Limitation des coûts

Google Cloud Platform propose des services cloud avec un paiement à l’utilisation. Le coût est déterminé par les services que vous utilisez et la durée de leur utilisation. Chaque combinaison de types et de tailles d’instances a un coût différent. Pour plus d’informations sur les prix des services, consultez [Prix de Google Cloud Platform](https://cloud.google.com/pricing/). Vous pouvez obtenir une estimation de vos coûts totaux mensuels avec la [calculatrice Google Cloud Platform](https://cloud.google.com/products/calculator/). Vous pouvez aussi comparer l’option sur site et l’option dans le cloud à l’aide de la [calculatrice Google Cloud Platform du coût total d’acquisition](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators).

Pour vous aider à suivre et à contrôler les coûts d’utilisation mensuels, vous pouvez configurer des alertes de facturation pour Google Cloud Platform afin d’être averti lorsque vos frais Google Cloud Platform mensuels dépassent votre seuil de dépenses prédéfini. Pour plus d’informations, consultez [Configurer des budgets et des alertes](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) sur le site Web de Google.