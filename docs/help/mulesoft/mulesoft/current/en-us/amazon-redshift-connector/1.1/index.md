---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4ccdd052a10e417c1acc6c72ac4dec518276de93168a34b7aaa9b5874e0b7eb4
title: Amazon Redshift Connector 1.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-redshift-connector/1.1/index.md
canonical_url: https://docs.mulesoft.com/amazon-redshift-connector/1.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 72d0659bed295152b389e49183604a17922f245055c3cc3a5385e58bdc94a145
description: MuleSoft Documentation Site
products:
  - Amazon Redshift Connector
release: "1.1"
latest: false
---
---
product: Amazon Redshift Connector
version: 1.1
---

# Amazon Redshift Connector 1.1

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

- Basic authentication, which uses **user** and **password** field values to connect to the database

- IAM authentication, which uses **access key** and **secret key** field values to retrieve the
  temporary password for the specified user in order to connect to the database

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Amazon Redshift Reference](https://docs.mulesoft.com/amazon-redshift-connector/1.1/amazon-redshift-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
