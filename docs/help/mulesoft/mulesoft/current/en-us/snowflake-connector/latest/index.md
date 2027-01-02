---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6a5f89d31a67b9320139b0a57c8b011b5734d1bef0df01601af0018f094430a1
title: Snowflake Connector 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/snowflake-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/snowflake-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e82b4cf90115b2ab1b3361ffd9efa36377115c101bba8f7869b30792b3992c2a
description: MuleSoft Documentation Site
products:
  - Snowflake Connector
release: "2.0"
latest: true
---
---
product: Snowflake Connector
version: 2.0
is-latest-version: true
---

# Snowflake Connector 2.0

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

- Snowflake JDBC driver 4.4.1. Use the full `snowflake-jdbc` jar, or `snowflake-jdbc-fips` in a FIPS
  environment. JDBC 3.x drivers aren’t supported.

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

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

- **Key-pair Connection**  
  Enables you to connect to Snowflake using encrypted or unencrypted private keys.

- **Basic Snowflake Connection \[To be deprecated\]**  
  Enables you to connect to Snowflake with a user and password.

For information about configuring authentication types, see
[Using Anypoint Studio to Configure Snowflake Connector](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-studio).

## Next Step

After you complete the prerequisites, you are ready to create an app and configure the connector
using [Anypoint Studio](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Snowflake Connector Reference](https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
