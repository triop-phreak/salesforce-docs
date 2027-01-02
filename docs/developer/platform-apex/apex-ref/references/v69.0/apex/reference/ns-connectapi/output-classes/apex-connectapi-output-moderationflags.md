---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e29436d1416a742e4bf0aa458877b8c9f6df88758eeeb385221b88920d6351b7
title: ConnectApi.ModerationFlags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-moderationflags.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderationflags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ca0b28c187e4ce212c4860900f43bf782888f8540145681a6ac56f89b51a586
products:
  - Salesforce Platform
---

# ConnectApi.ModerationFlags

Information about the moderation flags on a feed item, comment, or file.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`flagCount`|Integer|Number of moderation flags on this feed item, comment, or file. If the context user is not a moderator, the property is `null`.|29.0|
|`flagCount​ByReason`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[`ConnectApi.​CommunityFlag​ReasonType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagreasontype), Integer>|Number of moderation flags categorized by reason. Values for `ConnectApi.CommunityFlagReasonType` are:<ul><li>`FlaggedByRule`—Moderation rule flagged the item.</li><li>`FlaggedBySystem`—Einstein flagged the item.</li><li>`FlaggedByUserAsInappropriate`—User flagged the item as inappropriate.</li><li>`FlaggedByUserAsSpam`—User flagged the item as spam.</li></ul>|40.0|
|`flaggedByMe`|Boolean|`true` if the context user flagged the feed item, comment, or file for moderation; `false` otherwise.|29.0|
|`flags`|[`ConnectApi.ModerationFlagsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderation-flags-collection.md)|Collection of flags.|40.0|

**See Also**  


-   [ConnectApi.Comment](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-comment.md)
-   [ConnectApi.File](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-file.md)
-   [ConnectApi.ModerationCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-moderation-capability.md)

