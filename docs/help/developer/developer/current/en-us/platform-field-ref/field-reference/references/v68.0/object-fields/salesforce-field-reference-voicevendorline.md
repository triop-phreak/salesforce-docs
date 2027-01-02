---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8adfa2daf458256eaf0b7599e9d6afd05ebb87f95da5eff832e2d9ad8896a850
title: VoiceVendorLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voicevendorline.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voicevendorline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a140179869e7e7f8d068855453742a16af4a4d713336955820b764e18a8fcab
products:
  - Salesforce Platform
---

# VoiceVendorLine

Represents a user’s phone number reserved with the vendor.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceVendorLine](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicevendorline.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CallUsageInSecondsLastMonth`|Call Usage in Seconds Last Month|int|8| | | |
|`ConversationChannelId`|Messaging Channel ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Voice Vendor Line ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPhoneTwilioVerified`|Is the phone number verified with Twilio and using STIR/SHAKEN|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PhoneNumber`|PhoneNumber|phone| |40| | |
|`ShouldRecord`|ShouldRecord|boolean| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`VoiceVendorInfoId`|Voice Vendor Info ID|reference| |18| | |

## VoiceVendorLineShare

Sharing for VoiceVendorLine.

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

