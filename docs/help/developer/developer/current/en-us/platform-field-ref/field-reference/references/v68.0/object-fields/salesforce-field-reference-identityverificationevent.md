---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa8d5e9b49c30ada43747d7d520cef794674808e08b472a2217b9aa3f41c5c9f
title: IdentityVerificationEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-identityverificationevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-identityverificationevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b986f66eb985c7808739e3ce63e555f2907e94ecda8681605a0a9dbd24031d71
products:
  - Salesforce Platform
---

# IdentityVerificationEvent

Tracks user identity verification events in your org. IdentityVerificationEvent is a big object that stores the event data when users are prompted to verify their identity. Available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see IdentityVerificationEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Activity`|User Activity|picklist| |255| | |
|`City`|City|string| |200| | |
|`Country`|Country|string| |200| | |
|`CountryIso`|Country Code|string| |3| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventDate`|Event Date|datetime| | | | |
|`EventGroup`|Verification Attempt|string| |255| | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`Id`|Identity Verification Event ID|id| |18| | |
|`Latitude`|Latitude|double| | |9|6|
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`Longitude`|Longitude|double| | |9|6|
|`Policy`|Triggered By|picklist| |255| | |
|`PostalCode`|Postal Code|string| |20| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`Remarks`|Activity Message|string| |255| | |
|`ResourceId`|Connected App ID|reference| |18| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`Subdivision`|Subdivision|string| |200| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |80| | |
|`VerificationMethod`|Method|picklist| |255| | |

