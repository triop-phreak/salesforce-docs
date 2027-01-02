---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10a7e4c5da502a21d82cd9305515ba5c53daafb91ba15f19ebeea446bca00ec2
title: VideoCallParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-videocallparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-videocallparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb46ac2902669edfe11660fa913e0a98f40c8ab63a9133558ec45cdf3adcadf0
products:
  - Salesforce Platform
---

# VideoCallParticipant

Represents a participant in a video call. Participant information can come from the video call provider (for example, Zoom), or Salesforce. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VideoCallParticipant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_videocallparticipant.htm) in the *Agentforce Life Sciences Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Email`|Email|string| |255| | |
|`Id`|Video Call Participant ID|id| |18| | |
|`IsAllowed`|Allowed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JoinDateTime`|Join Date Time|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeaveDateTime`|Leave Date Time|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RelatedPersonId`|Related Person ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VideoCallId`|Video Call ID|reference| |18| | |

