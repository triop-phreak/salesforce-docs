---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 052dbc248a229e09ba5a66ea1b7000549aa56c72d60a96a3fe973958c626e955
title: RateAdjustmentByTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-rateadjustmentbytier.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-rateadjustmentbytier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff723813839c41c7a0823c3cb8abb6d155c68c2a31bbbb150dcbd2f11e0d9362
products:
  - Salesforce Platform
---

# RateAdjustmentByTier

Represents the adjustments for the rate of a resource that’s determined based on the specified tiers. This object stores information about the type of adjustment used, the value of the adjustment type, and any applicable boundaries. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RateAdjustmentByTier in the *Rate Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`AdjustmentValue`|Adjustment Value|double| | |18|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveFrom`|Effective From|datetime| | | | |
|`EffectiveTo`|Effective To|datetime| | | | |
|`Id`|Rate Adjustment By Tier ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LowerBound`|Lower Bound|double| | |18|6|
|`Name`|Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`RateCardEntryId`|Rate Card Entry ID|reference| |18| | |
|`RateCardEntryStatus`|Rate Card Entry Status|picklist| |255| | |
|`RateCardId`|Rate Card ID|reference| |18| | |
|`RateUnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`RateUnitOfMeasureName`|Rate Unit Of Measure Name|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UpperBound`|Upper Bound|double| | |18|6|
|`UsageResourceId`|Usage Resource ID|reference| |18| | |

## RateAdjustmentByTierFeed

Feed tracking for RateAdjustmentByTier.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## RateAdjustmentByTierHistory

History for tracked fields of RateAdjustmentByTier.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Rate Adjustment By Tier History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RateAdjustmentByTierId`|Rate Adjustment By Tier ID|reference| |18| | |

