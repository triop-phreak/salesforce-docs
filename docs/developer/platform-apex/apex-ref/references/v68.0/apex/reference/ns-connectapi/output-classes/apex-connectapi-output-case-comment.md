---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e827acfa12742d70271e4417cc59b3b1e7baed07279b16b671ef174fdd9e779
title: ConnectApi.CaseComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-case-comment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-case-comment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25e49ad442fcaa2abfbaa08427e6ad2d00a6e85b6a773c2b5e80e472eb69aafc
products:
  - Salesforce Platform
---

# ConnectApi.CaseComment

Attachments in feed items with type `CaseCommentPost`.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.CaseCommentCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-case-comment-capability.md) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`actorType`|`ConnectApi.​CaseActorType` Enum|Type of user who made the comment.<ul><li>`Customer`—if a Chatter customer made the comment</li><li>`CustomerService`—if a service representative made the comment</li></ul>|28.0–31.0|
|`createdBy`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|Comment’s creator|28.0–31.0|
|`createdDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z|28.0–31.0|
|`id`|String|Comment’s 18–character ID|28.0–31.0|
|`published`|Boolean|Specifies whether the comment has been published|28.0–31.0|
|`text`|String|Comment’s text|28.0–31.0|

