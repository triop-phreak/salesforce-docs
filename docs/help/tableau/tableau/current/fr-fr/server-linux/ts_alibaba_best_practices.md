---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e560e6266361ba9ac1e466683d8a60e5b16c629d7cd3d37df96eb9c55d53cf5
title: Meilleures pratiques pour l’installation de Tableau Server sur Alibaba Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29716a13a6653ed89954134191d152f8393a0ff4cc4e1ac4356485db214753b1
description: This feature is retired.
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour l’installation de Tableau Server sur Alibaba Cloud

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
- Lisez la [Configuration requise pour Tableau Server sur Alibaba Cloud](https://help.tableau.com/current/server-linux/fr-fr/ts_alibaba_prerequisites.htm).
- Lisez la [Liste de contrôle pour une sécurité renforcée](https://help.tableau.com/current/server-linux/fr-fr/security_harden.htm).
- Si vous découvrez le cloud, utilisez le [essai gratuit Alibaba Cloud](https://www.alibabacloud.com/campaign/free-trial) pour vous familiariser avec le cloud avant de déployer Tableau Server sur Alibaba Cloud.
- Consultez la [topologie réseau](https://www.alibabacloud.com/help/doc-detail/34217.htm) sur Alibaba Cloud et apprenez comment s’organise son architecture.

## Limitation des coûts

Alibaba Cloud propose des services de cloud avec un paiement à l’utilisation. Le coût est déterminé par les services que vous utilisez et la durée de leur utilisation. Chaque combinaison de types et de tailles d’instances a un coût différent. Pour plus d’informations sur les prix des services, consultez [Prix d’Alibaba Cloud](https://www.alibabacloud.com/pricing). Vous pouvez obtenir une estimation de vos coûts mensuels totaux avec la [calculatrice de prix Alibaba Cloud](https://www.alibabacloud.com/pricing-calculator#/).

Pour vous aider à suivre et à contrôler les coûts d’utilisation en continu, vous pouvez configurer des alertes de facturation pour Alibaba Cloud afin d’être averti lorsque vos frais Alibaba Cloud mensuels dépassent votre seuil de dépenses prédéfini :

1. Dans la console Alibaba Cloud, cliquez sur Gestion de la facturation.
2. Sur la page Présentation du compte, à côté de Alerte mensuelle de dépenses, cliquez sur Paramètre.
3. Dans la boîte de dialogue Alerte de dépenses mensuelles, activez les alertes de dépenses mensuelles, saisissez le seuil de dépenses et définissez le destinataire de l’e-mail qui doit être averti lorsque les dépenses atteignent le seuil que vous avez défini.
4. Cliquez sur Enregistrer.

Pour plus d’informations sur le suivi de vos dépenses, voir [Comment voir les dépenses de l’instance](https://www.alibabacloud.com/help/doc-detail/106929.htm) sur le site Web d’Alibaba.