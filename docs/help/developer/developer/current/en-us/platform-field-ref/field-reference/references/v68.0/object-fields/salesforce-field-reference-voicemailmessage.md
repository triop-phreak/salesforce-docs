---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79c39eb2da7128f5d337c3bbf40261c48b21955a27f34fadd8fe63fb1a89e9d3
title: VoiceMailMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voicemailmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voicemailmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62fb47513bc553ea0ab13d58a106ce5eebad0dd1788dd2810f18d7cade808a78
products:
  - Salesforce Platform
---

# VoiceMailMessage

Represents a prerecorded voicemail message.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceMailMessage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicemailmessage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DurationInSeconds`|Duration in Seconds|int|8| | | |
|`Id`|VoiceMailMessage ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MediaContentId`|Content Document ID|reference| |18| | |
|`Name`|VoiceMailMessage Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## VoiceMailMessageShare

Sharing for VoiceMailMessage.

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

