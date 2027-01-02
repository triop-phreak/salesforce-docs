---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69f8b4df22f96e8b12fe74bf3936ed9f4ac1c3cf9eccbde7d7898c8da1d57a93
title: Heroku PostgreSQL Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/herokupostgres/c360-a-herokupostgres-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-herokupostgres-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fda51b1dd65331d64022966962e4dfe1e6b430d135d13bfa7050014851408f1
products:
  - Data 360
---
# ![Heroku PostgreSQL](https://developer.salesforce.com/media/data-cloud-int/icons/HerokuPostgres.svg '{"class": "image-icon-lg", "title": "Heroku PostgreSQL Connector"}') Heroku PostgreSQL Connector

Ingest data into and access data from Data 360 with the Heroku PostgreSQL connector.

**note:** When you federate a `Data 360 SQL` query to Heroku, Data 360 translates the query into a PostgreSQL 15 SQL dialect.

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

1. [Set Up a Heroku PostgreSQL Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-herokupostgres-connection.html)
2. [Create a Heroku PostgreSQL Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-herokupostgres-data-stream.html)
