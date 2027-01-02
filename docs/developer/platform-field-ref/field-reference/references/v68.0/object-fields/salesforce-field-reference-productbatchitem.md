---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9433278e83ccdf99e3d58a30cf0e549f860513603cc3a73913d7cc51a2cbacbe
title: ProductBatchItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productbatchitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productbatchitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e280f276beafeabebb27451c93bc26c67382d8ad0d9c76bdd6e84da2c97dece
products:
  - Salesforce Platform
---

# ProductBatchItem

Represents the details about the product items in each batch. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductBatchItem in the *Agentforce Life Sciences Developer Guide* and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`Id`|Product Batch Item ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsProductionBatchActive`|Production Batch Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`ProductionBatchId`|Production Batch ID|reference| |18| | |
|`QuantityAvailable`|Quantity Available|double| | |16|2|
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |40| | |
|`RemainingQuantity`|Remaining Quantity|double| | |16|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductBatchItemHistory

History for tracked fields of ProductBatchItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Batch Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductBatchItemId`|Product Batch Item ID|reference| |18| | |

## ProductBatchItemShare

Sharing for ProductBatchItem.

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

