---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa4992f91c2139e61786937823a550f8ba17224e5bb198d99bbf8319bd5e7ddd
title: InventoryCntSerializedProdt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inventorycntserializedprodt.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inventorycntserializedprodt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a59861457f6a3db9fbab5fc83dcbc212abefabae3b3756caffa890f021ee2b3
products:
  - Salesforce Platform
---

# InventoryCntSerializedProdt

Represents a serialized product in an inventory count. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InventoryCntSerializedProdt in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Inventory Count Serialized Product ID|id| |18| | |
|`InventoryCntProdtBatchItemId`|Inventory Count Product Batch Item ID|reference| |18| | |
|`InventoryCountAssessmentId`|Inventory Count Assessment ID|reference| |18| | |
|`InventoryCountProductItemId`|Inventory Count Product Item ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SerializedProductId`|Serialized Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InventoryCntSerializedProdtHistory

History for tracked fields of InventoryCntSerializedProdt.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Inventory Count Serialized Product History ID|id| |18| | |
|`InventoryCntSerializedProdtId`|Inventory Count Serialized Product ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

