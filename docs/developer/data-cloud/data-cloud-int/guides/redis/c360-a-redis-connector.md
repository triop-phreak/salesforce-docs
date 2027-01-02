---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 891e2a60d48989a9b444aa519234d4fe61a3825fe85eaaf18e2dbf5aa0143eb0
title: Redis Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/redis/c360-a-redis-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-redis-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a119141f6dd6edf22017a92a351b26567af44831e21859506709fcbb2d710ee4
products:
  - Data 360
---
# ![Redis](https://developer.salesforce.com/media/data-cloud-int/icons/Redis.svg '{"class": "image-icon-lg", "title": "Redis Connector"}') Redis Connector (Beta)

Use the Redis connector to ingest data into Data 360.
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
- Zero Copy (Query Federation): [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)

## What’s New

The connector is beta for batch ingestion and beta for Zero Copy (Query Federation) Data Federation.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up a Redis Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-redis-connection.html)
2. [Create a Redis Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-redis-data-stream.html)
