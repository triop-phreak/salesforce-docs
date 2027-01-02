---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 720c30965569984b3eaf0c4ffab9260110906bad4a01910ce404189eeb7310ee
title: ConnectApi.ModerationFlagItemDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-moderation-flag-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-moderation-flag-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f79ae363feca1e2cc7eaab2cd5fcac861d1ac7b36c8da02ebee6cffb4913fc1b
products:
  - Salesforce Platform
---

# ConnectApi.ModerationFlagItemDetail

Flag details on a feed item, comment, or file.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`createdBy`|String|ID of the user who flagged the item.|40.0|
|`createdDate`|Datetime|Date when the item was flagged.|40.0|
|`id`|String|ID of the moderation flag.|40.0|
|`moderationType`|[`ConnectApi.​CommunityFlagType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagtype)|Type of moderation flag. Values are:<ul><li>`FlagAsInappropriate`—Flag for inappropriate content.</li><li>`FlagAsSpam`—Flag for spam.</li></ul>|40.0|
|`note`|String|Note from user who flagged the item.|40.0|
|`visibility`|[`ConnectApi.​CommunityFlag​Visibility`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunityflagvisibility)|Visibility behavior of a flag for various user types. Values are:<ul><li>`ModeratorsOnly`—The flag is visible only to users with moderation permissions on the flagged element or item.</li><li>`SelfAndModerators`—The flag is visible to the creator of the flag and to users with moderation permissions on the flagged element or item.</li></ul>|40.0|

**See Also**  


-   [ConnectApi.ModerationFlagsCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-moderation-flags-collection.md)

