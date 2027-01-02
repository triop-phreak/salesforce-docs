---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2b7f1bd0afe59f5410eba6a6bf5bd8fb0ab57e83b6d7a3455d7ec7140e2e916
title: SAP HANA Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/saphana/c360-a-saphana-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-saphana-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 231b0a091ab0dbdce0c0c45caf8b4d928da5b5923be1bba648f202cd2d9d5323
products:
  - Data 360
---
# ![SAP HANA](https://developer.salesforce.com/media/data-cloud-int/icons/SAPHana.svg '{"class": "image-icon-lg", "title": "SAP HANA Connector"}') SAP HANA Connector

Use the SAP HANA connector to ingest data into Data 360.
As more information about Beta connectors is available, documentation is updated accordingly.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Batch

- Zero Copy (Query Federation)

## Government Cloud Compliance

- Batch: [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)
- Zero Copy (Query Federation): Commercial Only

## What’s New

The connector is now GA for batch ingestion and in beta for Zero Copy (Query Federation) Data Federation.

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up an SAP HANA Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-saphana-connection.html)
2. [Create an SAP HANA Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-saphana-data-stream.html)
