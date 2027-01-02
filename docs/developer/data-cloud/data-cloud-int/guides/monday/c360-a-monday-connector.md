---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2d046fc35885b891622bbf8a14c34e594a2d3643dbb88340457ad6e49d6bf15
title: Monday Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/monday/c360-a-monday-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-monday-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59820b31ef74a6f1949241381c25cca6fb3d0bacd84e9b025cf6cb824d606f98
products:
  - Data 360
---
# ![Monday](https://developer.salesforce.com/media/data-cloud-int/icons/Monday.svg '{"class": "image-icon-lg", "title": "Monday Connector"}') Monday Connector (Beta)

Use the Monday connector to ingest data into Data 360.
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

1. [Create External Credentials for Monday](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-monday-cred.html)
2. [Set Up a Monday Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-monday-connection.html)
3. [Create a Monday Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-monday-data-stream.html)

## Objects Supported

- [Monday Connector Objects (auditlog Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-monday-objects-auditlog.html)
- [Monday Connector Objects (information Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-monday-objects-information.html)
- [Monday Connector Objects (workspace Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-monday-objects-workspace.html)
