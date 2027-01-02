---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0add0774c01d74efe28ce91ba9f22c52020fbd087441252593fac118d5c217d
title: CustomPermission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-custompermission.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-custompermission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ea773b4c6ce90e36efffee64e4606accb178031a5b18051f3b3e3fac85b41aa
products:
  - Salesforce Platform
---

# CustomPermission

Represents a permission created to control access to a custom process or app, such as sending email. This object is available in API version 31.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CustomPermission](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_custompermission.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`ExternalClientApplicationId`|External Client Application ID|reference| |18| | |
|`Id`|Custom Permission ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLicensed`|License Required|boolean| | | | |
|`IsProtected`|Protected Component|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

