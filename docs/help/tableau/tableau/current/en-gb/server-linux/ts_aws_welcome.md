---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e90b842a5961b5cbe63d30b798294ee29fe1bc97b0ba1d40ec947a1575f3796f
title: Install Tableau Server on Amazon Web Services
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf59bb22e48ca001ab1b21502087bd60a1e649047befd298e10ac391db581e3d
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Install Tableau Server on Amazon Web Services

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

When you install Tableau Server on an Amazon Web Services (AWS) virtual machine (VM), you still have the advanced capabilities of Tableau Server in a local environment. Running Tableau Server on an AWS VM is an excellent choice if you want the flexibility of scaling up and scaling out without having to purchase and maintain an expensive fleet of servers. For instance, you can configure Tableau Server to be highly available, and integrate with all the common enterprise applications (for example, Active Directory) that many organisations rely on.

Looking for Tableau Server on Windows? See [Install Tableau Server on Amazon Web Services](https://help.tableau.com/current/server/en-gb/ts_aws_welcome.htm "Opens topic in a new browser tab").

Tableau Server can take advantage of many native AWS services:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): Monitors the components of your AWS-based soluton.
- [Amazon Route53](https://aws.amazon.com/route53): DNS web service for connecting user requests to your AWS infrastructure.
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): Helps you deploy SSL and TLS certificates for use with AWS.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): Helps you to create and manage related AWS resources in a controlled manner using pre-defined templates.
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing): You can use Elastic Load Balancing to spread Tableau requests across multiple Tableau gateways.

In addition, you can store the data you use with Tableau Server using any of the following AWS features. Tableau provides native data [connectors](https://help.tableau.com/current/pro/desktop/en-gb/help.htm#exampleconnections_overview.htm) that enable you to connect to data in the following AWS data sources:

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/en-gb/examples_amazonathena.htm): Interactive query service that you can use to analyse data in Amazon S3 using SQL.
- [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/en-gb/examples_amazonaurora.htm): High-performance MySQL-compatible database.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/en-gb/examples_amazonemr.htm): Managed Hadoop framework for processing large amounts of data.
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/en-gb/examples_amazonredshift.htm): Data warehousing solution for storing and mining large amounts of data.
- Amazon Relational Database Service (Amazon RDS): Relational database solution supports [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/en-gb/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/en-gb/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/en-gb/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/en-gb/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/en-gb/examples_oracle.htm) and [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/en-gb/examples_sqlserver.htm).
- Amazon Simple Storage Service (Amazon S3): Cloud-based storage solution.

## Other articles in this section