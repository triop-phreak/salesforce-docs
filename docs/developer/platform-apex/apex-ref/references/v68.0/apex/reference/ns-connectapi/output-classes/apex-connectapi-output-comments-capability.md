---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdf03746d8f836e6c02a5ea5acee1730350fe5cff01695d38910c68db12f1a2c
title: ConnectApi.CommentsCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-comments-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comments-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cfabf19244e42e5259530795959fcf391c710f3c1324343d6df6d0c97a7f46b
products:
  - Salesforce Platform
---

# ConnectApi.CommentsCapability

If a feed element or comment has this capability, the context user can add a comment to it.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`page`|[`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment-page.md#connectapicommentpage)|The comments information for this feed element or comment.<br/>Threaded comments are supported in version 44.0 and later.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

