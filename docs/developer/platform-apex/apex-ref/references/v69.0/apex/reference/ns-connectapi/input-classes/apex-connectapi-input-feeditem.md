---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc868ef35317af02157e807051dcb9a62d4a99e3bd1e66007dc52ce9898712ed
title: ConnectApi.FeedItemInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-feeditem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feeditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad7a95b89c03b0242064c42b72793fe5bf2bfcd9003ba8aef1d97ea6828935b9
products:
  - Salesforce Platform
---

# ConnectApi.FeedItemInput

Used to create rich feed items, for example, feed items that include @mentions or files.

Subclass of [ConnectApi.FeedElementInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feed-element.md) as of version 31.0.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attachment`|[`ConnectApi.​Feed​Item​Attachment​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feeditematt.md)|Specifies the attachment for the feed item. The feed item type is inferred based on the provided attachment. **Important:** As of API version 32.0, use the inherited `capabilities` property.|Optional|28.0–31.0|
|`body`|[`ConnectApi.​Message​​Body​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-msgbody.md)|Message body. The body can contain up to 10,000 characters and 25 mentions. Because the character limit can change, clients should make a `describeSObjects()` call on the FeedItem or FeedComment object and look at the length of the `Body` or `CommentBody` field to determine the maximum number of allowed characters.<br/>If you specify `originalFeedElementId` to share a feed item, use the `body` property to add the first comment to the feed item.<br/>To edit this property in a feed item, use [`updateFeedElement(communityId, feedElementId, feedElement)`](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-chatterfeeds-static-methods.md#updatefeedelementcommunityid-feedelementid-feedelement). Editing feed posts is supported in version 34.0 and later.|Required unless the feed item has a link capability or a content capability.|28.0|
|`isBookmarked​​ByCurrentUser`|Boolean|Specifies if the new feed item should be bookmarked for the user (`true`) or not (`false`). **Important:** As of API version 32.0, use the `capabilities.bookmarks.isBookmarkedByCurrentUser` property.|Optional|28.0–31.0|
|`original​FeedElementId`|String|To share a feed element, specify its 18-character ID. **Important:** As of API version 39.0, use the `capabilities.feedEntity​Share.feedEntityId` property.|Optional|31.0–38.0|
|`original​FeedItemId`|String|To share a feed item, specify its 18-character ID. **Important:** In API version 32.0–38.0, use the `originalFeedElementId` property. In API version 39.0 and later, use the `capabilities.feedEntity​Share.feedEntityId` property.|Optional|28.0–31.0|
|`visibility`|[`ConnectApi.​FeedItem​VisibilityType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeditemvisibilitytype) Enum|Type of users who can see a feed item.<ul><li>`AllUsers`—Visibility is not limited to internal users.</li><li>`InternalUsers`—Visibility is limited to internal users.</li></ul><br/>Default values:<br/><ul><li>For external users, the default value is `AllUsers`. External users must use this value to see their posts.</li><li>For internal users, the default value is `InternalUsers`. Internal users can accept this value or use the value `AllUsers` to allow external users to see their posts.</li></ul><br/>If the parent of the feed item is a user, group, or direct message, the `visibility` of the feed item must be `AllUsers`.|Optional|28.0|

