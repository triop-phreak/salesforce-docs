---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00a1e870ec076d735d53ba1023b942337f583f13a39049c4cbe9fb153a34a891
title: Territory2ObjSharingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-territory2objsharingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-territory2objsharingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 392c7431b1233bed51980b6e01da61bf3b43166ace4c745bcd94edd1a56f72eb
products:
  - Salesforce Platform
---

# Territory2ObjSharingConfig

Represents the sharing access level of objects assigned to a particular territory. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Territory2ObjSharingConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory2objsharingconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Access Level|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Territory2 Object Sharing Configuration ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2Id`|Territory ID|reference| |18| | |
|`TerritoryMgmtObjectConfigId`|Territory Management Object Configuration ID|reference| |18| | |

