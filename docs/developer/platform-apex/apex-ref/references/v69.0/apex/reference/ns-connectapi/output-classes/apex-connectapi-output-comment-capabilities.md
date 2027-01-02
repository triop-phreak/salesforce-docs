---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e511780f44868661d8edf2dd2a1ae7b8d5d4c01772c88f24a9ace84f9468892c
title: ConnectApi.CommentCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-comment-capabilities.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comment-capabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f2fd123d976f454442e0bf343ad0bf71cc89c402220fce04a5375e878db993d
products:
  - Salesforce Platform
---

# ConnectApi.CommentCapabilities

A set of capabilities on a comment.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`comments`|[`ConnectApi.CommentsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-comments-capability.md)|If a comment has this capability, it has threaded comments.|44.0|
|`content`|[`ConnectApi.ContentCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-capability.md#connectapicontentcapability)|If a comment has this capability, it has a file attachment.<br/>Most `ConnectApi.ContentCapability` properties are null if the content has been deleted from the feed element or if the access has changed to private.|32.0|
|`edit`|[`ConnectApi.EditCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-edit-capability.md)|If a comment has this capability, users who have permission can edit it.|34.0|
|`feedEntityShare`|[`ConnectApi.FeedEntityShareCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-entity-share-capability.md)|If a comment has this capability, a feed entity is shared with it.|42.0|
|`record`|[`ConnectApi.RecordCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-record-capability.md)|If a comment has this capability, it has a record attachment.|42.0|
|`status`|[`ConnectApi.StatusCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-status-capability.md)|If a comment has this capability, it has a status that determines its visibility.|38.0|
|`upDownVote`|[`ConnectApi.UpDownVoteCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-up-down-vote-capability.md)|If a comment has this capability, users can upvote or downvote it.|41.0|
|`verified`|[`ConnectApi.VerifiedCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-verified-capability.md)|If a comment has this capability, users with permission can mark it as verified or unverified.|41.0|

**See Also**  


-   [ConnectApi.Comment](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment.md)

