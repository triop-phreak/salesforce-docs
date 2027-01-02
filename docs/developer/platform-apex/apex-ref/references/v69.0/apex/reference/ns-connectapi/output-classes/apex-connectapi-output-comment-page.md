---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1aa3b161dead48599952ab10dd58934c637bc30f058815155d31c7ff1ad334dc
title: ConnectApi.CommentPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-comment-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb24c4f26cc3724c58e9740415df0e49fe341eda3a5088cb3da844ae5883b312
products:
  - Salesforce Platform
---

# ConnectApi.CommentPage

A page of comments.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`comments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment.md)>|Collection of comments. **Important:** As of version 32.0, use the `items` property.|28.0–31.0|
|`currentPageToken`|String|Token identifying the current page.|28.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment.md#connectapicomment)>|Collection of comments for this feed element.|32.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.<br/>If you want to read more of the comments in search results, all the comments in the thread are refreshed, not just the ones that match the search term. Avoid using `nextPageToken` until the comments are refreshed.|28.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.<br/>If you want to read more of the comments in search results, all the comments in the thread are refreshed, not just the ones that match the search term. Avoid using `nextPageUrl` until the comments are refreshed.|28.0|
|`previousPageToken`|String|Token identifying the previous page, or `null` if there isn’t a previous page.|44.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|44.0|
|`total`|Integer|Total number of published comments for the parent feed element.|28.0|

**See Also**  


-   [ConnectApi.CommentsCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comments-capability.md)

