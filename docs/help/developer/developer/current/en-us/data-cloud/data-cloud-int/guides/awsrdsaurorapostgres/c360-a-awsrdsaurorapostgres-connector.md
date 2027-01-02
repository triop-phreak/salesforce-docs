---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e165b693caf204ea44ea17910a49a17bd96c5fa2e774aeb91bb237eadc3f5a80
title: AWS Aurora PostgreSQL Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awsrdsaurorapostgres/c360-a-awsrdsaurorapostgres-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awsrdsaurorapostgres-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9294ae9ced5d55ccbb1453c40b89ad247fbac1f3047924da885aa46d90c302a1
products:
  - Data 360
---
# ![AWS Aurora PostgreSQL](https://developer.salesforce.com/media/data-cloud-int/icons/AwsRdsAuroraPostgres.svg '{"class": "image-icon-lg", "title": "AWS Aurora PostgreSQL Connector"}') AWS Aurora PostgreSQL Connector

Ingest data into and access data from Data 360 with the AWS Aurora PostgreSQL connector. Tap into web, mobile, and geospatial data, and map it to the Data 360 standard data model objects (DMO) to unify data across all your connected sources.

**note:** When you federate a `Data 360 SQL` query to AWS Aurora, Data 360 translates the query into a PostgreSQL 12 SQL dialect.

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

1. [Set Up an AWS Aurora PostgreSQL Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awsrdsaurorapostgres-connection.html)
2. [Create an AWS Aurora PostgreSQL Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awsrdsaurorapostgres-data-stream.html)
