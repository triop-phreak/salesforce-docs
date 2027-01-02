---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc923b1b56ccde38c360d434ecfad174f2cc9eba2cc55f2f664f14279148028d
title: SAP Hybris Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/saphybris/c360-a-saphybris-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-saphybris-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2562ec86b9e413b8af2c79655c64292d7ddf4b59fdd433697e2cd3f06cb7b171
products:
  - Data 360
---
# ![SAP Hybris](https://developer.salesforce.com/media/data-cloud-int/icons/SAPHybris.svg '{"class": "image-icon-lg", "title": "SAP Hybris Connector"}') SAP Hybris Connector (Beta)

Use the SAP Hybris connector to ingest data into Data 360.
As more information about Beta connectors is available, documentation is updated accordingly.

**note:** This connector supports only cloud instances.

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

1. [Create External Credentials for the SAP Hybris Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-saphybris-cred.html)
2. [Set Up an SAP Hybris Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-saphybris-connection.html)
3. [Create an SAP Hybris Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-saphybris-data-stream.html)
