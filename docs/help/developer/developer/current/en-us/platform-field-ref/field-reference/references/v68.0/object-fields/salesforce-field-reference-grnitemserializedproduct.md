---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74d95867859c09c0ca2a8c83b7f85756ca6c40024d3b1bb5e55a5c6668b1fc8a
title: GRNItemSerializedProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-grnitemserializedproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-grnitemserializedproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e85743640a7dcc32188aab1b7c70e0cce7d521dd4ad8c5bfa927530b86e64b51
products:
  - Salesforce Platform
---

# GRNItemSerializedProduct

Represents an individual serialized unit received against a Goods Received Note (GRN) item, which associates a specific serial number with the receipt and indicates whether the unit is damaged.. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GRNItemSerializedProduct in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GoodsReceivedNoteItemId`|Goods Received Note Item ID|reference| |18| | |
|`GrnItemProductionBatchId`|Goods Received Note Item Production Batch ID|reference| |18| | |
|`Id`|Goods Received Note Item Serialized Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Goods Received Note Item Serialized Product Number|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductionBatchId`|Production Batch ID|reference| |18| | |
|`PurchaseOrderItemNumberId`|Purchase Order Item ID|reference| |18| | |
|`SerialNumber`|Serial Number|string| |255| | |
|`SerializedProductId`|Serialized Product ID|reference| |18| | |
|`StatusCode`|Status Code|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## GRNItemSerializedProductHistory

History for tracked fields of GRNItemSerializedProduct.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GRNItemSerializedProductId`|Goods Received Note Item Serialized Product ID|reference| |18| | |
|`Id`|Goods Received Note Item Serialized Product History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

