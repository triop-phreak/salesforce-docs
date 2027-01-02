---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7b206cf7d8c82b6a972f8146dffaee273d5752427784c61644a64422b83fef4
title: Elasticsearch Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/elasticsearch/c360-a-elasticsearch-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-elasticsearch-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da05e855073cb8b1ec342e60907332ef31c26c0b06f1fe4ccd1efc0b6d2515de
products:
  - Data 360
---
# ![Elasticsearch](https://developer.salesforce.com/media/data-cloud-int/icons/Elasticsearch.svg '{"class": "image-icon-lg", "title": "Elasticsearch Connector"}') Elasticsearch Connector (Beta)

Use the Elasticsearch connector to import data from Elasticsearch into Data 360.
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

1. [Set Up an Elasticsearch Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-elasticsearch-connection.html)
2. [Create an Elasticsearch Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-elasticsearch-data-stream.html)

## Objects Supported

- [Elasticsearch Connector Objects](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-elasticsearch-objects.md)
