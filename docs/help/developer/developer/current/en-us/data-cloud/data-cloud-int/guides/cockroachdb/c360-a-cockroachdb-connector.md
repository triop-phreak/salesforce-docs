---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c38e7712cdd570e85933cd6ee4a17ac820178597a16961b474e5082afc249d33
title: CockroachDB Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/cockroachdb/c360-a-cockroachdb-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-cockroachdb-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa129d37c8dbb683d7620122905815d87af5a877bfc77527f6037d175ff96cdd
products:
  - Data 360
---
# ![CockroachDB](https://developer.salesforce.com/media/data-cloud-int/icons/CockroachDB.svg '{"class": "image-icon-lg", "title": "CockroachDB Connector"}') CockroachDB Connector (Beta)

Use the CockroachDB connector to ingest data into Data 360.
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

- Batch: Commercial Only
- Zero Copy (Query Federation): Commercial Only

## What’s New

The connector is beta for batch ingestion and beta for Zero Copy (Query Federation) Data Federation.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up a CockroachDB Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-cockroachdb-connection.html)
2. [Create a CockroachDB Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-cockroachdb-data-stream.html)
