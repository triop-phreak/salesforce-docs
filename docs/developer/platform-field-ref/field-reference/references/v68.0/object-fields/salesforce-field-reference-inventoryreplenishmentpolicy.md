---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60ab6d5c094170b321198563c47a48bb56c04bf5997fc683cd104684548754d7
title: InventoryReplenishmentPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inventoryreplenishmentpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inventoryreplenishmentpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37fc9a4b44ff729a246cf884fbe21f585f3b50b08d8827dbe7d6709ef2b430a3
products:
  - Salesforce Platform
---

# InventoryReplenishmentPolicy

Represents a policy for replenishing inventory when the inventory quantity reaches a minimum level. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InventoryReplenishmentPolicy in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`EffectiveEndDate`|Effective End Date|date| | | | |
|`EffectiveStartDate`|Effective Start Date|date| | | | |
|`Id`|Inventory Replenishment Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationReferenceRecordId`|LocationReferenceRecord ID|reference| |18| | |
|`MaximumInventoryQuantity`|Maximum Inventory Quantity|double| | |18|2|
|`MinimumInventoryQuantity`|Minimum Inventory Quantity|double| | |18|2|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductReferenceRecordId`|ProductReferenceRecord ID|reference| |18| | |
|`ReplenishmentAction`|Replenishment Action|picklist| |255| | |
|`ReplenishmentQuantityBasis`|Replenishment Quantity Basis|picklist| |255| | |
|`ReplenishmentQuantityFormula`|Replenishment Quantity Formula|textarea| |1000| | |
|`ReplenishmentSourceLocationId`|Location ID|reference| |18| | |
|`ReplenishmentSrcLocCriterion`|Replenishment Source Location Criterion|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InventoryReplenishmentPolicyHistory

History for tracked fields of InventoryReplenishmentPolicy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Inventory Replenishment Policy History ID|id| |18| | |
|`InventoryReplenishmentPolicyId`|Inventory Replenishment Policy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## InventoryReplenishmentPolicyShare

Sharing for InventoryReplenishmentPolicy.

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

