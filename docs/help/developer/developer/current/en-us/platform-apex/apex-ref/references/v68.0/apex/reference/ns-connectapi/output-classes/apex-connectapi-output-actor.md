---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14ba9cff2b60f544636b2fdd44e4e2b1257be4c68acc0c6f5a07d6c7786f2fbb
title: ConnectApi.Actor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-actor.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 836cf9521b3e22ef97b30d2529cabc4fd0412c9e7f19091589fa3975680fc75f
products:
  - Salesforce Platform
---

# ConnectApi.Actor

Actor.

This class is abstract.

Superclass of:

-   [ConnectApi.ActorWithId](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actorwithidoutput.md)
-   [ConnectApi.RecommendedObject](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recommended-object.md)
-   [ConnectApi.UnauthenticatedUser](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-unauth-user.md)

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`name`|String|Name of the actor, such as the group name.|28.0|
|`type`|String|One of the following: <ul><li>`file`</li><li>`group`</li><li>`recommendedObject` (version 34.0 and later)</li><li>`unauthenticateduser`</li><li>`user`</li><li>_record type name_—the name of the record type, such as `myCustomObject__c` or Account</li></ul>|28.0|

**See Also**  


-   [ConnectApi.CaseCommentCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-case-comment-capability.md)
-   [ConnectApi.EntityRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-entity-recommendation.md)
-   [ConnectApi.EditCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-edit-capability.md)
-   [ConnectApi.FeedEntitySummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-entity-summary.md)
-   [ConnectApi.FeedItem](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-item.md)
-   [ConnectApi.FeedItemSummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-item-summary.md)
-   [ConnectApi.Subscription](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-subscription.md)

