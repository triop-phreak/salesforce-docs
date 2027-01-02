---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 137a95f51ccdfb6f6613845a8019e6898fb30c287789dde595e46eef231a3a10
title: InventoryCountPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inventorycountplanitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inventorycountplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc9336c87ec1930e36ee5bdae73dd8920faa53cafdd79c270610379dbb2e26be
products:
  - Salesforce Platform
---

# InventoryCountPlanItem

Represents a product in an inventory plan. Inventory Count Plan Item is the child object of Inventory Count Plan. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InventoryCountPlanItem in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssigneeId`|User ID|reference| |18| | |
|`Comment`|Comment|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Inventory Count Plan Item ID|id| |18| | |
|`InventoryCountPlanId`|Inventory Count Plan ID|reference| |18| | |
|`IsBlindCount`|Is Blind Count|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`ProductReferenceRecordId`|ProductReferenceRecord ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InventoryCountPlanItemHistory

History for tracked fields of InventoryCountPlanItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Inventory Count Plan Item History ID|id| |18| | |
|`InventoryCountPlanItemId`|Inventory Count Plan Item ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

