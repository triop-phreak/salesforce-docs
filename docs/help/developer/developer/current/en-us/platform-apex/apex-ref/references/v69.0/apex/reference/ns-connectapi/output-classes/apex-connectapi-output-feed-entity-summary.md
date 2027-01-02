---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84d87065cbf77dad806e87c6757121a9df5e22ff0d16cfb6b73914ec61b43b3d
title: ConnectApi.FeedEntitySummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-entity-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-entity-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1c7d373aeb005af879a691493d44db861159733cc333c8fb9047f57ee838400
products:
  - Salesforce Platform
---

# ConnectApi.FeedEntitySummary

The summary of a feed entity that is shared with a feed element.

This class is abstract.

Superclass of:

-   [ConnectApi.FeedItemSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-summary.md)
-   [ConnectApi.FeedEntityNotAvailableSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-entity-not-available-summary.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actor`|[`ConnectApi.Actor`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md#connectapiactor)|Entity that created the feed entity.|39.0|
|`body`|[`ConnectApi.​FeedBody`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-body.md#connectapifeedbody)|Information about the feed entity.|39.0|
|`createdDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z, when the entity was created.|39.0|
|`feedElementType`|[`ConnectApi.​FeedElementType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedelementtype)|Type of feed entity.<ul><li>`Bundle`—A container of feed elements. A bundle also has a body made up of message segments that can always be gracefully degraded to text-only values.</li><li>`FeedItem`—A feed item has a single parent and is scoped to oneExperience Cloud site or across all Experience Cloud sites. A feed item can have capabilities such as bookmarks, canvas, content, comment, link, poll. Feed items have a body made up of message segments that can always be gracefully degraded to text-only values.</li><li>`Recommendation`—A recommendation is a feed element with a recommendations capability. A recommendation suggests records to follow, groups to join, or applications that are helpful to the context user.</li></ul>|39.0|
|`id`|String|18-character ID of the feed entity.|39.0|
|`isEntityAvailable`|Boolean|Specifies whether the entity is available. If `false`, either the user doesn’t have access to the entity or the entity was deleted.|39.0|
|`parent`|[`ConnectApi.​ActorWithId`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actorwithidoutput.md#connectapiactorwithid)|Parent of the feed entity.|39.0|
|`relativeCreatedDate`|String|Relative created date, for example, “2h ago.”|39.0|
|`url`|String|URL to the feed entity.|39.0|

**See Also**  


-   [ConnectApi.FeedEntityShareCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-entity-share-capability.md)

