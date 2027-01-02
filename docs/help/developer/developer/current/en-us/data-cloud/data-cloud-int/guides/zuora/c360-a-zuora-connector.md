---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 981ab418c30f0c97b3f364a18c623dd01e8a1ba207d975f2170f013d5d4b96d7
title: Zuora Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/zuora/c360-a-zuora-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-zuora-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6711a071c99869554896a02016727dfa38c2f3cbcc76d37ee63950aedc73974
products:
  - Data 360
---
# ![Zuora](https://developer.salesforce.com/media/data-cloud-int/icons/Zuora.svg '{"class": "image-icon-lg", "title": "Zuora Connector"}') Zuora Connector (Beta)

Use the Zuora connector to ingest data into Data 360.
As more information about Beta connectors is available, documentation is updated accordingly.

**note:** Not available in Government Cloud. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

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

The connector is beta for batch ingestion and beta for Zero Copy (Query Federation) Data Federation.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Create External Credentials for the Zuora Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-zuora-cred.html)
2. [Set Up a Zuora Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-zuora-connection.html)
3. [Create a Zuora Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-zuora-data-stream.html)
