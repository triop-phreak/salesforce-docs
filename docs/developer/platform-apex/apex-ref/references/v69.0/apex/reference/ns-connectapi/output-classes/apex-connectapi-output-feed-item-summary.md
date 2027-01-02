---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d38f8701ee0465140fbdea8ea5a8e899f08faea74fca537a6248977ecf9c6e5
title: ConnectApi.FeedItemSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-item-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f7369e55ba1f1746186e7e86a3e3ec4fc3bd3aab0f4c0c621a88482aa55f04f
products:
  - Salesforce Platform
---

# ConnectApi.FeedItemSummary

A feed item summary.

Subclass of [ConnectApi.FeedEntitySummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-entity-summary.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`capabilities`|[`ConnectApi.​FeedElement​Capabilities`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capabilities.md#connectapifeedelementcapabilities)|Container for all capabilities that can be included with a feed item.|39.0|
|`header`|[`ConnectApi.​MessageBody`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-body.md#connectapimessagebody)|Title of the post. This property contains renderable plain text for all the message segments. If a client doesn’t know how to render a feed element type, it should render this text.|39.0|
|`modifiedDate`|Datetime|When the feed item was modified in the form of an ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|39.0|
|`originalFeedItem`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|Reference to the original feed item if this feed item is a shared feed item; otherwise, `null`.|39.0|
|`originalFeed​ItemActor`|[`ConnectApi.Actor`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md#connectapiactor)|If this feed item is a shared feed item, information about the original poster of the feed item; otherwise, `null`.|39.0|
|`photoUrl`|String|URL of the photo associated with the feed item.|39.0|
|`visibility`|[`ConnectApi.​FeedItemVisibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeditemvisibilitytype)|Specifies who can see a feed item. <ul><li>`AllUsers`—Visibility is not limited to internal users.</li><li>`InternalUsers`—Visibility is limited to internal users.</li></ul>|39.0|

