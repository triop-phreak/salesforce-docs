---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b325bdf56d5449e5ac7c9b0ce606909543fb2eb1d45c9df8de01c536757aff2
title: Installer Tableau Server sur Alibaba Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9de1bf9ac65567f47891db4f6cb9c94a525fe0db195007431acc39b11611c30
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur Alibaba Cloud

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Lorsque vous installez Tableau Server sur une instance Alibaba Cloud Elastic Compute Service (ECS), vous disposez toujours des fonctionnalités avancées de Tableau Server dans un environnement local. L’exécution de Tableau Server sur une instance ECS est un excellent choix si vous souhaitez bénéficier de la flexibilité de l’évolutivité verticale et de l’évolutivité horizontale sans avoir à acheter et gérer un parc de serveurs coûteux. Par exemple, vous pouvez configurer Tableau Server pour la haute disponibilité, et l’intégrer avec toutes les applications professionnelles courantes (par exemple, Active Directory) sur lesquelles s’appuient de nombreuses entreprises.

Vous recherchez Tableau Server sur Windows? Consultez [Installer Tableau Server sur Alibaba Cloud](https://help.tableau.com/current/server/fr-ca/ts_alibaba_welcome.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Vous pouvez aussi stocker les données que vous utilisez avec Tableau Server dans les bases de données Alibaba suivantes :

- [Apsara DB RDS pour Microsoft SQL Server :](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server) Un service d’hébergement de base de données sur demande pour Microsoft SQL Server.
- [Apsara DB RDS pour MySQL :](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql) Un service d’hébergement de bases de données sur demande pour MySQL.
- [Apsara DB RDS pour PostgreSQL :](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql) Un service d’hébergement de bases de données sur demande pour PostgreSQL.

Vous pouvez utiliser les [connecteurs](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#exampleconnections_overview.htm) de données natifs suivants pour vous connecter à vos données dans Alibaba Cloud :

- [Microsoft SQL Server :](https://help.tableau.com/current/pro/desktop/fr-ca/examples_sqlserver.htm) Connectez-vous à une base de données Microsoft SQL Server.
- [MySQL :](https://help.tableau.com/current/pro/desktop/fr-ca/examples_mysql.htm) Connectez-vous à une base de données MySQL.
- [PostgreSQL :](https://help.tableau.com/current/pro/desktop/fr-ca/examples_postgresql.htm) Connectez-vous à une base de données PostgreSQL.
- [Autres bases de données (JDBC)](https://help.tableau.com/current/pro/desktop/fr-ca/examples_otherdatabases_jdbc.htm) : Connectez-vous à une base de données en utilisant la norme Java Database Connectivity (JDBC).
- [Autres bases de données (ODBC)](https://help.tableau.com/current/pro/desktop/fr-ca/examples_otherdatabases.htm) : Connectez-vous à une base de données en utilisant la norme Open Database Connectivity (ODBC).

## Autres articles de cette section