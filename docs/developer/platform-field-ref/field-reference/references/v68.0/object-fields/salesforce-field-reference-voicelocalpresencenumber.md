---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f99c4bd8254cd06c66a2d919b5db566542745abad8a7f92f105aa3c8fc8b8933
title: VoiceLocalPresenceNumber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voicelocalpresencenumber.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voicelocalpresencenumber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5de71f93e619f68dd311f5133afd592d908abb6b04fc60c33c2231851600b4e9
products:
  - Salesforce Platform
---

# VoiceLocalPresenceNumber

Represents a phone number with the same area code as the person who’s being called.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceLocalPresenceNumber](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicelocalpresencenumber.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CountryCode`|Country Code|string| |10| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|VoiceLocalPresenceNumber ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastUsedDate`|Last Used Date|datetime| | | | |
|`PhoneNumber`|Phone Number|phone| |40| | |
|`Prefix`|Prefix|string| |10| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

