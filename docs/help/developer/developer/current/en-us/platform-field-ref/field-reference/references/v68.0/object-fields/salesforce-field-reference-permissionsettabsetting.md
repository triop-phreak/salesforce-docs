---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bda60e35ef5c968c671855bacf6059f16d2fba9c8e6eaac92a25a840701132c5
title: PermissionSetTabSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-permissionsettabsetting.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-permissionsettabsetting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63d09b0afee76bcfe3bc55bc544de1731e8e7ba176e83fbe19288a881bd75723
products:
  - Salesforce Platform
---

# PermissionSetTabSetting

Represents a permission set tab setting. Requires the View Setup permission. Use this object to query all tab settings of the permission set. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PermissionSetTabSetting](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_permissionsettabsetting.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|Permission Set Tab Setting ID|id| |18| | |
|`Name`|Tab Name|string| |60| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Visibility`|Visibility|picklist| |40| | |

