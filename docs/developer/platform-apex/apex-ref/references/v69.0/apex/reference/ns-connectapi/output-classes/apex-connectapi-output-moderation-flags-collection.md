---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17bfa74b1f1de414dc76a1b2e18b058b334b3bf40eb3391d5e324701df517e0c
title: ConnectApi.ModerationFlagsCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-moderation-flags-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderation-flags-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c5496fc1c65bb0bcb6768786475ff04593ff7982457b69fc9721544c5aead7d
products:
  - Salesforce Platform
---

# ConnectApi.ModerationFlagsCollection

A collection of flags on a feed item, comment, or file.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageToken`|String|Token identifying the current page.|40.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|40.0|
|`flags`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ModerationFlag​ItemDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderation-flag-item.md#connectapimoderationflagitemdetail)>|List of flag details.|40.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|40.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|40.0|
|`pageSize`|Integer|Number of items per page.|40.0|

**See Also**  


-   [ConnectApi.ModerationFlags](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-moderationflags.md)

