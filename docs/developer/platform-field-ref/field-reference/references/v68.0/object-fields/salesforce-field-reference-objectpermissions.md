---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d499b7bf07575dd0025a1e6f7f21d33322227846ef47dda8c96d3048be641c56
title: ObjectPermissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectpermissions.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectpermissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef0c7cfe17c996e3ed9298ae97898d03332555e41cb3d461ca8aced4e0199713
products:
  - Salesforce Platform
---

# ObjectPermissions

Represents the enabled object permissions for the parent PermissionSet. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ObjectPermissions](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_objectpermissions.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|ObjectPermissions ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`PermissionsCreate`|Create Records|boolean| | | | |
|`PermissionsDelete`|Delete Records|boolean| | | | |
|`PermissionsEdit`|Edit Records|boolean| | | | |
|`PermissionsModifyAllRecords`|Edit All Records|boolean| | | | |
|`PermissionsRead`|Read Records|boolean| | | | |
|`PermissionsViewAllFields`|ViewAllFields|boolean| | | | |
|`PermissionsViewAllRecords`|Read All Records|boolean| | | | |
|`SobjectType`|SObject Type Name|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

