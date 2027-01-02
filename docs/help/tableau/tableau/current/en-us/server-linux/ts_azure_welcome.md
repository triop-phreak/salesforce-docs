---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db342373cc2cd029ad5d39a8f8169dcfbb5b292c1671ec60623f524edd63da2b
title: Install Tableau Server on Microsoft Azure
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cd5175d799e0f977f64ecffa0e57e6c4b34c9f0c5b5a0bd9e3334e7d1c2c661
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Install Tableau Server on Microsoft Azure

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

When you install Tableau Server on a Microsoft Azure virtual machine (VM), you still have the advanced capabilities of Tableau Server in a local environment. Running Tableau Server on a Microsoft Azure VM is an excellent choice if you want the flexibility of scaling up and scaling out without having to purchase and maintain an expensive fleet of servers. For instance, you can configure Tableau Server to be highly available, and integrate with all of the common enterprise applications (for example, Active Directory) that many organizations rely on.

Looking for Tableau Server on Windows? See [Install Tableau Server on Microsoft Azure](https://help.tableau.com/current/server/en-us/ts_azure_welcome.htm "Opens topic in a new browser tab").

Tableau Server can take advantage of many native Azure features:

- [Azure SQL Database](https://docs.microsoft.com/en-us/azure/sql-database/): Relational database-as-a-service that uses the Microsoft SQL Server Engine.
- [Azure Synapse Analytics](https://docs.microsoft.com/en-us/azure/sql-data-warehouse/): (formerly Azure SQL Data Warehouse) Massively parallel processing (MPP) cloud-based distributed database system.
- [Apache Spark on Azure HDInsight](https://docs.microsoft.com/en-us/azure/hdinsight/hdinsight-apache-spark-overview): Open-source parallel processing framework for big-data analytic applications.
- [Azure Active Directory](https://docs.microsoft.com/en-us/azure/active-directory/): Cloud-based directory and identity management service.

In addition, you can store the data you use with Tableau Server using any of the following Microsoft features. Tableau provides native data [connectors](https://help.tableau.com/current/pro/desktop/en-us/help.htm#exampleconnections_overview.htm) that enable you to connect to data in the following Microsoft data sources:

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/en-us/examples_azure_sql_dw.htm): Cloud data warehouse for enterprises.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/en-us/examples_excel.htm): Spreadsheet included in Microsoft Office.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/en-us/examples_sqlserver.htm): Relational database management system that uses structured query language (SQL).

## Other articles in this section