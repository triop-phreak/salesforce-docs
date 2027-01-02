---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48cb4efcf964522ad5649a47f017a1bf763579eedfce849b00037a04396404f4
title: ConnectApi.ChatterLikePage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-like-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-like-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3301f439fdc15bf1f76e2dd9edf2cd9a99bf4a73313f99e81df95cdd0a1c588
products:
  - Salesforce Platform
---

# ConnectApi.ChatterLikePage

Page of Chatter likes.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageToken`|Integer|Token identifying the current page.|28.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ChatterLike`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-like.md#connectapichatterlike)>|List of likes.|32.0|
|`likes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ChatterLike`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-like.md#connectapichatterlike)>|List of likes. **Important:** As of API version 32.0, use the `items` property.|28.0–31.0|
|`nextPageToken`|Integer|Token identifying the next page, or `null` if there isn’t a next page.|28.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|28.0|
|`previousPageToken`|Integer|Token identifying the previous page, or `null` if there isn’t a previous page.|28.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|28.0|
|`total`|Integer|Total number of likes across all pages.|28.0|

**See Also**  


-   [ConnectApi.ChatterLikesCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-chatter-likes-capability.md)
-   [ConnectApi.Comment](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment.md)

