---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56a1700afe53fcff0ca346239b0041976cf6cdfad7163f37a5c6dc39caa19281
title: Apache Phoenix Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/apachephoenix/c360-a-apachephoenix-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-apachephoenix-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 002a5c41f93d1a85da58331b166ded80a8ab098498a11c464771cb6613c099fe
products:
  - Data 360
---
# ![Apache Phoenix](https://developer.salesforce.com/media/data-cloud-int/icons/ApachePhoenix.svg '{"class": "image-icon-lg", "title": "Apache Phoenix Connector"}') Apache Phoenix Connector (Beta)

Use the Apache Phoenix connector to ingest data into Data 360.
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

1. [Set Up an Apache Phoenix Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-apachephoenix-connection.html)
2. [Create an Apache Phoenix Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-apachephoenix-data-stream.html)
