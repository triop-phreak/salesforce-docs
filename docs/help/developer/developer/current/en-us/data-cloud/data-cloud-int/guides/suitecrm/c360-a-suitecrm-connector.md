---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee4c4efd030a5953327f5991699ebdb3acb7e3d1787c5d2a6cfe89c2bf802495
title: SuiteCRM Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/suitecrm/c360-a-suitecrm-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-suitecrm-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1157e44ce3f72a3f088a7fefc15f667ae980041b2676ba86d6192b0a1466762
products:
  - Data 360
---
# ![SuiteCRM](https://developer.salesforce.com/media/data-cloud-int/icons/SuiteCRM.svg '{"class": "image-icon-lg", "title": "SuiteCRM Connector"}') SuiteCRM Connector (Beta)

Use the SuiteCRM connector to import account data, such as leads, contacts, and opportunities, into Data 360.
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

The connector is beta for batch ingestion and beta for Zero Copy (Query Federation) Data Federation.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up a SuiteCRM Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-suitecrm-connection.html)
2. [Create a SuiteCRM Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-suitecrm-data-stream.html)

## Objects Supported

- [SuiteCRM Connector Objects (suitecrmv4 Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-suitecrm-objects-suitecrmv4.html)
- [SuiteCRM Connector Objects (suitecrmv8 Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-suitecrm-objects-suitecrmv8.html)
