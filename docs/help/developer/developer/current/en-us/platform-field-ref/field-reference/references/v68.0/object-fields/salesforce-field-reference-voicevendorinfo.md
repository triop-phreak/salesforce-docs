---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0da650a00ff680a520d527a821304c3c0cb4db0160b8b4fa08cad0719acd4fac
title: VoiceVendorInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voicevendorinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voicevendorinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a3028aefca24c21066d9c02f6c288b370913a9ff38720e2279da7c45e415793
products:
  - Salesforce Platform
---

# VoiceVendorInfo

Represents information about the Salesforce Voice or Sales Dialer provider’s vendor.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicevendorinfo.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorporateNumber`|Corporate Number|phone| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Voice Vendor Info ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsCallerIdTwilioVerified`|Is the caller ID phone number for the org verified with Twilio and using STIR/SHAKEN|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsStirShakenEnrolled`|Is the org using STIR/SHAKEN protocols from Twilio|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LocalPresenceDefaultNumber`|LocalPresence Default Number|phone| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TenantConfigVersion`|Tenant Configuration Version|string| |10| | |
|`VendorAccountKey`|Vendor Account Key|string| |255| | |
|`VendorProviderName`|Vendor Provider Name|string| |255| | |
|`VendorType`|Vendor Type|picklist| |255| | |

