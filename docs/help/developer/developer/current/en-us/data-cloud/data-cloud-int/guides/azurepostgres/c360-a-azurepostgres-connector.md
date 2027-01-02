---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc685cd44ec6d49f9a066e21ad40d10192dcc7fa90595d8f3e9521a831e7c4c2
title: Azure PostgreSQL Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azurepostgres/c360-a-azurepostgres-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azurepostgres-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60c378751d0b49930ab4cd15d2395661c296ce1c88c6164d96cae96aa053f6a7
products:
  - Data 360
---
# ![Azure PostgreSQL](https://developer.salesforce.com/media/data-cloud-int/icons/AzurePostgres.svg '{"class": "image-icon-lg", "title": "Azure PostgreSQL Connector"}') Azure PostgreSQL Connector

Ingest data into and access data from Data 360 with the Azure PostgreSQL connector. Tap into web, mobile, and geospatial data, and map it to the Data 360 standard data model objects (DMO) to unify data across all your connected sources.

**note:** When you federate a `Data 360 SQL` query to Azure, Data 360 translates the query into a PostgreSQL 12 SQL dialect.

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

This connector is now GA for Batch and Zero Copy (Query Federation).

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up an Azure PostgreSQL Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-azurepostgres-connection.html)
2. [Create an Azure PostgreSQL Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-azurepostgres-data-stream.html)
