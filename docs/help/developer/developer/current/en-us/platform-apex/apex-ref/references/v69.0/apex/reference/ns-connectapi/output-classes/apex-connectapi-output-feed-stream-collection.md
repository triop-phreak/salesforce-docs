---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ded2dab5c80af2518d234ee63976fcd65468ee1a07a791e6e248c75ccc5b5366
title: ConnectApi.ChatterStreamPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-stream-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-stream-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 836eb64c93f645b1fd6ffe9c22cc468c1f3f5974f1417f20ea324c31ef3bc8fa
products:
  - Salesforce Platform
---

# ConnectApi.ChatterStreamPage

A collection of Chatter feed streams.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageUrl`|String|URL to the current page of streams.|39.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ChatterStream`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-stream.md#connectapichatterstream)>|List of streams.|39.0|
|`nextPageUrl`|String|URL to the next page of streams.<br/>In version 39.0, all streams are included in `currentPageUrl` and `nextPageUrl` is `null`.|39.0|
|`total`|Integer|Total number of streams in the collection.|39.0|

