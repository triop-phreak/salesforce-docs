---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c968621d5067865899388620fee7096845fac6b00e34bac14c0d7452055f029f
title: VoiceUserLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voiceuserline.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voiceuserline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6d97686094b3e6af9bec3c88f979c2707268ac659bb045d2dcee73d33c5390e
products:
  - Salesforce Platform
---

# VoiceUserLine

Represents a user’s forwarding phone number.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceUserLine](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voiceuserline.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Voice User Line ID|id| |18| | |
|`IsCustomCallerIdNumber`|Is Custom CallerId Number|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsVerified`|Is Verified|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PhoneNumber`|PhoneNumber|phone| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`VendorVerifiedCallerIdKey`|Vendor Verified Caller ID Key|string| |255| | |
|`VoiceVendorInfoId`|Voice Vendor Info ID|reference| |18| | |

## VoiceUserLineShare

Sharing for VoiceUserLine.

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

