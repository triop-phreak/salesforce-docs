---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ad72aed336fc6926e9601b46cf469646ab6e382d9e7a47502b41dc587304e34
title: ConnectApi.UpDownVoteCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-up-down-vote-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-up-down-vote-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba6011f4b8d89befac55c032be45f45761c6680ad67e16296fcebde567c17995
products:
  - Salesforce Platform
---

# ConnectApi.UpDownVoteCapability

If a feed post or comment has this capability, users can upvote or downvote it.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`downVoteCount`|Long|Number of downvotes.|41.0|
|`myVote`|[`ConnectApi.​UpDownVoteValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiupdownvotevalue)|Specifies the context user’s vote. Values are:<ul><li>`Down`</li><li>`None`</li><li>`Up`</li></ul>|41.0|
|`upVoteCount`|Long|Number of upvotes.|41.0|

**See Also**  


-   [ConnectApi.CommentCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment-capabilities.md)
-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

