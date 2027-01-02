---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 05d30c010ddc68f8b7abe2a2416236501fadc7a20e64c8d59cc51987040c6f19
title: Salesforce Data Cloud Connector 1.5
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-data-cloud-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8832b12909e2101402e845330d09ccdf071b5746c757dca8e500ddbe1905299c
description: MuleSoft Documentation Site
products:
  - Salesforce Data Cloud Connector
release: "1.5"
latest: true
---
---
product: Salesforce Data Cloud Connector
version: 1.5
is-latest-version: true
---

# Salesforce Data Cloud Connector 1.5

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Salesforce Data Cloud (Salesforce Data Cloud Connector) provides a quick and
easy way to integrate with Salesforce Data 360 API endpoints. You can automate data ingestion from
third parties, query the Data 360 Data Lake, search and query customer profile information and
calculated insights, and consume data action events to enrich the 360-degree view of the customers
in your Data 360 instance.

Each API call uses a request/response pattern over an HTTPS connection. All required request
headers, error handling, and HTTPS connection configurations are built into the connector.

For information about compatibility and fixed issues, refer to the Salesforce Data Cloud Connector
release notes.

## Before You Begin

To use this connector, you must be familiar with:

- [The Salesforce Data 360 Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.html)

- [Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Mule runtime engine](https://docs.mulesoft.com/mule-runtime/latest/) (Mule)

- [Elements and global elements](https://docs.mulesoft.com/mule-runtime/latest/global-elements) in a Mule flow

- [How to create a Mule app using Anypoint Studio](https://docs.mulesoft.com/mule-runtime/latest/mule-app-dev)

Before creating an app, you must have:

- [Set up the Ingestion API](#set-up-the-ingestion-api)

- Credentials to access the Salesforce Data 360 target resource

- Anypoint Platform

- Anypoint Studio version 7.11.x or later

## Set Up the Ingestion API

To use Salesforce Data Cloud Connector, you must first set up the Ingestion API. For more
information, refer to
[Connect MuleSoft with Data 360](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/).

After setting up the Ingestion API, refer to [Next Step](#next-step) to configure your connector.

## Common Use Cases For the Connector

These are some common use cases for Salesforce Data Cloud Connector:

- Stream data via insert and delete object endpoints of the Ingestion API Connector

- Create a bulk job, upload job data, close or abort a job, get a job status, retrieve all bulk
  jobs, and delete a job as part of the Bulk Ingestion interaction pattern of the Ingestion API
  Connector

- Query Data 360 objects

- Query Salesforce Data 360 data lake across data model, lake, unified, and linked objects

- Query calculated insights with selected dimensions, selected measures, and optional filters

- Look up and search customer profile information

- Create webhooks as data action targets for data actions in Data 360

For examples, see
[Salesforce Data Cloud Connector Examples](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-examples) use cases.

## Connection Types

Salesforce Data Cloud Connector uses these authentication types:

- OAuth Client Credentials

  Uses OAuth 2.0 with a token endpoint for authentication

- OAuth JWT

  Uses OAuth 2.0 with a JSON Web token (JWT) request for authentication

- OAuth Username Password

  Uses OAuth 2.0 with a username and password for authentication

For information about configuring authentication types, see
[Using Anypoint Studio to Configure Salesforce Data Cloud Connector](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-studio).

## Next Step

After you complete the prerequisites, you are ready to create an app and configure the connector
using [Anypoint Studio](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-studio).

## See Also

- [Salesforce Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_customer360_lm.htm&type=5)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Data Cloud Connector Reference](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/salesforce-data-cloud-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
