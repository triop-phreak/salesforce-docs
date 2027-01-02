---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a4913c282939c13dc69728229df8c33cc0de6709c584b88d7bef7df4949d912
title: Meilleures pratiques pour l’installation de Tableau Server sur Amazon Web Services
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc6375ca22d6522acd638adb93bd83c5437c8a6a00a295eb8ed89e23a3516f2f
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour l’installation de Tableau Server sur Amazon Web Services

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
- Lisez [Ce dont vous avez besoin avant de démarrer](https://help.tableau.com/current/server-linux/fr-fr/ts_aws_prerequisites.htm).
- Lisez la [Liste de contrôle pour une sécurité renforcée](https://help.tableau.com/current/server-linux/fr-fr/security_harden.htm).
- Si vous découvrez le cloud, utilisez le [niveau AWS gratuit](https://aws.amazon.com/fr/free/?all-free-tier.sort-by=item.additionalFields.SortRank&all-free-tier.sort-order=asc&awsf.Free%20Tier%20Types=*all&awsf.Free%20Tier%20Categories=*all) pour vous familiariser avec le cloud avant de déployer Tableau Server sur AWS.
- Lisez et analysez la [topologie réseau sur AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) et comment s’organise son architecture.
- Utilisez une [interface réseau élastique Amazon](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) pour fournir une adresse MAC statique pour votre instance Amazon EC2.

## Limitation des coûts

AWS propose des services cloud avec un paiement à l’utilisation. Le coût est déterminé par les services que vous utilisez et la durée de leur utilisation. Chaque combinaison de types et de tailles d’instances a un coût différent. Pour plus d’informations sur les tarifs des services, voir [Tarifs AWS](https://aws.amazon.com/pricing/) sur le site Web d’AWS. Vous pouvez obtenir une estimation de vos coûts mensuels avec la [calculatrice mensuelle simple pour AWS](http://calculator.s3.amazonaws.com/index.html) sur le site Web d’AWS. Vous pouvez également comparer le coût d’une installation locale à celui du cloud à l’aide des [calculatrices AWS du coût total d’acquisition](https://aws.amazon.com/tco-calculator/) sur le site Web d’AWS.

Pour vous aider à suivre et à contrôler les coûts d’utilisation mensuels, vous pouvez utiliser Amazon CloudWatch pour vous alerter lorsque vos frais AWS mensuels dépassent votre seuil de dépenses prédéfini. Pour plus d’informations, voir [Surveiller vos estimations de coûts au moyen de CloudWatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) dans le guide de l’utilisateur Amazon CloudWatch sur le site Web d’AWS.