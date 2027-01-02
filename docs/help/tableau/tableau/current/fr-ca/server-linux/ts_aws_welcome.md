---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f71f3bdb69aab36f549608da8b79425d517a0a8ea1d8194a1a8fd076b6d96827
title: Installer Tableau Server sur Amazon Web Services
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d11fa9ef07cfc9d5b39c584d080bf234c58e52ad54e2dc5668838014e4219b46
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur Amazon Web Services

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Lorsque vous installez Tableau Server sur une machine virtuelle (VM) Amazon Web Services (AWS), vous disposez toujours des fonctionnalités avancées de Tableau Server dans un environnement local. L’exécution de Tableau Server sur une VM AWS est un excellent choix si vous souhaitez bénéficier de la flexibilité de l’évolutivité verticale et de l’évolutivité horizontale sans avoir à acheter et gérer un parc de serveurs coûteux. Par exemple, vous pouvez configurer Tableau Server pour la haute disponibilité, et l’intégrer avec toutes les applications professionnelles courantes (par exemple, Active Directory) sur lesquelles s’appuient de nombreuses entreprises.

Vous recherchez Tableau Server sur Windows? Consultez [Installer Tableau Server sur Amazon Web Services](https://help.tableau.com/current/server/fr-ca/ts_aws_welcome.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Tableau Server peut tirer parti de nombreux services AWS natifs :

- [Amazon CloudWatch :](https://aws.amazon.com/cloudwatch) surveille les composants de votre solution basée sur AWS.
- [Amazon Route53 :](https://aws.amazon.com/route53) service Web DNS pour la connexion des demandes utilisateur à votre infrastructure AWS.
- [AWS Certificate Manager :](https://aws.amazon.com/certificate-manager) vous aide à déployer les certificats SSL et TLS à utiliser avec AWS.
- [AWS CloudFormation :](https://aws.amazon.com/cloudformation) vous aide à créer et gérer des ressources AWS associées de manière contrôlée en utilisant des modèles prédéfinis.
- [Elastic Load Balancing :](https://aws.amazon.com/elasticloadbalancing) vous pouvez utiliser Elastic Load Balancing pour étendre des demandes Tableau sur plusieurs passerelles Tableau.

Vous pouvez aussi stocker les données que vous utilisez avec Tableau Server en utilisant n’importe laquelle des fonctionnalités AWS suivantes. Tableau fournit des [connecteurs](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#exampleconnections_overview.htm) de données natifs qui vous permettent de vous connecter aux données dans les sources de données AWS suivantes :

- [Amazon Athena :](https://help.tableau.com/current/pro/desktop/fr-ca/examples_amazonathena.htm) service de requête interactif que vous pouvez utiliser pour analyser des données dans Amazon S3 à l’aide de SQL.
- [Amazon Aurora pour MySQL](https://help.tableau.com/current/pro/desktop/fr-ca/examples_amazonaurora.htm) : Base de données haute performance compatible avec MySQL.
- [Amazon EMR Hadoop Hive :](https://help.tableau.com/current/pro/desktop/fr-ca/examples_amazonemr.htm) infrastructure gérée Hadoop permettant de traiter de grandes quantités de données.
- [Amazon Redshift :](https://help.tableau.com/current/pro/desktop/fr-ca/examples_amazonredshift.htm) solution d’entreposage de données pour le stockage et l’exploration de grandes quantités de données.
- Amazon Relational Database Service (Amazon RDS) : cette solution de base de données relationnelle prend en charges [Amazon Aurora pour MySQL](https://help.tableau.com/current/pro/desktop/fr-ca/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/fr-ca/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/fr-ca/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/fr-ca/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/fr-ca/examples_oracle.htm) et [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/fr-ca/examples_sqlserver.htm).
- Amazon Simple Storage Service (Amazon S3) : Solution de stockage dans le nuage.

## Autres articles de cette section