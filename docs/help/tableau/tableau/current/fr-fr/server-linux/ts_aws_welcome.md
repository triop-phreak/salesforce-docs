---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd256428e1b973e52a85186ec9577507566eb4a2063b7ee97b3fab14dcb3644f
title: Installer Tableau Server sur Amazon Web Services
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c5098546f3bb9bfbaccd50971b9800bd0ae941a8652bf0e750fd001acbbb0dc
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur Amazon Web Services

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Lorsque vous installez Tableau Server sur une machine virtuelle (VM) Amazon Web Services (AWS), vous disposez toujours des fonctionnalités avancées de Tableau Server dans un environnement local. L’exécution de Tableau Server sur une VM AWS est un excellent choix si vous souhaitez bénéficier de la flexibilité de l’évolutivité verticale et de l’évolutivité horizontale sans avoir à acheter et gérer un parc de serveurs coûteux. Par exemple, vous pouvez configurer Tableau Server pour la haute disponibilité, et l’intégrer avec toutes les applications professionnelles courantes (par exemple, Active Directory) sur lesquelles s’appuient de nombreuses entreprises.

Vous recherchez Tableau Server sur Windows ? Consultez [Installer Tableau Server sur Amazon Web Services](https://help.tableau.com/current/server/fr-fr/ts_aws_welcome.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Tableau Server peut tirer parti de nombreux services AWS natifs:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch) : surveille les composants de votre solution basée sur AWS.
- [Amazon Route53](https://aws.amazon.com/route53) : service Web DNS pour la connexion des demandes utilisateur à votre infrastructure AWS.
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager) : vous aide à déployer les certificats SSL et TLS à utiliser avec AWS.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation) : vous aide à créer et gérer des ressources AWS associées de manière contrôlée en utilisant des modèles prédéfinis.
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing) : vous pouvez utiliser Elastic Load Balancing pour étendre des demandes Tableau sur plusieurs passerelles Tableau.

Vous pouvez aussi stocker les données que vous utilisez avec Tableau Server en utilisant n’importe laquelle des fonctionnalités AWS suivantes. Tableau fournit des [connecteurs](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#exampleconnections_overview.htm) de données natifs qui vous permettent de vous connecter aux données dans les sources de données AWS suivantes :

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/fr-fr/examples_amazonathena.htm) : service de requête interactif que vous pouvez utiliser pour analyser des données dans Amazon S3 à l’aide de SQL.
- [Amazon Aurora pour MySQL](https://help.tableau.com/current/pro/desktop/fr-fr/examples_amazonaurora.htm): Base de données haute performance compatible avec MySQL.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/fr-fr/examples_amazonemr.htm) : infrastructure gérée Hadoop permettant de traiter de grandes quantités de données.
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/fr-fr/examples_amazonredshift.htm) : solution d’entreposage de données pour le stockage et l’exploration de grandes quantités de données.
- Amazon Relational Database Service (Amazon RDS) : cette solution de base de données relationnelle prend en charges [Amazon Aurora pour MySQL](https://help.tableau.com/current/pro/desktop/fr-fr/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/fr-fr/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/fr-fr/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/fr-fr/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/fr-fr/examples_oracle.htm) et [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/fr-fr/examples_sqlserver.htm).
- Amazon Simple Storage Service (Amazon S3) : solution de stockage basée sur le cloud.

## Autres articles de cette section