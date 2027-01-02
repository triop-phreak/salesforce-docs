---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 301543c8717d448b0a283745a9a34557fbff11a701ba1b93bf2f30e510b58a65
title: Install Tableau Server on the Alibaba Cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server/en-gb/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df55a68d321dd46cc5636d6e797042314ac97dde8d27ddf062ddf42f67c69205
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Install Tableau Server on the Alibaba Cloud

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

When you install Tableau Server on an Alibaba Cloud Elastic Compute Service (ECS) instance, you still have the advanced capabilities of Tableau Server in a local environment. Running Tableau Server on an ECS instance is an excellent choice if you want the flexibility of scaling up and scaling out without having to purchase and maintain an expensive fleet of servers. For instance, you can configure Tableau Server to be highly available, and integrate with all the common enterprise applications (for example, Active Directory) that many organisations rely on.

Looking for Tableau Server on Linux? See [Install Tableau Server on the Alibaba Cloud](https://help.tableau.com/current/server-linux/en-gb/ts_alibaba_welcome.htm "Opens topic in a new browser tab").

You can store the data you use with Tableau Server in the following Alibaba databases:

- [Apsara DB RDS for Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): An on-demand database hosting service for Microsoft SQL Server.
- [Apsara DB RDS for MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): An on-demand database hosting service for MySQL.
- [Apsara DB RDS for PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): An on-demand database hosting service for PostgreSQL.

You can use the following native data [connectors](https://help.tableau.com/current/pro/desktop/en-gb/help.htm#exampleconnections_overview.htm) to connect to your data in the Alibaba Cloud:

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/en-gb/examples_sqlserver.htm): Connect to a Microsoft SQL Server database.
- [MySQL](https://help.tableau.com/current/pro/desktop/en-gb/examples_mysql.htm): Conntect to a MySQL database.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/en-gb/examples_postgresql.htm): Connect to a PostgreSQL database.
- [Other Databases (JDBC)](https://help.tableau.com/current/pro/desktop/en-gb/examples_otherdatabases_jdbc.htm): Conntect to a database using the Java Database Connectivity (JDBC) standard.
- [Other Databases (ODBC)](https://help.tableau.com/current/pro/desktop/en-gb/examples_otherdatabases.htm): Connect to a database using the Open Database Connectivity (ODBC) standard.

## Other articles in this section