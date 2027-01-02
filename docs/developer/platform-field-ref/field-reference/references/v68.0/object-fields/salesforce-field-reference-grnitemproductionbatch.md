---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5b8673fb63b9212d9ddec26fdb0f73a00e41cf76dcbf8fbae289c7744eac8a7
title: GRNItemProductionBatch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-grnitemproductionbatch.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-grnitemproductionbatch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d04dd5e056f18174005fd00cb70adc6b6a108848ac6f7fb000102c45b5c6327c
products:
  - Salesforce Platform
---

# GRNItemProductionBatch

Represents production batch level details for a Goods Received Note (GRN) item, including quantities received, accepted, and damaged for a specific batch number. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GRNItemProductionBatch in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchNumber`|Batch Number|string| |80| | |
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GoodsReceivedNoteItemId`|Goods Received Note Item ID|reference| |18| | |
|`Id`|Goods Received Note Item Production Batch ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastSyncedInvReceivedQty`|Last Synced Inventory Received Quantity|double| | |18|0|
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Goods Received Note Item Production Batch Number|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductionBatchId`|Production Batch ID|reference| |18| | |
|`PurchaseOrderItemNumberId`|Purchase Order Item ID|reference| |18| | |
|`ReceivedQuantity`|Received Quantity|double| | |18|0|
|`StatusCode`|Status Code|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitofMeasureId`|Unit of Measure ID|reference| |18| | |
|`UnusableQuantity`|Unusable Quantity|double| | |18|0|

## GRNItemProductionBatchHistory

History for tracked fields of GRNItemProductionBatch.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GRNItemProductionBatchId`|Goods Received Note Item Production Batch ID|reference| |18| | |
|`Id`|Goods Received Note Item Production Batch History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

