---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aafca99a524a2599d9b13027ae27500f37e8d9071b0e8beced46afe3d8eb736c
title: GraphQL Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/graphql/c360-a-graphql-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-graphql-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d861b46ffffb196e8c086719ed19b54f0672e1994eed1437b153a353d6819298
products:
  - Data 360
---
# ![GraphQL](https://developer.salesforce.com/media/data-cloud-int/icons/GraphQL.svg '{"class": "image-icon-lg", "title": "GraphQL Connector"}') GraphQL Connector (Beta)

Use the GraphQL connector to ingest data into Data 360.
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

1. [Create External Credentials for the GraphQL Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-graphql-cred.html)
2. [Set Up a GraphQL Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-graphql-connection.html)
3. [Create a GraphQL Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-graphql-data-stream.html)
