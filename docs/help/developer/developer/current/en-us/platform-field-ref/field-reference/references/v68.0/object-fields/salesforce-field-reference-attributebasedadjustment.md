---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ad89f19805ad3ad4e39bc12d2355aac922aae5c8d532b359d645827a75bbe0a
title: AttributeBasedAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-attributebasedadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-attributebasedadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe534deb805b43342b931f0cd1784fd0b26a089c36bd5ce2ad80f3308e9d9ad4
products:
  - Salesforce Platform
---

# AttributeBasedAdjustment

Represents the association between the product selling model and the price adjustment for product or service being sold based on its attributes. This object stores information about the attributes that define the price of the product or service, the discounts applied, along with its value for a given date range. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AttributeBasedAdjustment in the *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`AdjustmentValue`|Adjustment Value|double| | |18|6|
|`AttributeAdjConditionsHash`|Attribute Adj Conditions Hash|string| |255| | |
|`AttributeBasedAdjRuleId`|Attribute Based Adjustment Rule ID|reference| |18| | |
|`AttributeCount`|Attributes|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EffectiveFrom`|Effective From|datetime| | | | |
|`EffectiveTo`|Effective To|datetime| | | | |
|`Id`|Attribute Based Adjustment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PriceAdjustmentScheduleId`|Price Adjustment Schedule ID|reference| |18| | |
|`PricingTerm`|Pricing Term|int|9| | | |
|`PricingTermUnit`|Pricing Term Unit|picklist| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`ScheduleType`|Schedule Type|picklist| |255| | |
|`SellingModelType`|Selling Model Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## AttributeBasedAdjustmentFeed

Feed tracking for AttributeBasedAdjustment.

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

## AttributeBasedAdjustmentHistory

History for tracked fields of AttributeBasedAdjustment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeBasedAdjustmentId`|Attribute Based Adjustment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Attribute Based Adjustment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

