---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cc7e1b78bef2b7fea4e03ba8f1854f8c4f4658d6b4c090065103cd16908acac
title: Get Eventing Status
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/dm_tools_eventing.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/dm_tools_eventing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e315272fbb5799ec19fa4acdb4a2717ffa8fcb547faf30c3577758c8af14c4c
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
- `queueSize` is the number of items in the indexing queue. The larger the queue size, the longer it can take for items to show in Catalog or Metadata API. If the queue size increases over time, you might need to adjust backgrounder capacity to support the non-interactive containers and indexing process. For more information, see [Memory for non-interactive microservice containers](https://help.tableau.com/current/server-linux/en-us/dm_catalog_enable.htm#Memory).
- `checkpointCreatedTime` is the last recorded time, in UTC, an item was indexed. The Eventing API checks for the last indexed item every five minutes.

### Example response

The request returns JSON text. To view the JSON in a more readable format, you can use a JSON viewer or browser add-on.

{        

   "contentType": "PublishedDatasource",

   "queueSize": 312,

   "checkpointCreatedTime": "2020-07-29T23:50:25.763Z"

}