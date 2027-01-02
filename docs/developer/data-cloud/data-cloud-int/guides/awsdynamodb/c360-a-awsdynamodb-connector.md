---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 410359279fb665bf3314cdbb75c7ebb17f209c210b328232ed77598b812f52ac
title: AWS DynamoDB Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awsdynamodb/c360-a-awsdynamodb-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awsdynamodb-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31280360cd4dc817cb3250c6f51bc94c82c03b0a16e40efb2772dd402f2c4f34
products:
  - Data 360
---
# ![AWS DynamoDB](https://developer.salesforce.com/media/data-cloud-int/icons/AwsDynamoDB.svg '{"class": "image-icon-lg", "title": "AWS DynamoDB Connector"}') AWS DynamoDB Connector (Beta)

Use the AWS DynamoDB connector to ingest data into Data 360.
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

1. [Set Up an AWS DynamoDB Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awsdynamodb-connection.html)
2. [Create an AWS DynamoDB Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awsdynamodb-data-stream.html)
