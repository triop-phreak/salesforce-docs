---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 907ccba267a44413cf34cdca13474c4d770af61f9c492bd992348685bcd1a8a8
title: ConnectApi.ChatterLikesCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chatter-likes-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-likes-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd7b60e3111ecc0f34181630070df8ddc350011ab2f4754e607a2edc2d82d87f
products:
  - Salesforce Platform
---

# ConnectApi.ChatterLikesCapability

If a feed element has this capability, the context user can like it. Exposes information about existing likes.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isLikedBy​CurrentUser`|Boolean|Indicates whether the feed element is liked by the context user (`true`) or not (`false`).|32.0|
|`page`|[`ConnectApi.​ChatterLikePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-like-page.md#connectapichatterlikepage)|Likes information for this feed element.|32.0|
|`likesMessage`|[`ConnectApi.​MessageBody`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-body.md#connectapimessagebody)|A message body that describes who likes the feed element.|32.0|
|`myLike`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|If the context user has liked the feed element, this property is a reference to the specific like, `null` otherwise.|32.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

