---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efe101b07a894fa883458a3e4354d32b363501c43e36cda2699dedc3df418768
title: ConnectApi.CommentCapabilitiesInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-comment-capability-set.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-comment-capability-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d85054c63a2e7f843124ca9f716346998bdef2c3f6419891f2859433620774b
products:
  - Salesforce Platform
---

# ConnectApi.CommentCapabilitiesInput

A container for all capabilities that can be included with a comment.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`content`|[`ConnectApi.ContentCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-content-capability.md)|Content to attach to the comment.|Optional|32.0|
|`feedEntityShare`|[`ConnectApi.FeedEntityShareCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-entity-share-capability.md)|Feed entity to share to the comment.|Optional|42.0|
|`record`|[`ConnectApi.RecordCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-record-capability.md)|Existing knowledge article to attach to the comment.|Optional|42.0|

**See Also**  


-   [ConnectApi.CommentInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-comment.md)

