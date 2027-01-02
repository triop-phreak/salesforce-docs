---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc4a774a5c899988f5f142c89ac19520e7f5470534cb66325b7ec27035e39692
title: Databricks Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/databricks/c360-a-databricks-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-databricks-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79f9581e31985afe36a143718fb6e8a9f5505f21f286ceaf6cf1fb5fdf92c545
products:
  - Data 360
---
# ![Databricks](https://developer.salesforce.com/media/data-cloud-int/icons/Databricks.svg '{"class": "image-icon-lg", "title": "Databricks Connector"}') Databricks Connector

Use the Databricks connectors to ingest data into Data 360 or run federated queries on Data 360 using Lakehouse Federation.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Batch
- Zero Copy (Data Share, File Federation, Query Federation)

## Government Cloud Compliance

- Batch: [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)
- Zero Copy (Data Share): Commercial Only
- Zero Copy (File Federation): [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)
- Zero Copy (Query Federation): [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)

## What’s New

The connector is generally available (GA) for batch ingestion, Query Federation (QF), File Federation (FF), and Data Share.

Data 360 now supports Databricks workspaces hosted on Google Cloud Platform (GCP).

**note:** For Databricks on GCP, only Query Federation is supported. Batch ingestion and File Federation support Databricks workspaces hosted on AWS or Azure.

## Connector Setup

Instructions for adding and configuring your ingest connector.

1. [Set Up a Databricks Ingest Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-databricks-connection.html)
2. [Create a Databricks Ingest Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-databricks-data-stream.html)

Instructions for adding and configuring your zero-copy query federation connector.

1. [Set Up a Databricks Query Federation Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-data-federation-dbx-connection.html)
2. [Create a Databricks Query Federation Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-dbx-data-fed-data-stream.html)
3. [Share Data with Databricks Using Lakehouse Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_databricks.htm&type=5)

Instructions for adding and configuring your zero-copy file federation connector.

1. [Set Up a Databricks File Federation Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-databricks-file-federation-connection.html)
2. [Create a Databricks File Federation Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-dbx-file-fed-data-stream.html)
