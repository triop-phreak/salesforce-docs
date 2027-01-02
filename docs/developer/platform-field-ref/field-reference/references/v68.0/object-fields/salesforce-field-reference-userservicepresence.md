---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2d40c3ff318be75027968d66e5d8c7ba278852bed10f2e58e2113c33ef3e7c5
title: UserServicePresence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userservicepresence.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userservicepresence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c875189ef8bc7d58b35a6ba1c15ed9a749575a7311ce55a5637103f32c72e90
products:
  - Salesforce Platform
---

# UserServicePresence

Represents a presence user’s real-time presence status. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserServicePresence](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userservicepresence.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AtCapacityDuration`|At Capacity Duration|int|9| | | |
|`AverageCapacity`|Average Capacity|double| | |10|2|
|`ConfiguredCapacity`|Configured Capacity|int|9| | | |
|`ConfiguredInterruptCapacity`|Configured Interruptible Capacity|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|User Presence ID|id| |18| | |
|`IdleDuration`|Idle Duration|int|9| | | |
|`IsAway`|Is Away|boolean| | | | |
|`IsCurrentState`|Is Current State|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ServicePresenceStatusId`|Service Presence Status ID|reference| |18| | |
|`StatusDuration`|Status Duration|int|9| | | |
|`StatusEndDate`|Status End Date|datetime| | | | |
|`StatusStartDate`|Status Start Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

## UserServicePresenceShare

Sharing for UserServicePresence.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

