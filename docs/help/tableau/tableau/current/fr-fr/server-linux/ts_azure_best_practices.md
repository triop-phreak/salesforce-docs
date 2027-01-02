---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa9ba5f149eb32e2cceda5cdde24914051912e7ac98f1f3085c87ea7603c36b2
title: Meilleures pratiques d’installation de Tableau Server sur Microsoft Azure
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 401d43f7f4c8acc11110d021b75abbbe8f8c622c1fcc3114f4cb762fc2331b5d
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques d’installation de Tableau Server sur Microsoft Azure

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
- Lisez [Ce dont vous avez besoin avant de démarrer](https://help.tableau.com/current/server-linux/fr-fr/ts_azure_prerequisites.htm).
- Lisez la [Liste de contrôle pour une sécurité renforcée](https://help.tableau.com/current/server-linux/fr-fr/security_harden.htm).
- Si vous découvrez le cloud, utilisez le [niveau Azure gratuit](https://azure.microsoft.com/en-us/free/) pour vous familiariser avec le cloud avant de déployer Tableau Server sur Microsoft Azure.
- Consultez la [topologie réseau](https://docs.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/) sur Microsoft Azure et apprenez comment s’organise son architecture.

## Limitation des coûts

Microsoft Azure propose des services cloud avec un paiement à l’utilisation. Le coût est déterminé par les services que vous utilisez et la durée de leur utilisation. Chaque combinaison de types et de tailles d’instances a un coût différent. Pour plus d’informations sur les prix des services, consultez [Prix d’Azure](https://azure.microsoft.com/en-au/pricing/calculator/). Vous pouvez obtenir une estimation de vos coûts mensuels totaux avec la [calculatrice Microsoft Azure](https://azure.microsoft.com/en-au/pricing/calculator/). Vous pouvez également comparer le coût d’une installation locale à celui du cloud à l’aide de la [calculatrice Microsoft Azure du coût total d’acquisition](http://tco.microsoft.com/).

Pour vous aider à suivre et à contrôler les coûts d’utilisation mensuels, vous pouvez configurer des alertes de facturation pour Microsoft Azure afin d’être averti lorsque vos frais Microsoft Azure mensuels dépassent votre seuil de dépenses prédéfini. Pour plus d’informations, consultez [Configurer des alertes de facturation ou de crédit pour vos abonnements Microsoft Azure](https://docs.microsoft.com/en-us/azure/billing/billing-set-up-alerts) sur le site Web de Microsoft Azure.