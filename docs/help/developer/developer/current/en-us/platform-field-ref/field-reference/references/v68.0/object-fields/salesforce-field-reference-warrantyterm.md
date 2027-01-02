---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cd9a9c30f898518a12d82b98f39be998bb0e23a1cad66057a89fd608df7b39b
title: WarrantyTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-warrantyterm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-warrantyterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dacb0a522f981c0fc989c5d21186d5ddebe712ebb5a42cd2e958b7af134760d
products:
  - Salesforce Platform
---

# WarrantyTerm

Represents warranty terms defining the labor, parts, and expenses covered, along with any exchange options, provided to rectify issues with products. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WarrantyTerm](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_warrantyterm.htm) in the *Automotive Cloud Developer Guide*, *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Code`|Code|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`EffectiveStartDate`|Effective Start Date|picklist| |40| | |
|`ExchangeType`|Exchange Type|picklist| |40| | |
|`Exclusions`|Exclusions|textarea| |32000| | |
|`ExpensesCovered`|Expenses Covered|percent| | |5|2|
|`ExpensesCoveredDuration`|Expenses Covered Duration|int|4| | | |
|`ExpensesCoveredUnitOfTime`|Expenses Covered Unit of Time|picklist| |255| | |
|`Id`|Warranty Term ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTransferable`|Transferable|boolean| | | | |
|`LaborCovered`|Labor Covered|percent| | |5|2|
|`LaborCoveredDuration`|Labor Covered Duration|int|4| | | |
|`LaborCoveredUnitOfTime`|Labor Covered Unit of Time|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartsCovered`|Parts Covered|percent| | |5|2|
|`PartsCoveredDuration`|Parts Covered Duration|int|4| | | |
|`PartsCoveredUnitOfTime`|Parts Covered Unit of Time|picklist| |255| | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageCovered`|Usage Covered|int|9| | | |
|`UsageCoveredUomId`|Unit of Measure ID|reference| |18| | |
|`WarrantyDuration`|Warranty Duration|int|4| | | |
|`WarrantyTermName`|Warranty Term Name|string| |255| | |
|`WarrantyType`|Warranty Type|picklist| |40| | |
|`WarrantyUnitOfTime`|Warranty Unit Of Time|picklist| |255| | |

## WarrantyTermFeed

Feed tracking for WarrantyTerm.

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

## WarrantyTermHistory

History for tracked fields of WarrantyTerm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Warranty Term History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WarrantyTermId`|Warranty Term ID|reference| |18| | |

## WarrantyTermShare

Sharing for WarrantyTerm.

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

