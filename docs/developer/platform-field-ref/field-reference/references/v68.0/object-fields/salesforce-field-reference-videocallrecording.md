---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f2a0b657f58c3cbfd1ed3a1fb1ac8e8fc6c1b702fbe04bf5602765f3fe80e56
title: VideoCallRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-videocallrecording.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-videocallrecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22889b86055c1ab1cf0da5d6c6ef3edcceacd8fe5517b9334bfefa0559050936
products:
  - Salesforce Platform
---

# VideoCallRecording

Represents a recording from a video call, such as a video recording, a voice recording, or a transcript. Video call recordings aren’t saved in Salesforce. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VideoCallRecording](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_videocallrecording.htm) in the *Agentforce Life Sciences Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DurationInSeconds`|Recording Duration|int|8| | | |
|`EndDateTime`|Video Call Recording Ended|datetime| | | | |
|`ExpirationDateTime`|Expiration Date Time|datetime| | | | |
|`ExternalRecordingKey`|External Recording Key|string| |255| | |
|`ExternalRecordingKeyLong`|External Recording Key for Long values|string| |1000| | |
|`FileSizeInByte`|File Size In Bytes|long|18| | | |
|`FileType`|File Type|string| |255| | |
|`Id`|Video Call Recording ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`StartDateTime`|Video Call Recording Started|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VideoCallRecordId`|Video Call ID|reference| |18| | |

