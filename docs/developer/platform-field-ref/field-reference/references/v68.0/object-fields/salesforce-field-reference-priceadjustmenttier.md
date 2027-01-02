---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e8856f3514f0f659e2392fb427a1cbfe1a67fb8d44176592f043ef3e29171db
title: PriceAdjustmentTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-priceadjustmenttier.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-priceadjustmenttier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b1015f915c3ccb109256d933db9571ade3f6639538c6152b0a286fff5d1c5bd
products:
  - Salesforce Platform
---

# PriceAdjustmentTier

Represents a discount tier in a price adjustment schedule. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PriceAdjustmentTier](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_priceadjustmenttier.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveFrom`|Effective From|datetime| | | | |
|`EffectiveTo`|Effective To|datetime| | | | |
|`Id`|Price Adjustment Tier ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LowerBound`|Lower Bound|double| | |18|0|
|`Name`|Price Adjustment Tier Name|string| |255| | |
|`PriceAdjustmentScheduleId`|Price Adjustment Schedule ID|reference| |18| | |
|`PricingTerm`|Pricing Term|int|9| | | |
|`PricingTermUnit`|Pricing Term Unit|picklist| |255| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`ScheduleType`|Schedule Type|picklist| |255| | |
|`SellingModelType`|Selling Model Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TierType`|Tier Type|picklist| |255| | |
|`TierValue`|Tier Value|double| | |18|6|
|`UpperBound`|Upper Bound|double| | |18|0|

## PriceAdjustmentTierFeed

Feed tracking for PriceAdjustmentTier.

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

## PriceAdjustmentTierHistory

History for tracked fields of PriceAdjustmentTier.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Price Adjustment Tier History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PriceAdjustmentTierId`|Price Adjustment Tier ID|reference| |18| | |

