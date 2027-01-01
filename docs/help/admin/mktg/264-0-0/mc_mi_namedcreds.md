---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b52ea4687503ba53d8c52e4efee5c3992fcadee8691e70e1d3112df9ce5c25d1
title: Understand Named Credentials, Connections, and Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_namedcreds.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_namedcreds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73b3ac1cccd3cb48e07ab5c9db9a21e6944251bae38328a1d4ea87ee1f65a451
description: "When you create a data pipeline in Marketing Intelligence, three components work together to ingest data: a named credential, a connection, and a pipeline. This architecture separates authentication, connectivity, and data processing so you can reuse credentials and configure pipelines efficiently."
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Understand Named Credentials, Connections, and Pipelines

When you create a data pipeline in Marketing Intelligence, three components work together to ingest data: a named credential, a connection, and a pipeline. This architecture separates authentication, connectivity, and data processing so you can reuse credentials and configure pipelines efficiently.

## Named Credentials

A named credential specifies the authentication details and the endpoint for an external system. It acts as a centralized configuration that services reference so you don't have to define authentication details every time you create a connection.

A named credential typically includes:

- The external system endpoint URL
- The authentication method, such as OAuth or basic authentication
- Required credentials, such as tokens, usernames, or passwords

## Connections

A connection links Data Cloud to an external data source. It defines how Data Cloud interacts with the source system and prepares the data for ingestion.

A connection typically includes:

- Connector configuration for the source system
- Authentication using a named credential

## Pipelines

A pipeline manages the end-to-end data ingestion and processing workflow. It retrieves data from the connection and prepares it for use in Data Cloud.

A pipeline handles:

- Data ingestion from the source system
- Data transformation
- Data harmonization
- Loading processed data into Data Cloud objects

## Component Relationships

 
| Relationship | Description |
| --- | --- |
| Named Credential → Connection | One named credential can be used by multiple connections. |
| Named Credential → Pipeline | One named credential can support multiple pipelines. |
| Connection → Pipeline | Each connection is associated with one pipeline. |
| Connection → Ad Accounts | For Google Ads and Meta Ads, one connection can include multiple ad accounts. You don't have to create a separate connection or pipeline for each account. |

## How the Components Work Together

When a pipeline runs:

1. The named credential provides the authentication and endpoint to access the external system.
2. The connection uses that credential to establish the link between Data Cloud and the external data source.
3. The pipeline retrieves data through the connection and performs ingestion, transformation, and loading into Data Cloud.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_tip.png)

Tip

Separating these responsibilities allows you to reuse authentication settings and makes pipeline configuration modular and easier to manage.