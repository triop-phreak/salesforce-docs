---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0de904552728606e981bce9c6671582fa86f2812094d0f56eca8798e0965a7c7
title: Amazon Redshift Connector 1.3
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-redshift-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/amazon-redshift-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 44949514341a6d219c689e14f5e40cee912c413c566fdbc3be152732c53be97a
description: MuleSoft Documentation Site
products:
  - Amazon Redshift Connector
release: "1.3"
latest: true
---
---
product: Amazon Redshift Connector
version: 1.3
is-latest-version: true
---

# Amazon Redshift Connector 1.3

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Amazon Redshift (Amazon Redshift Connector) is a bulk-load connector that
enables you to connect to Amazon Redshift database to perform inserts, deletes, updates, and to
execute SQL queries.

For compatibility information and fixed issues, see the Amazon Redshift Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The Amazon Redshift API

- Anypoint Connectors

- Mule runtime (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have:

- Credentials to access the Amazon Redshift target resource

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases for the Connector

Some possible uses for this connector include:

- Analytics

  Amazon Redshift operates as an optimized data warehouse that can store large volumes of data,
  which can then be analyzed using a business intelligence (BI) tool such as Tableau.

- Real-time processing of social media feeds

  Stream data from your social media feeds, such as a Twitter feed, into Amazon Kinesis Data
  Streams, and then store that data in a data warehouse, such as Amazon Redshift to perform
  real-time analytics.

## Authentication Types

Amazon Redshift Connector uses the following connection methods:

- **Basic Connection \[NOT FIPS COMPLIANT\]**, which uses **User** and **Password** field values to
  connect to the database

- **IAM Connection**, which uses **Access Key** and **Secret Key** field values to retrieve the
  temporary password for the specified user in order to connect to the database. Set **Try Default
  AWSCredentials Provider Chain** to `true` to obtain credentials from the AWS environment. **Access
  Key** and **Secret Key** remain required. For more information, see
  [IAM Connection](https://docs.mulesoft.com/amazon-redshift-connector/latest/amazon-redshift-connector-reference#Config_IamConnection).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Amazon Redshift Reference](https://docs.mulesoft.com/amazon-redshift-connector/latest/amazon-redshift-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
