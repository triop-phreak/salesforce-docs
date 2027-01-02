---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11aae72515d9871a31774e0d22e19e5f9840e01a4f5852e5751c4f8d24bb8c56
title: FieldPermissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fieldpermissions.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fieldpermissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c1efe9032ca56504a152c06f50b2bb521ef7d66f43eb215b5f994872ab267e4
products:
  - Salesforce Platform
---

# FieldPermissions

Represents the enabled field permissions for the parent PermissionSet. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FieldPermissions](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fieldpermissions.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Field`|Field Name|picklist| |40| | |
|`Id`|Field Permissions ID|id| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PermissionsEdit`|Edit Field|boolean| | | | |
|`PermissionsRead`|Read Field|boolean| | | | |
|`SobjectType`|SObject Type Name|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

