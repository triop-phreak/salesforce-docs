---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 187a461225f94e169dab6ccf46e0a1d90a39e20f2b1b72009f977496d2759887
title: Neo4j Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/neo4j/c360-a-neo4j-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-neo4j-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5d1284002eb4cfaf3603262cdfb40b7ea9e81bbb2cae46bbc6206d9b26c45fb
products:
  - Data 360
---
# ![Neo4j](https://developer.salesforce.com/media/data-cloud-int/icons/Neo4j.svg '{"class": "image-icon-lg", "title": "Neo4j Connector"}') Neo4j Connector (Beta)

Use the Neo4j connector to ingest data into Data 360.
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

- Batch: [FedRAMP High Only](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)
- Zero Copy (Query Federation): [FedRAMP High Only](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)

## What’s New

The connector is beta for batch ingestion and beta for Zero Copy (Query Federation) Data Federation.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up a Neo4j Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-neo4j-connection.html)
2. [Create a Neo4j Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-neo4j-data-stream.html)
