---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 843e3cbcb04f3d1130d4d6e76c918d52bb8df60f64ec10345de64d32fccf019c
title: PersonAccountOwnerPowerUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-personaccountownerpoweruser.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-personaccountownerpoweruser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcd20284789ab7b5eaae933f71fce7bfebf907459e5cd024c7389292c2684b2a
products:
  - Salesforce Platform
---

# PersonAccountOwnerPowerUser

Represents a user who can own more than 50,000 customer or partner portal accounts. Person account owner power users can own a large number of either customer or partner users. Their role can’t be changed and they must be at the root of the role hierarchy. Person account owner power user objects can't be created if deferred sharing is turned on for your org. Person account owner power user objects can be created while deferred sharing is turned off for an org. Deferred sharing can be turned back on after person account owner power user objects have been created. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PersonAccountOwnerPowerUser](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_personaccountownerpoweruser.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Person Account Owner Power User ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`PortalType`|Portal Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

