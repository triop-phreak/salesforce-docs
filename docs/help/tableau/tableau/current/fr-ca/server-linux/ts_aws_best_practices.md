---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7653e9ecb126e971087c43d0d93e26f0a97bd68b2807c1caa7dd517f147240b0
title: Meilleures pratiques pour l’installation de Tableau Server sur Amazon Web Services
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66a57acc972554ab87b27bb630285c0b605947ea52029c6cb8bfeec100b303a5
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour l’installation de Tableau Server sur Amazon Web Services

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
- Lisez [Ce dont vous avez besoin avant de démarrer](https://help.tableau.com/current/server-linux/fr-ca/ts_aws_prerequisites.htm).
- Lisez la [Liste de contrôle pour une sécurité renforcée](https://help.tableau.com/current/server-linux/fr-ca/security_harden.htm).
- Si vous découvrez le nuage, utilisez le [niveau AWS gratuit](https://aws.amazon.com/free/) pour vous familiariser avec le nuage avant de déployer Tableau Server sur AWS.
- Lisez et analysez la [topologie réseau sur AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) et comment s’organise son architecture.
- Utilisez une [interface réseau élastique Amazon](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) pour fournir une adresse MAC statique pour votre instance Amazon EC2.

## Limitation des coûts

AWS propose des services de nuage avec un paiement à l’utilisation. Le coût est déterminé par les services que vous utilisez et la durée de leur utilisation. Chaque combinaison de types et de tailles d’instances a un coût différent. Pour plus d’informations sur les tarifs des services, consultez [Tarifs AWS](https://aws.amazon.com/pricing/) sur le site Web d’AWS. Vous pouvez obtenir une estimation de vos coûts mensuels avec la [calculatrice mensuelle simple pour AWS](http://calculator.s3.amazonaws.com/index.html) sur le site Web d’AWS. Vous pouvez également comparer le coût d’une installation locale à celui du nuage à l’aide des [calculatrices AWS du coût total d’acquisition](https://aws.amazon.com/tco-calculator/) sur le site Web d’AWS.

Pour vous aider à suivre et à contrôler les coûts d’utilisation mensuels, vous pouvez utiliser Amazon CloudWatch pour vous alerter lorsque vos frais AWS mensuels dépassent votre seuil de dépenses prédéfini. Pour plus d’informations, consultez [Surveiller vos estimations de coûts au moyen de CloudWatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) dans le _guide de l’utilisateur Amazon CloudWatch_ sur le site Web d’AWS.