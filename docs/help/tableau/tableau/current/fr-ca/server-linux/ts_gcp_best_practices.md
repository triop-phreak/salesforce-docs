---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e4a01a02687599ad9f72fda13cafd404df69ecc52ab19a15ec3ba11598b2b2e
title: Meilleures pratiques pour l’installation de Tableau Server sur Google Cloud Platform.
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b0de70ce4c0082d11e3d2b8ee29a1a0e6b8a601e8beb62583b713c37fb61dfc
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour l’installation de Tableau Server sur Google Cloud Platform.

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Les meilleures pratiques suivantes facilitent l’installation de Tableau Server dans le nuage.

- Lisez la section [Planification de votre déploiement](https://help.tableau.com/current/server-linux/fr-ca/plan.htm) de Tableau Server.
- Lisez la [Configuration requise pour Tableau Server sur Google Cloud Platform](https://help.tableau.com/current/server-linux/fr-ca/ts_gcp_prerequisites.htm).
- Lisez la [Liste de contrôle pour une sécurité renforcée](https://help.tableau.com/current/server-linux/fr-ca/security_harden.htm).
- Si vous découvrez le nuage, utilisez le [niveau Google Cloud Platform gratuit](https://cloud.google.com/free/) pour vous familiariser avec le nuage avant de déployer Tableau Server sur Google Cloud Platform.
- Lisez les [Bonnes pratiques pour les entreprises](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations) concernant Google Cloud Platform.
- Consultez la [topologie réseau](https://cloud.google.com/vpc/docs/vpc) sur Google Cloud Platform et apprenez comment s’organise son architecture.

## Limitation des coûts

Google Cloud Platform propose des services en nuage avec un paiement à l’utilisation. Le coût est déterminé par les services que vous utilisez et la durée de leur utilisation. Chaque combinaison de types et de tailles d’instances a un coût différent. Pour plus d’informations sur les prix des services, consultez [Prix de Google Cloud Platform](https://cloud.google.com/pricing/). Vous pouvez obtenir une estimation de vos coûts totaux mensuels avec la [calculatrice Google Cloud Platform](https://cloud.google.com/products/calculator/). Vous pouvez aussi comparer l’option sur site et l’option dans le nuage à l’aide de la [calculatrice Google Cloud Platform du coût total d’acquisition](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators).

Pour vous aider à suivre et à contrôler les coûts d’utilisation mensuels, vous pouvez configurer des alertes de facturation pour Google Cloud Platform afin d’être averti lorsque vos frais Google Cloud Platform mensuels dépassent votre seuil de dépenses prédéfini. Pour plus d’informations, consultez [Configurer des budgets et des alertes](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) sur le site Web de Google.