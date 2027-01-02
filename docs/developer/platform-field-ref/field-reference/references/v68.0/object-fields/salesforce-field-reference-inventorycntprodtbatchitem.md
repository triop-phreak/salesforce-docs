---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 360a147540796e567e5c019bc3f4aee8726812746f4636135791a2a99bc6f94d
title: InventoryCntProdtBatchItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inventorycntprodtbatchitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inventorycntprodtbatchitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2793f877504f6f7b13aff6ced6c12c08c30808154044c152710ff37e20d58be7
products:
  - Salesforce Platform
---

# InventoryCntProdtBatchItem

Represents the inventory count of a batch of a product at a location. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InventoryCntProdtBatchItem in the *Agentforce Life Sciences Developer Guide* and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualEndDateTime`|Actual End Date|datetime| | | | |
|`ActualQuantity`|Actual Quantity|double| | |18|0|
|`ActualStartDateTime`|Actual Start Date|datetime| | | | |
|`AssigneeId`|Assignee ID|reference| |18| | |
|`Comment`|Comment|textarea| |32768| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DiscrepancyReasonType`|Discrepancy Reason Type|picklist| |40| | |
|`ExpectedQuantity`|Expected Quantity|double| | |18|0|
|`Id`|Inventory Count Product Batch Item ID|id| |18| | |
|`InventoryCountAssessmentId`|Inventory Count Assessment ID|reference| |18| | |
|`InventoryCountProductItemId`|Inventory Count Product Item ID|reference| |18| | |
|`IsBlindCount`|Blind Count|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDiscrepancyInQuantity`|Discrepancy In Quantity|boolean| | | | |
|`IsSerializedProduct`|Serialized Product|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`ProductBatchItemId`|Product Batch Item ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`ProductionBatchId`|Production Batch ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InventoryCntProdtBatchItemHistory

History for tracked fields of InventoryCntProdtBatchItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Inventory Count Product Batch Item History ID|id| |18| | |
|`InventoryCntProdtBatchItemId`|Inventory Count Product Batch Item ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

