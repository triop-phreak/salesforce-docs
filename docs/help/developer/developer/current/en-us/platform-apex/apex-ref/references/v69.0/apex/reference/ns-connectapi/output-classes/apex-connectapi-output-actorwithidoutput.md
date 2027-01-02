---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 045f441b2369c8d85210f77f2b59485e158cee7218410ff579246b3ac2fad24f
title: ConnectApi.ActorWithId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-actorwithidoutput.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actorwithidoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 488f46c48374a7e4f6b0aaed0fcc31d17877a89cb905fac6896075cdbd19dac4
products:
  - Salesforce Platform
---

# ConnectApi.ActorWithId

Actor with ID.

This class is abstract.

Subclass of [ConnectApi.Actor](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md).

Superclass of:

-   [ConnectApi.AbstractRecordView](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstractrecordview.md)
-   [ConnectApi.ArticleSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-article-summary.md)
-   [ConnectApi.ChatterGroup](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-group.md)
-   [ConnectApi.ContentHubRepository](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-hub-repository.md)
-   [ConnectApi.File](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-file.md)
-   [ConnectApi.RelatedFeedPost](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-related-feed-post.md)
-   [ConnectApi.User](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user.md)

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|String|Actor’s 18-character ID|28.0|
|`motif`|[`ConnectApi.​Motif`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-motif.md)|An icon that identifies the actor as a user, group, file, or custom object. The icon isn’t the user or group photo, and it isn’t a preview of the file. The motif can also contain the object’s base color.|28.0|
|`mySubscription`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|If the context user is following the item, this contains information about the subscription, else returns `null`.|28.0|
|`url`|String|Connect REST API URL for the resource|28.0|

**See Also**  


-   [ConnectApi.FeedElement](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element.md)
-   [ConnectApi.FeedEntitySummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-entity-summary.md)
-   [ConnectApi.GroupRecord](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-grouprecord.md)
-   [ConnectApi.MentionSegment](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-mention-msg-seg.md)
-   [ConnectApi.RecordSummaryList](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recordsummarylist.md)

