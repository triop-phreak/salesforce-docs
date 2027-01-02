---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3f58bc94f2c521d576805c954875fc6e8c69ee21280ec09ca8ddf7ffc225104
title: ProductionBatch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productionbatch.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productionbatch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf5fcf0f084370bd73b97525a24c37759dc640a0dcc4e7f1c4b40e17099b84c5
products:
  - Salesforce Platform
---

# ProductionBatch

Represents the batch of homogeneous products manufactured in the same production line. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductionBatch in the *Agentforce Life Sciences Developer Guide* and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchCreatedDate`|Batch Created Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreationLocationId`|Creation Location ID|reference| |18| | |
|`Description`|Description|textarea| |255| | |
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`Id`|Production Batch ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ManufacturedDate`|Manufactured Date|datetime| | | | |
|`ManufacturingLocationId`|Manufacturing Location ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OriginType`|Origin Type|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueIdentificationNumber`|Unique Identification Number|string| |255| | |

## ProductionBatchHistory

History for tracked fields of ProductionBatch.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Production Batch History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductionBatchId`|Production Batch ID|reference| |18| | |

## ProductionBatchShare

Sharing for ProductionBatch.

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

