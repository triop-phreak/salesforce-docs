---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee5ac667efd20e3bd00ff35611a55e6791233ef002fad0a18c29378bc6bd486e
title: Installer Tableau Server sur Alibaba Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6244024de4f632dd1292bf389e891258aaf9dcf2416dbc30efc452da19b9259a
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur Alibaba Cloud

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Lorsque vous installez Tableau Server sur une instance Alibaba Cloud Elastic Compute Service (ECS), vous disposez toujours des fonctionnalités avancées de Tableau Server dans un environnement local. L’exécution de Tableau Server sur une instance ECS est un excellent choix si vous souhaitez bénéficier de la flexibilité de l’évolutivité verticale et de l’évolutivité horizontale sans avoir à acheter et gérer un parc de serveurs coûteux. Par exemple, vous pouvez configurer Tableau Server pour la haute disponibilité, et l’intégrer avec toutes les applications professionnelles courantes (par exemple, Active Directory) sur lesquelles s’appuient de nombreuses entreprises.

Vous recherchez Tableau Server sur Windows ? Consultez [Installer Tableau Server sur Alibaba Cloud](https://help.tableau.com/current/server/fr-fr/ts_alibaba_welcome.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Vous pouvez aussi stocker les données que vous utilisez avec Tableau Server dans les bases de données Alibaba suivantes :

- [Apsara DB RDS pour Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server) : Un service d’hébergement de base de données à la demande pour Microsoft SQL Server.
- [Apsara DB RDS pour MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql) : Un service d’hébergement de bases de données à la demande pour MySQL.
- [Apsara DB RDS pour PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql) : Un service d’hébergement de bases de données à la demande pour PostgreSQL.

Vous pouvez utiliser les [connecteurs](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#exampleconnections_overview.htm) de données natifs suivants pour vous connecter à vos données dans Alibaba Cloud :

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/fr-fr/examples_sqlserver.htm) : Connectez-vous à une base de données Microsoft SQL Server.
- [MySQL](https://help.tableau.com/current/pro/desktop/fr-fr/examples_mysql.htm) : Connectez-vous à une base de données MySQL.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/fr-fr/examples_postgresql.htm) : Connectez-vous à une base de données PostgreSQL.
- [Autres bases de données (JDBC)](https://help.tableau.com/current/pro/desktop/fr-fr/examples_otherdatabases_jdbc.htm) : Connectez-vous à une base de données en utilisant la norme Java Database Connectivity (JDBC).
- [Autres bases de données (ODBC)](https://help.tableau.com/current/pro/desktop/fr-fr/examples_otherdatabases.htm) : Connectez-vous à une base de données en utilisant la norme Open Database Connectivity (ODBC).

## Autres articles de cette section