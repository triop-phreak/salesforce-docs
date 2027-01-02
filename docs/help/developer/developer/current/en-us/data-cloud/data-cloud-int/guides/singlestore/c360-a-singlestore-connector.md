---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 137e371602490c2f97b0c1523eac6562643915a0d516b1f1f7dc421a02996a0e
title: SingleStore Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/singlestore/c360-a-singlestore-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-singlestore-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c0fa5631e38f665a899465387b4436b753fa7cb2fac1f4378b97c61b33af027
products:
  - Data 360
---
# ![SingleStore](https://developer.salesforce.com/media/data-cloud-int/icons/SingleStore.svg '{"class": "image-icon-lg", "title": "SingleStore Connector"}') SingleStore Connector (Beta)

Import data from a SingleStore database into Data 360.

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

1. [Set Up a SingleStore Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-singlestore-connection.html)
2. [Create a SingleStore Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-singlestore-data-stream.html)
