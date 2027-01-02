---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93b65df2da175c56d8ff6d6790d6995f061628ad10e8c74b576df5b31532e4cc
title: Meilleures pratiques pour l’installation de Tableau Server sur Alibaba Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c725873d9902b12a4584ea4ac2b751576f101b7f1ef3a5b34d67f6b53054ba64
description: This feature is retired.
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour l’installation de Tableau Server sur Alibaba Cloud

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
- Lisez la [Configuration requise pour Tableau Server sur Alibaba Cloud](https://help.tableau.com/current/server-linux/fr-ca/ts_alibaba_prerequisites.htm).
- Lisez la [Liste de contrôle pour une sécurité renforcée](https://help.tableau.com/current/server-linux/fr-ca/security_harden.htm).
- Si vous découvrez le nuage, utilisez l’[essai gratuit Alibaba Cloud](https://www.alibabacloud.com/campaign/free-trial) pour vous familiariser avec le nuage avant de déployer Tableau Server sur Alibaba Cloud.
- Consultez la [topologie réseau](https://www.alibabacloud.com/help/doc-detail/34217.htm) sur Alibaba Cloud et apprenez comment s’organise son architecture.

## Limitation des coûts

Alibaba Cloud propose des services de nuage avec un paiement à l’utilisation. Le coût est déterminé par les services que vous utilisez et la durée de leur utilisation. Chaque combinaison de types et de tailles d’instances a un coût différent. Pour plus d’informations sur les prix des services, consultez [Prix d’Alibaba Cloud](https://www.alibabacloud.com/pricing). Vous pouvez obtenir une estimation de vos coûts mensuels totaux avec la [calculatrice de prix Alibaba Cloud](https://www.alibabacloud.com/pricing-calculator#/).

Pour vous aider à suivre et à contrôler les coûts d’utilisation en continu, vous pouvez configurer des alertes de facturation pour Alibaba Cloud afin d’être averti lorsque vos frais Alibaba Cloud mensuels dépassent votre seuil de dépenses prédéfini :

1. Dans la console Alibaba Cloud, cliquez sur Gestion de la facturation.
2. Sur la page Présentation du compte, à côté de Alerte mensuelle de dépenses, cliquez sur Paramètre.
3. Dans la boîte de dialogue Alerte de dépenses mensuelles, activez les alertes de dépenses mensuelles, saisissez le seuil de dépenses et définissez le destinataire du courriel qui doit être averti lorsque les dépenses atteignent le seuil que vous avez défini.
4. Cliquez sur Enregistrer.

Pour plus d’informations sur le suivi de vos dépenses, consultez [Comment voir les dépenses de l’instance](https://www.alibabacloud.com/help/doc-detail/106929.htm) sur le site Web d’Alibaba.