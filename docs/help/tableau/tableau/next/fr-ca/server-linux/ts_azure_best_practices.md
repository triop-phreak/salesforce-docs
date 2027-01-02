---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 978ee65b8cedf6c805d67985505689c55a62e6d0954af5a430ad428fbb29e1dd
title: Meilleures pratiques d’installation de Tableau Server sur Microsoft Azure
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3c5eb3784a16f4364fc6dae88bb570980d55ddb2a36e52fe7f664bb140fa339
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques d’installation de Tableau Server sur Microsoft Azure

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Les meilleures pratiques suivantes facilitent l’installation de Tableau Server dans le nuage.

- Lisez la section [Planification de votre déploiement](https://help.tableau.com/v0.0/server-linux/fr-ca/plan.htm) de Tableau Server.
- Lisez [Ce dont vous avez besoin avant de démarrer](https://help.tableau.com/v0.0/server-linux/fr-ca/ts_azure_prerequisites.htm).
- Lisez la [Liste de contrôle pour une sécurité renforcée](https://help.tableau.com/v0.0/server-linux/fr-ca/security_harden.htm).
- Si vous découvrez le nuage, utilisez le [niveau Azure gratuit](https://azure.microsoft.com/fr-ca/free/) pour vous familiariser avec le nuage avant de déployer Tableau Server sur Microsoft Azure.
- Consultez la [topologie réseau](https://docs.microsoft.com/fr-ca/azure/architecture/reference-architectures/hybrid-networking/) sur Microsoft Azure et apprenez comment s’organise son architecture.

## Limitation des coûts

Microsoft Azure propose des services en nuage avec un paiement à l’utilisation. Le coût est déterminé par les services que vous utilisez et la durée de leur utilisation. Chaque combinaison de types et de tailles d’instances a un coût différent. Pour plus d’informations sur les prix des services, consultez [Prix d’Azure](https://azure.microsoft.com/en-au/pricing/calculator/). Vous pouvez obtenir une estimation de vos coûts mensuels totaux avec la [calculatrice Microsoft Azure](https://azure.microsoft.com/en-au/pricing/calculator/). Vous pouvez également comparer le coût d’une installation sur site à celui d’une installation dans le nuage à l’aide de la [calculatrice Microsoft Azure du coût total d’acquisition](http://tco.microsoft.com/).

Pour vous aider à suivre et à contrôler les coûts d’utilisation mensuels, vous pouvez configurer des alertes de facturation pour Microsoft Azure afin d’être averti lorsque vos frais Microsoft Azure mensuels dépassent votre seuil de dépenses prédéfini. Pour plus d’informations, consultez [Configurer des alertes de facturation ou de crédit pour vos abonnements Microsoft Azure](https://docs.microsoft.com/fr-ca/azure/billing/billing-set-up-alerts) sur le site Web de Microsoft Azure.