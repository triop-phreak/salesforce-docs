---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b7fbc06cfb8ba2b4a4ba7afa3cd141405389f117ba6645789988c0ea31b9402
title: FulfillmentOrderItemAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentorderitemadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentorderitemadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5eb11ca3cf233dc261c8b3c07d3750b9e2e3b6c509f3f076ef61ff3361e9894e
products:
  - Salesforce Platform
---

# FulfillmentOrderItemAdjustment

Represents a price adjustment on a FulfillmentOrderLineItem. Corresponds to an OrderItemAdjustmentLineSummary associated with the corresponding OrderItemSummary. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FulfillmentOrderItemAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorderitemadjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Adjustment|currency| | |18|2|
|`CampaignName`|Campaign Name|string| |255| | |
|`CouponName`|Coupon Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |2000| | |
|`FulfillmentOrderId`|Fulfillment Order ID|reference| |18| | |
|`FulfillmentOrderItemAdjustmentNumber`|Name|string| |255| | |
|`FulfillmentOrderLineItemId`|Fulfillment Order Product ID|reference| |18| | |
|`Id`|Fulfillment Order Item Adjustment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderItemAdjustLineSummaryId`|Order Product Adjustment Line Item Summary ID|reference| |18| | |
|`PromotionName`|Promotion Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmtWithTax`|Adjustment with Tax|currency| | |18|2|
|`TotalTaxAmount`|Tax|currency| | |18|2|

## FulfillmentOrderItemAdjustmentFeed

Feed tracking for FulfillmentOrderItemAdjustment.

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

