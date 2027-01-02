---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5ad675902eff74253f9965e0a5a360e0f1d516a47ab49eb68b7698ecc6c5c18
title: PromotionQualifier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promotionqualifier.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promotionqualifier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67549343ca2b232bf394ea0581954ce1ded37b6742671f33e37d62672e5d6795
products:
  - Salesforce Platform
---

# PromotionQualifier

Represents the product, product category, or order that you want to target with your promotion qualifier in a B2B or D2C store. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PromotionQualifier](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promotionqualifier.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApproachingDiscountThreshold`|Approaching Discount Threshold|currency| | |18|2|
|`AreSubcategoriesIncluded`|Include subcategories|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Promotion Qualifier ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MinimumAmount`|Minimum Amount|currency| | |18|2|
|`MinimumQuantity`|Minimum Quantity|double| | |18|4|
|`Name`|Promotion Qualifier Name|string| |255| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`PromotionTierId`|Promotion Tier ID|reference| |18| | |
|`QualifierId`|Qualifier ID|reference| |18| | |
|`QualifierOperator`|Qualifier Operator|picklist| |255| | |
|`QualifierProductCategoryName`|Qualifier Category Name|string| |200| | |
|`QualifierProductName`|Qualifier Product Name|string| |255| | |
|`QualifierProductSku`|Qualifier Product SKU|string| |180| | |
|`QualifierRuleCriteriaType`|Qualifier Rule Criteria Type|picklist| |255| | |
|`QualifierType`|Qualifier Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PromotionQualifierFeed

Feed tracking for PromotionQualifier.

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

## PromotionQualifierHistory

History for tracked fields of PromotionQualifier.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Promotion Qualifier History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PromotionQualifierId`|Promotion Qualifier ID|reference| |18| | |

