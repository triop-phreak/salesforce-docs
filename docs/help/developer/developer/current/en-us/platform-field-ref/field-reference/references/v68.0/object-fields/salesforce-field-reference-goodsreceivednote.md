---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c82238a7dcf7c78ef3693081a2265408c3a844815abadaa9a0e23b95aeae7d02
title: GoodsReceivedNote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-goodsreceivednote.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-goodsreceivednote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcf8d32c17061083f8d82e5c08b30cd06ceec12cd861ad0376d3a736da2153ec
products:
  - Salesforce Platform
---

# GoodsReceivedNote

Represents a record created by the buyer to confirm the delivery of goods from a supplier. It is used to verify that the received items match the purchase order. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GoodsReceivedNote in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GoodsReceivedDate`|Goods Received Date|datetime| | | | |
|`GoodsReceivedLocationId`|Location ID|reference| |18| | |
|`Id`|Goods Received Note ID|id| |18| | |
|`IsDeleted`|Is Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Goods Received Note Number|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PurchaseOrderId`|Purchase Order ID|reference| |18| | |
|`ReceivedById`|User ID|reference| |18| | |
|`ReceiverAccount`|Receiver Account|string| |40| | |
|`StatusCode`|Status Code|picklist| |255| | |
|`SupplierAccountId`|Account ID|reference| |18| | |
|`SupplierInvoiceNumber`|Supplier Invoice Number|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |

## GoodsReceivedNoteHistory

History for tracked fields of GoodsReceivedNote.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GoodsReceivedNoteId`|Goods Received Note ID|reference| |18| | |
|`Id`|Goods Received Note History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## GoodsReceivedNoteShare

Sharing for GoodsReceivedNote.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

