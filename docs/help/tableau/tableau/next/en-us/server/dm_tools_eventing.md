---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 001497a7fb8364bdfa12d82fe9a2c4f2db0795451f0b80bbd28d20c6c9fd7ecb
title: Get Eventing Status
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/dm_tools_eventing.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/dm_tools_eventing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60d5493c45f5a9d80a85cebc05ad16837c1ffe0af2dbc026c69234f99791a955
description: Use the Eventing API to gauge Tableau Catalog (Metadata API) indexing performance.
---
[Skip to main content](#main-content)

# Get Eventing Status

After you have enabled Tableau Catalog (or the Tableau Metadata API) in your Tableau Server environment, you can use the Eventing API to gauge indexing performance.

The steps described below must be performed by a server admin.

## Step 1: Authenticate using the REST API

To access the Eventing API, you must first authenticate against Tableau Server and get a token. You can do this using the Tableau REST API. For more information, see [Signing In and Signing Out (Authentication)](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm) in the REST API Help.

Alternatively, you can sign in to Tableau Server using your admin credentials.

## Step 2: Make a GET request

Make the following GET request or paste the URL into your browser:

http://my\_tableau\_server/api/metadata/v1/control/eventing/status

### Status values from the response

The following values are returned by the Eventing API.

- `contentType` is the content type that was most recently indexed.
- `queueSize` is the number of items in the indexing queue. The larger the queue size, the longer it can take for items to show in Catalog or Metadata API. If the queue size increases over time, you might need to adjust backgrounder capacity to support the non-interactive containers and indexing process. For more information, see [Memory for non-interactive microservice containers](https://help.tableau.com/v0.0/server/en-us/dm_catalog_enable.htm#Memory).
- `checkpointCreatedTime` is the last recorded time, in UTC, an item was indexed. The Eventing API checks for the last indexed item every five minutes.

### Example response

The request returns JSON text. To view the JSON in a more readable format, you can use a JSON viewer or browser add-on.

{        

   "contentType": "PublishedDatasource",

   "queueSize": 312,

   "checkpointCreatedTime": "2020-07-29T23:50:25.763Z"

}