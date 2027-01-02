---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f70006544408eae6d8585887394d7ba94a4d3972052395ed84331165660bef99
title: Spark SQL Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sparksql/c360-a-sparksql-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sparksql-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74522ffda06c776aa401755a77776023a70ca0affa9f1602fbad9546d50fce8c
products:
  - Data 360
---
# ![Spark SQL](https://developer.salesforce.com/media/data-cloud-int/icons/SparkSQL.svg '{"class": "image-icon-lg", "title": "Spark SQL Connector"}') Spark SQL Connector (Beta)

Use the Spark SQL connector to ingest data into Data 360.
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

1. [Set Up a Spark SQL Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sparksql-connection.html)
2. [Create a Spark SQL Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sparksql-data-stream.html)
