---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 441959030c6e2d365ccb7486c3f08fbac3aee9067038d034b02880ce3751e139
title: UiFormulaRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-uiformularule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-uiformularule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b5fb2d35dbc381a12062b947af51e6325e2ad8776c3360f37f11f3617f3d1c7
products:
  - Salesforce Platform
---

# UiFormulaRule

Represents a set of one or more filters that define the conditions under which a component displays on a Lightning page. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UiFormulaRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_uiformularule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociatedElementId`|Associated Element ID|reference| |18| | |
|`BooleanFilter`|Boolean Filter|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Formula`|Formula|textarea| |4000| | |
|`Id`|Ui Formula Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`ParentKeyPrefix`|Parent Key Prefix|string| |3| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

