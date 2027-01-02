---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 63787871727845ef2397d6c8164fbfe6d4bfcfb5ef250b4eee7d02d3e6e97c79
title: Confluent Schema Registry Connector 1.2
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/confluent-schema-registry-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/confluent-schema-registry-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4879e6cf3d97ae81065d55f69342b182cf670c884ef896c0073d2fc6cd5caa1
description: MuleSoft Documentation Site
products:
  - Confluent Schema Registry Connector
release: "1.2"
latest: true
---
---
product: Confluent Schema Registry Connector
version: 1.2
is-latest-version: true
---

# Confluent Schema Registry Connector 1.2

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Confluent Schema Registry (Confluent Schema Registry Connector) enables
interaction with Confluent’s Schema Registry to save and retrieve avro schemas to reduce the size of
an avro message while it transports through the network.

For information about compatibility and fixed issues, see the Confluent Schema Registry Connector
Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The Confluent Schema Registry Connector’s API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Credentials to access the Confluent Schema Registry target resource

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases For the Connector

Some possible uses for this connector include:

- Send an avro message to a Kafka broker.

- Consume an avro message with a schema ID.

- Send a schema to Confluent Schema Registry using authentication.

## Connection Types

Confluent Schema Registry connections use the following authentication types:

- Basic auth  
  Basic HTTP authentication supported by the API.

- Unsecured  
  Unauthenticated.

For information about configuring authentication types, see
[Using Anypoint Studio to Configure Confluent Schema Registry Connector](https://docs.mulesoft.com/confluent-schema-registry-connector/latest/confluent-schema-registry-connector-studio).

## Next Step

After you complete the prerequisites, you are ready to create an app and configure the connector
using [Anypoint Studio](https://docs.mulesoft.com/confluent-schema-registry-connector/latest/confluent-schema-registry-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Confluent Schema Registry Connector Reference](https://docs.mulesoft.com/confluent-schema-registry-connector/latest/confluent-schema-registry-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
