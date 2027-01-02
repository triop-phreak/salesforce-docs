---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e55fe3eeb768481e5b7c402941b0e70c5faff7836f36680b6606c6e919271321
title: PresenceDeclineReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-presencedeclinereason.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-presencedeclinereason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 994f9719a21d4ef31363e85f42442a05d0b24630c2931e0c3e45dee034df1d48
products:
  - Salesforce Platform
---

# PresenceDeclineReason

Represents an Omni-Channel decline reason that agents can select when declining work requests. This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PresenceDeclineReason](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_presencedeclinereason.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Presence Decline Reason ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Presence Decline Reason Name|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

