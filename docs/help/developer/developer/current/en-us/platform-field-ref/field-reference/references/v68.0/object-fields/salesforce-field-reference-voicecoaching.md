---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6697bc7277355c9ecdc8ab2250c5ea461017cc6e24758605ecbb46a438ebf4e
title: VoiceCoaching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voicecoaching.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voicecoaching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24af37e94d673070380fffd3e009f9b7e24f40f65280b7f59e637dc756622b75
products:
  - Salesforce Platform
---

# VoiceCoaching

Represents a call that is using call monitoring.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceCoaching](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecoaching.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|VoiceCoaching Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedRecordId`|RelatedRecord ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TraineeId`|User ID|reference| |18| | |

## VoiceCoachingShare

Sharing for VoiceCoaching.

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

