---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64201ed9032136505c89a83e92ae775c8628b8dd5415618d468e6d6e0c5df101
title: VoiceCallRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voicecallrecording.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voicecallrecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 592707734fb61fe93c89572a9393a412f72d92b133e5c601294d9ad20aa8309d
products:
  - Salesforce Platform
---

# VoiceCallRecording

Represents a call recording in Salesforce Voice and Sales Dialer. Call recordings for Salesforce Voice with Amazon Connect and for Salesforce Voice with Partner Telephony from Amazon Connect are stored in S3 buckets on your Amazon Web Services (AWS) account and can be accessed via AWS. Call recordings for Sales Dialer are saved as files in Salesforce.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceCallRecording](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecallrecording.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DurationInSeconds`|Duration in Seconds|int|8| | | |
|`Id`|Voice Call Recording ID|id| |18| | |
|`IsConsented`|Is Consented|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MediaContentId`|Content Document ID|reference| |18| | |
|`Name`|Voice Call Recording Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VoiceCallId`|Voice Call ID|reference| |18| | |

