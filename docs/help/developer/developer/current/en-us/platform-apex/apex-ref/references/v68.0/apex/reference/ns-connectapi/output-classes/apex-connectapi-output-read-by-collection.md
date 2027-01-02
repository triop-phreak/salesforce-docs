---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fed1edb526c50974c5657e7106b90ca77273c3b05d32b05d68237e194d719ba
title: ConnectApi.ReadByPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-read-by-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-read-by-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e0adae1b79e9e1be37f98bc2129ae6c3a92f7ca12bfe6fe322c242b6a40d798
products:
  - Salesforce Platform
---

# ConnectApi.ReadByPage

A collection of information about who read the feed element and when.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageToken`|String|Token identifying the current page.|40.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page. The default is 25 items per page.|40.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ReadBy`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-read-by.md#connectapireadby)>|Collection of read-by information, including users and when they last read the feed element.|40.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|40.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|40.0|
|`previousPageToken`|String|Reserved for future use.|40.0|
|`previousPageUrl`|String|Reserved for future use.|40.0|
|`total`|Integer|Total number of users who read the feed element. This count appears in the UI under feed posts in private and unlisted Chatter groups as the “seen by” number, for example, “Seen by 48.”|40.0|

**See Also**  


-   [ConnectApi.ReadByCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-read-by-capability.md)

