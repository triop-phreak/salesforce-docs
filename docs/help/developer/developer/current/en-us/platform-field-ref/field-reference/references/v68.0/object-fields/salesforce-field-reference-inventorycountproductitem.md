---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 045b39b199df86e2930feaa579f8756f75f47c9c8daac922d3195d3a86ed06b9
title: InventoryCountProductItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inventorycountproductitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inventorycountproductitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3ee1e7f04701751464d9de932029c4782fa18b101c9ed40f7541a2301d232be
products:
  - Salesforce Platform
---

# InventoryCountProductItem

Represents the inventory count of a product at a location. Inventory Count Product Item is a child object of Inventory Count. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InventoryCountProductItem in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualEndDateTime`|Actual End Date|datetime| | | | |
|`ActualQuantity`|Actual Quantity|double| | |18|2|
|`ActualStartDateTime`|Actual Start Date|datetime| | | | |
|`AssigneeId`|Assignee ID|reference| |18| | |
|`Comment`|Comment|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DiscrepancyReasonType`|Discrepancy Reason Type|picklist| |40| | |
|`ExpectedQuantity`|Expected Quantity|double| | |18|2|
|`Id`|Inventory Count Product Item ID|id| |18| | |
|`InventoryAccuracy`|Inventory Accuracy|percent| | |18|2|
|`InventoryCountAssessmentId`|Inventory Count Assessment ID|reference| |18| | |
|`InventoryCountPlanItemId`|Inventory Count Plan Item ID|reference| |18| | |
|`IsBlindCount`|Blind Count|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSerializedProduct`|Serialized Product|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PlannedEndDateTime`|Planned End Date|datetime| | | | |
|`PlannedStartDateTime`|Planned Start Date|datetime| | | | |
|`Product`|Product|string| |40| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`QuantityUnitOfMeasure`|Quantity Unit of Measure|picklist| |40| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InventoryCountProductItemHistory

History for tracked fields of InventoryCountProductItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Inventory Count Product Item History ID|id| |18| | |
|`InventoryCountProductItemId`|Inventory Count Product Item ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

