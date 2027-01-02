---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 192ee316b15225ce7fc96ba952c71feba4fe7633b9fc9224eb001e28a70a1a86
title: AWS RDS PostgreSQL Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awsrdspostgres/c360-a-awsrdspostgres-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awsrdspostgres-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 113d1f1a1e623e396f86ee8e07c3c8d0cf6c567ab979f613474f201e7a7dbe88
products:
  - Data 360
---
# ![AWS RDS PostgreSQL](https://developer.salesforce.com/media/data-cloud-int/icons/AwsRdsPostgres.svg '{"class": "image-icon-lg", "title": "AWS RDS PostgreSQL Connector"}') AWS RDS PostgreSQL Connector

Ingest data into and access data from Data 360 with the AWS RDS PostgreSQL connector. Tap into web, mobile, and geospatial data, and map it to the Data 360 standard data model objects (DMO) to unify data across all your connected sources.

**note:** When you federate a `Data 360 SQL` query to AWS RDS, Data 360 translates the query into a PostgreSQL 12 SQL dialect.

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

1. [Set Up an AWS RDS PostgreSQL Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awsrdspostgres-connection.html)
2. [Create an AWS RDS PostgreSQL Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awsrdspostgres-data-stream.html)
