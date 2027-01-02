---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abdc451de48495db7b3b9edf6a36c152c6c5b6cfa5727e21999c2f975d604adb
title: CustomPermissionDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-custompermissiondependency.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-custompermissiondependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfe091283bb6c710901e54a8bb7b214e82b1e7426b66cd9ee6a91331b914b642
products:
  - Salesforce Platform
---

# CustomPermissionDependency

Represents the dependency between two custom permissions when one custom permission requires that you enable another custom permission. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CustomPermissionDependency](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_custompermissiondependency.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomPermissionId`|Custom Permission ID|reference| |18| | |
|`Id`|Custom Permission Dependency ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RequiredCustomPermissionId`|Custom Permission ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

