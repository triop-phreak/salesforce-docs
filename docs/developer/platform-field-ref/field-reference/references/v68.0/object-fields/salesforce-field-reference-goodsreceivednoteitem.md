---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1303092621005791de9ddd196ab58e122447666d350ffe9cdd9d31029adbb150
title: GoodsReceivedNoteItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-goodsreceivednoteitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-goodsreceivednoteitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3eb57016ee9e14d05ae4bb710302cf97997f30f31b5b600e8c437e5038c8e64
products:
  - Salesforce Platform
---

# GoodsReceivedNoteItem

Represents a single line entry on the Goods Received Note (GRN) that details the receiving status of a specific product. It records the total quantity received and indicates how many units were damaged, short-delivered, or received in excess of the purchase order. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GoodsReceivedNoteItem in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExcessQuantity`|Excess Quantity|double| | |18|0|
|`GoodsReceivedNoteId`|Goods Received Note ID|reference| |18| | |
|`Id`|Goods Received Note Item ID|id| |18| | |
|`InvSyncMessage`|Inventory Sync Message|textarea| |255| | |
|`InvSyncStatus`|Inventory Sync Status|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastSyncedInvReceivedQty`|Last Synced Inventory Received Quantity|double| | |18|0|
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Goods Received Note Item Number|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`PurchaseOrderItemNumberId`|Purchase Order Item ID|reference| |18| | |
|`QuantityOnInvoice`|Quantity on Invoice|double| | |18|0|
|`ReceivedQuantity`|Received Quantity|double| | |18|0|
|`ShortageQuantity`|Shortage Quantity|double| | |18|0|
|`StatusCode`|Status Code|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitofMeasureId`|Unit of Measure ID|reference| |18| | |

## GoodsReceivedNoteItemHistory

History for tracked fields of GoodsReceivedNoteItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GoodsReceivedNoteItemId`|Goods Received Note Item ID|reference| |18| | |
|`Id`|Goods Received Note Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

