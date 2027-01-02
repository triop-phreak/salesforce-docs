---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dedd395bfc1a9d85107bb622f17b60d75176be96346943253a190718e7eee4ca
title: Google BigQuery Connector 1.3
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/google-bigquery-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/google-bigquery-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c8aca49eb1d69f4a8901ed82e49c567eb0b50686021be0eb3fe6617e0c017322
description: MuleSoft Documentation Site
products:
  - Google BigQuery Connector
release: "1.3"
latest: true
---
---
product: Google BigQuery Connector
version: 1.3
is-latest-version: true
---

# Google BigQuery Connector 1.3

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Google BigQuery (Google BigQuery Connector) syncs data and automates business
processes between Google BigQuery and third-party applications, either on-premises or in the cloud.

For information about compatibility and fixed issues, refer to the Google BigQuery Connector Release
Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The Google BigQuery API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Credentials to access the Google BigQuery target resource

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases For the Connector

These are some common use cases for Google BigQuery Connector:

- Use log and event data collection to analyze problems

- Insert, update, and delete data in Google BigQuery

  You can insert multiple rows by using multi-row `INSERT` statements in your query or job (for
  example, `INSERT INTO table VALUES (1, 'val1'), (2, 'val2')`). The connector passes the SQL to
  BigQuery. There’s no dedicated bulk insert operation, batching, or optimization for large
  datasets.

  `MERGE` isn’t supported. For merge-like behavior, use a `SELECT` followed by conditional `INSERT`
  or `UPDATE` operations in your flow, which is less efficient and not atomic.

- Execute a query in Google BigQuery

For examples of these use cases, refer to
[Google BigQuery Connector Examples](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-examples).

## Connection Types

Google BigQuery connections use the following authentication types:

- JWT Connection  
  Uses a token for authentication

- OAuth2 Connection  
  Uses service account authentication

- Workload Identity Federation Connection  
  Uses an Anypoint Connected App as the OIDC identity provider. The Mule app doesn’t store a Google
  service account key. The connector mints an OIDC subject token, stores it in a private working
  directory, and refreshes the token every 20 minutes. On the **Advanced** tab, set **Token
  Endpoint** when the app uses a control plane other than the US control plane. **Token Endpoint**
  must be an HTTPS URL, and it must not contain user credentials. For field details, see
  [Workload Identity Federation Connection](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-reference#Config_Wif).

For information about configuring authentication types, refer to
[Configure a Global Element for the Connector](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-studio#configure-global-element).

## Next Step

After you complete the prerequisites, you are ready to create an app and configure the connector
using [Anypoint Studio](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Google BigQuery Connector Reference](https://docs.mulesoft.com/google-bigquery-connector/latest/google-bigquery-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
