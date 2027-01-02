---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8e61642456cf0cb27afed1141bc303839847d51d78e9bd4590a9747f531a39f
title: Microsoft Fabric OneLake Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftfabriconelake/c360-a-microsoftfabriconelake-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftfabriconelake-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28c2797a97efa127a5e05c9e86b5671b2fccff98357cd61fe24671dc484a1a50
products:
  - Data 360
---
# ![Microsoft Fabric OneLake](https://developer.salesforce.com/media/data-cloud-int/icons/MicrosoftFabric.svg '{"class": "image-icon-lg", "title": "Microsoft Fabric OneLake Connector"}') Microsoft Fabric OneLake Connector

Use the Microsoft Fabric OneLake connector to federate data from Microsoft Fabric lakehouse items into Data 360 without copying it or building ingestion pipelines. Your data stays in OneLake as the single source of truth, and Data 360 reads Apache Iceberg-compatible Delta tables directly through the OneLake Apache Iceberg REST catalog.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for federating data from external systems.

Supported connection method(s):

- Zero Copy (File Federation)

Change data capture (CDC) isn't supported for this connector.

## Government Cloud Compliance

- Zero Copy (File Federation): Commercial Only

## What's New

This connector is now Generally Available for file federation.

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up a Microsoft Fabric OneLake File Federation Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftfabriconelake-connection.html)
2. [Create a Microsoft Fabric OneLake File Federation Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftfabriconelake-data-stream.html)
