---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 862f29972a582df3cd5fc2b82fd8b0ea1cc0d1f8e3de23ce4be16b07a069088f
title: Snowflake Connector 1.4
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/snowflake-connector/1.4/index.md
canonical_url: https://docs.mulesoft.com/snowflake-connector/1.4/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 343da72c89bd69e9bd93c97ed0a3b8ba285addf364da4cbe8c362ac520474feb
description: MuleSoft Documentation Site
products:
  - Snowflake Connector
release: "1.4"
latest: false
---
---
product: Snowflake Connector
version: 1.4
---

# Snowflake Connector 1.4

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Snowflake (Snowflake Connector) enables you to connect with your Snowflake
instance to load data, run queries in Snowflake tables, and sync data with external business
applications.

For information about compatibility and fixed issues, see the Snowflake Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The Snowflake API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Credentials to access the Snowflake target resource

- Anypoint Platform

- Anypoint Studio version 7.5 or later

## Common Use Cases for the Connector

These are some common use cases for Snowflake Connector:

- Load bulk or continuous data into your Snowflake instance.

- Run queries to insert, delete, update, and merge data in Snowflake tables.

- Sync data:

  - Keep unstructured data (files) in an external data location in sync with unstructured data in
    Snowflake, when the external data location is the source of truth.

  - Keep unstructured data (files) in an external data location in sync with unstructured data in
    Snowflake, when Snowflake is the source of truth.

  - Keep structured data (tables) in an external data location in sync with Snowflake (in tables),
    when the external data location is the source of truth.

  - Keep structured data (tables) in an external data location in sync with Snowflake (in tables),
    when Snowflake is the source of truth.

## Connection Types

Use one of the following Snowflake connection types:

- Key-pair Snowflake Connection  
  Enables you to connect to Snowflake using encrypted or unencrypted private keys.

- Basic Snowflake Connection (To be deprecated)  
  Enables you to connect to Snowflake via user and password.

For information about configuring authentication types, see
[Using Anypoint Studio to Configure Snowflake Connector](https://docs.mulesoft.com/snowflake-connector/1.4/snowflake-connector-studio).

## Next Step

After you complete the prerequisites, you are ready to create an app and configure the connector
using [Anypoint Studio](https://docs.mulesoft.com/snowflake-connector/1.4/snowflake-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Snowflake Connector Reference](https://docs.mulesoft.com/snowflake-connector/1.4/snowflake-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
