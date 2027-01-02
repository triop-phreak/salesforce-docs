---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 966b46c746710059b7b523c15d502f1ff65151df693f8cf80242da34c68e28d5
title: OrderItemAdjustmentLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemadjustmentlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemadjustmentlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef4bc9b9a23305dac3418e6e8d7a91ec0d85ad36cba064c01885110f15355b31
products:
  - Salesforce Platform
---

# OrderItemAdjustmentLineItem

An adjustment that has been made to an order item. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderItemAdjustmentLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemadjustmentlineitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentAction`|Adjustment Action|picklist| |255| | |
|`AdjustmentAmountScope`|Adjustment Amount Scope|picklist| |255| | |
|`AdjustmentBasisReferenceId`|Adjustment Basis Reference ID|reference| |18| | |
|`AdjustmentCauseId`|Adjustment Cause ID|reference| |18| | |
|`AdjustmentSource`|Adjustment Source|picklist| |255| | |
|`AdjustmentType`|Adjustment Type|picklist| |255| | |
|`AdjustmentValue`|Adjustment Value|double| | |18|0|
|`Amount`|Amount|currency| | |18|2|
|`AppliedAdjustmentAmount`|Applied Adjustment Amount|currency| | |18|2|
|`AppliedPromotionDate`|Applied Promotion Date|datetime| | | | |
|`CouponCode`|Coupon Code|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |2000| | |
|`Id`|Order Product Adjustment Line Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrderAdjustmentGroupId`|Order Adjustment Group ID|reference| |18| | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderItemId`|Order Product ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`RelatedAdjustmentLineItemId`|Order Product Adjustment Line Item ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmtWithTax`|Total Amount with Tax|currency| | |18|2|
|`TotalTaxAmount`|Total Tax|currency| | |18|2|

## OrderItemAdjustmentLineItemFeed

Feed tracking for OrderItemAdjustmentLineItem.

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

## OrderItemAdjustmentLineItemHistory

History for tracked fields of OrderItemAdjustmentLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Order Product Adjustment Line Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrderItemAdjustmentLineItemId`|Order Product Adjustment Line Item ID|reference| |18| | |

