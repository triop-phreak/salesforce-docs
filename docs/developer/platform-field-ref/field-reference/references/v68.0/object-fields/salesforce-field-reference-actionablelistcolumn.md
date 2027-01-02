---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8fca52ed1aac7d7c33593ebbd3ea8f71e181c411bd64b05460dd9bb341e38f2
title: ActionableListColumn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionablelistcolumn.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionablelistcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0a319af88f013d1cf6b4560c8645c9681cc5a2bf89dd2317c4678d842243e89
products:
  - Salesforce Platform
---

# ActionableListColumn

Represents information about the columns in an actionable list. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActionableListColumn in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListId`|Actionable List ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayOrder`|Display Order|int|9| | | |
|`Id`|Actionable List Column ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ActionableListColumnHistory

History for tracked fields of ActionableListColumn.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListColumnId`|Actionable List Column ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Actionable List Column History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

