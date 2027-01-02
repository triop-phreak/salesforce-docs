---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80350a9816a84008ebb483fc68b0bb406c06b26d6d1f325c9f8b0304487447b1
title: ConnectApi.ChatterGroupInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-chattergroupinput.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-chattergroupinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eb4735d04ea0e61ecd7aa4444105e8933d9e96cf9ee3d104af58f43c44609cd
products:
  - Salesforce Platform
---

# ConnectApi.ChatterGroupInput

Chatter group input.

|Property|Type|Description|Available|
|--------|----|-----------|---------|
|`announcement`|String|The 18-character ID of an announcement. <br/>An announcement displays in a designated location in the Salesforce UI until 11:59 p.m. on its expiration date, unless it’s deleted or replaced by another announcement.|31.0|
|`canHave​ChatterGuests`|Boolean|`true` if this group allows Chatter customers, `false` otherwise. After this property is set to `true`, it cannot be set to `false`.|29.0|
|`description`|String|The “Description” section of the group.|29.0|
|`information`|[`ConnectApi.​GroupInformation​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-groupinformationinput.md)|The “Information” section of a group. If the group is private, this section is visible only to members.|28.0|
|`isArchived`|Boolean|`true` if the group is archived, `false` otherwise. Defaults to `false`.|29.0|
|`isAuto​ArchiveDisabled`|Boolean|`true` if automatic archiving is turned off for the group, `false` otherwise. Defaults to `false`.|29.0|
|`name`|String|The name of the group.|29.0|
|`owner`|String|The ID of the group owner. This property is available for PATCH requests only.|29.0|
|`visibility`|[`ConnectApi.​GroupVisibilityType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupvisibilitytype)|Group visibility type.<ul><li>`PrivateAccess`—Only members of the group can see posts to this group.</li><li>`PublicAccess`—All users within the Experience Cloud site can see posts to this group.</li><li>`Unlisted`—Reserved for future use.</li></ul>|29.0|

**See Also**  


-   [createGroup(communityId, groupInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#creategroupcommunityid-groupinput)
-   [updateGroup(communityId, groupId, groupInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#updategroupcommunityid-groupid-groupinput)

