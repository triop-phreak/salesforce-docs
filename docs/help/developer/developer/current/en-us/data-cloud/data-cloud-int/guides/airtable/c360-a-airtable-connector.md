---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e860a452dd4b9cf5ce308cd5c277fa72d859837c2882b9c4d1361e4456a5c5b
title: Airtable Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/airtable/c360-a-airtable-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-airtable-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fcd9e61605a665e5cfa70e194c807de72d6457e005b9b35a4e1f8df81f07fca
products:
  - Data 360
---
# ![Airtable](https://developer.salesforce.com/media/data-cloud-int/icons/Airtable.svg '{"class": "image-icon-lg", "title": "Airtable Connector"}') Airtable Connector (Beta)

Use the Airtable connector to ingest data into Data 360.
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

1. [Create External Credentials for the Airtable Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-airtable-cred.html)
2. [Set Up an Airtable Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-airtable-connection.html)
3. [Create an Airtable Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-airtable-data-stream.html)

## Objects Supported

- [Airtable Connector Objects (Information Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-airtable-objects-information.html)
- [Airtable Connector Objects (SampleBase Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-airtable-objects-samplebase.html)
