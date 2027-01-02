---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c441c028354f077ec0ba6bf48701fb2c94c590708140a8beafbb1bc3f5ed6b0
title: VoiceCallQualityFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voicecallqualityfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voicecallqualityfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdaeb34a10605ea6402fa8014cded442b7e4a6d2206f21cfb448469e3d4386a7
products:
  - Salesforce Platform
---

# VoiceCallQualityFeedback

Represents feedback given by a Sales Dialer user about the quality of a VoiceCall .

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceCallQualityFeedback](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecallqualityfeedback.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FeedbackText`|Feedback Text|textarea| |32000| | |
|`FeedbackType`|Feedback Type|string| |255| | |
|`Id`|VoiceCallQualityFeedback ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VoiceCallId`|Voice Call ID|reference| |18| | |

## VoiceCallQualityFeedbackShare

Sharing for VoiceCallQualityFeedback.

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

