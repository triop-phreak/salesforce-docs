---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5de02a8aea63761bfafa526d30948cffbe7eb1d4ae8ae5922a76bad06a7e32f2
title: ConnectApi.ChatterStream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-stream.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0444257728a44cf809ab68ae1b63770b7f545fb379996f2a0a530059dff2e2cd
products:
  - Salesforce Platform
---

# ConnectApi.ChatterStream

A Chatter feed stream.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`community`|[`ConnectApi.CommunitySummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-community-summary.md)|Experience Cloud site where the stream is.|41.0|
|`createdDate`|Datetime|Date the stream was created.|39.0|
|`description`|String|Description of the stream.|39.0|
|`id`|String|18-character ID of the stream.|39.0|
|`name`|String|Name of the stream.|39.0|
|`subscriptions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.FeedEnabledEntity`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-enabled-entity-summary.md)>|List of entities whose feeds are included in the stream.|39.0|
|`url`|String|URL to the stream.|39.0|

**See Also**  


-   [ConnectApi.ChatterStreamPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-stream-collection.md)

