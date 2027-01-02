---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce7dbb8ade899c00706eb0f0d0a00492b57ed83e466280ade36b0254f25d629c
title: ConnectApi.FeedElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-element.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b4165df0e70fc1ce9d6b2fded8dbd9469d1dcadedd2afc5dadb15b835d952f9
products:
  - Salesforce Platform
---

# ConnectApi.FeedElement

Feed elements are the top-level items that a feed contains. Feeds are feed element containers.

This class is abstract.

Superclass of:

-   [ConnectApi.FeedItem](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item.md)
-   [ConnectApi.GenericFeedElement](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-generic-feed-element.md#connectapigenericfeedelement)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`body`|[`ConnectApi.​FeedBody`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-body.md)|Information about the feed element. **Important:** Use the `header.text` property as the default value for rendering text because the `body.text` property can be `null`.|22.0|
|`capabilities`|[`ConnectApi.​FeedElement​Capabilities`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capabilities.md)|A container for all capabilities that can be included with a feed element.|31.0|
|`createdDate`|Datetime|ISO 8601 format date string, for example, 2011-02-25T18:24:31.000Z.|31.0|
|`feedElementType`|[`ConnectApi.​FeedElementType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedelementtype)|Feed elements are the top-level objects that a feed contains. The feed element type describes the characteristics of that feed element. One of these values:<ul><li>`Bundle`—A container of feed elements. A bundle also has a body made up of message segments that can always be gracefully degraded to text-only values.</li><li>`FeedItem`—A feed item has a single parent and is scoped to oneExperience Cloud site or across all Experience Cloud sites. A feed item can have capabilities such as bookmarks, canvas, content, comment, link, poll. Feed items have a body made up of message segments that can always be gracefully degraded to text-only values.</li><li>`Recommendation`—A recommendation is a feed element with a recommendations capability. A recommendation suggests records to follow, groups to join, or applications that are helpful to the context user.</li></ul>|31.0|
|`header`|[`ConnectApi.​MessageBody`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-msg-body.md)|The header is the title of the post. This property contains renderable plain text for all the segments of the message. If a client doesn’t know how to render a feed element type, it should render this text.|31.0|
|`id`|String|18-character ID of the feed element.|22.0|
|`modifiedDate`|Datetime|ISO 8601 format date string, for example, 2011-02-25T18:24:31.000Z.|31.0|
|`parent`|[`ConnectApi.​ActorWithId`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actorwithidoutput.md)|Feed element’s parent|28.0|
|`relativeCreated​Date`|String|The created date formatted as a relative, localized string, for example, “17m ago” or “Yesterday.”|31.0|
|`url`|String|Connect REST API URL to this feed element.|22.0|

**See Also**  


-   [ConnectApi.Announcement](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-announcement.md)
-   [ConnectApi.FeedElementPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-page.md)
-   [ConnectApi.PinnedFeedElements](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-pinned-feed-element-collection.md)
-   [ConnectApi.QuestionAndAnswersSuggestions](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-question-and-answer-suggestion-collection.md)

