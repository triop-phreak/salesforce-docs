---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5c4d319346e4ae08e9b58bcdcdc6538c96b93600d81cdf430fcf87cb329f283f
title: Azure Cosmos DB Connector 1.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/azure-cosmos-db-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/azure-cosmos-db-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d9ae7d7e79f49c47f44d78ff43a082ec1abfbdd22c908576a2adbf5dc7d08b6f
description: MuleSoft Documentation Site
products:
  - Azure Cosmos DB Connector
release: "1.1"
latest: true
---
---
product: Azure Cosmos DB Connector
version: 1.1
is-latest-version: true
---

# Azure Cosmos DB Connector 1.1

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Where possible, we changed noninclusive terms to align with our company value of Equality.
> We maintained certain terms to avoid any effect on customer implementations.

Anypoint Connector for Azure Cosmos DB (Azure Cosmos DB Connector) enables you to use basic Azure
Cosmos DB operations to create and access objects in the Azure Cosmos DB system.

For information about compatibility and fixed issues, refer to the Azure Cosmos DB Connector Release
Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The Azure Cosmos DB API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Credentials to access the Azure Cosmos DB target resource

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases for the Connector

Some common use cases for Azure Cosmos DB Connector include:

- Support for documents

  - Creating or updating a document

  - Deleting a document

  - Getting a document or getting all documents

  - Replacing a document

  - Querying documents

- Support for stored procedures

  - Creating a stored procedure

  - Deleting a stored procedure

  - Executing a stored procedure

  - Getting (listing) a stored procedure

  - Replacing a stored procedure

- Support for permissions

  - Creating a permission

  - Deleting a permission

  - Getting a permission

  - Listing a permission

  - Replacing a permission

## Connection Types

Azure Cosmos DB connections use the following authentication types:

- Key Token authentication

  Provides an all access key token.

- Resource Token authentication

  Provides temporary (1-5 hours), limited access to resources in your account without providing
  direct access to the master key.

- Service Principal authentication

  Authenticates using a Microsoft Entra ID service principal with a client ID, client secret, and
  tenant ID.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Azure Cosmos DB Connector Reference](https://docs.mulesoft.com/azure-cosmos-db-connector/latest/azure-cosmos-db-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
