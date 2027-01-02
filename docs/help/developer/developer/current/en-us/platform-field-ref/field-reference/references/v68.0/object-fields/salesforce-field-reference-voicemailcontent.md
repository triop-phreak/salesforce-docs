---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0df4cf8113c9daaef6665237f084a62e04313ef9eb4b4af4220c0a5098633bb0
title: VoiceMailContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voicemailcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voicemailcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b02235c7c060d7f900d04700bcaa4d3c5a8e74dd2b62345c072728c81197725e
products:
  - Salesforce Platform
---

# VoiceMailContent

Represents a voicemail message left by a caller to the context user.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceMailContent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicemailcontent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DurationInSeconds`|Duration in Seconds|int|8| | | |
|`FirstHeardDateTime`|DateTime First Heard|datetime| | | | |
|`Id`|VoiceMailContent ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MediaContentId`|Content Document ID|reference| |18| | |
|`Name`|VoiceMailContent Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VoiceCallId`|Voice Call ID|reference| |18| | |

## VoiceMailContentShare

Sharing for VoiceMailContent.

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

