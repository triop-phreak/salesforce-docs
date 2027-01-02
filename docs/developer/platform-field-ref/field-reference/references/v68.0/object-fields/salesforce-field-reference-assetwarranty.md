---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 522d75f807cb94a1e8dcf8b200994f6c5004c317fdd4943b63f9a136ed0ecdd1
title: AssetWarranty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetwarranty.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetwarranty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87d46ed25b775f7926642e199fb54ac833f57304da962c63297ba072d4d8a3d3
products:
  - Salesforce Platform
---

# AssetWarranty

Defines the warranty terms applicable to an asset along with any exclusions and extensions. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetWarranty](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetwarranty.htm) in the *Automotive Cloud Developer Guide*, *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, *Object Reference for the Salesforce Platform*, and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`AssetWarrantyNumber`|Asset Warranty Number|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDate`|End Date|date| | | | |
|`ExchangeType`|Exchange Type|picklist| |40| | |
|`Exclusions`|Exclusions|textarea| |32000| | |
|`ExpensesCovered`|Expenses Covered|percent| | |5|2|
|`ExpensesCoveredEndDate`|Expenses Covered End Date|date| | | | |
|`Id`|Asset Warranty ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTransferable`|Transferable|boolean| | | | |
|`LaborCovered`|Labor Covered|percent| | |5|2|
|`LaborCoveredEndDate`|Labor Covered End Date|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`PartsCovered`|Parts Covered|percent| | |5|2|
|`PartsCoveredEndDate`|Parts Covered End Date|date| | | | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WarrantyTermId`|Warranty Term ID|reference| |18| | |
|`WarrantyType`|Warranty Type|picklist| |40| | |

## AssetWarrantyFeed

Feed tracking for AssetWarranty.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## AssetWarrantyHistory

History for tracked fields of AssetWarranty.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetWarrantyId`|Asset Warranty ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Asset Warranty History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

