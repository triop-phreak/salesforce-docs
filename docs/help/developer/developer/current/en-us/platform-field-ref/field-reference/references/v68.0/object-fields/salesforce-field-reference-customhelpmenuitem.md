---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49e1c1da8cda64619feabe75813f35f4760fb046346628c239a79ec51b7f0694
title: CustomHelpMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-customhelpmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-customhelpmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa17fd27dbd6c40b982f65f8b48f32b0fee7b06e01be7c87ed26d104cde203a0
products:
  - Salesforce Platform
---

# CustomHelpMenuItem

Represents the items within a section of the Lightning Experience help menu that the admin added to display custom, org-specific help resources. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CustomHelpMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_customhelpmenuitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Custom Help Menu Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`MasterLabel`|Item Label|string| |100| | |
|`ParentId`|Custom Help Menu Section ID|reference| |18| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

