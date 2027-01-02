---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 303e18b8601f466372d093bf65b0280622b5aeb7838f375203e7cb8c3df7409b
title: ReturnOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-returnorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-returnorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10caf36e4724774c1b2b873ea861550374a7e0f158b878d36a0db15d257da005
products:
  - Salesforce Platform
---

# ReturnOrderLineItem

Represents a specific product that is returned or repaired as part of a return order in Field service, or a specific order item that is returned as part of a return order in Order Management. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ReturnOrderLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorderlineitem.htm) in the *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`ChangeOrderItemId`|Order Product ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`DestinationLocationId`|Destination Location ID|reference| |18| | |
|`GrossUnitPrice`|Gross Unit Price|currency| | |18|2|
|`Id`|Return Order Line Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OrderItemId`|Order Product ID|reference| |18| | |
|`OrderItemSummaryId`|Order Product Summary ID|reference| |18| | |
|`ProcessingPlan`|Processing Plan|picklist| |40| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`ProductRequestLineItemId`|Product Request Line Item ID|reference| |18| | |
|`ProductServiceCampaignId`|Product Service Campaign ID|reference| |18| | |
|`ProductServiceCampaignItemId`|Product Service Campaign Item ID|reference| |18| | |
|`QuantityExpected`|Quantity Expected|double| | |18|0|
|`QuantityReceived`|Quantity Received|double| | |18|0|
|`QuantityRejected`|Quantity Rejected|double| | |18|0|
|`QuantityReturned`|Quantity Returned|double| | |18|2|
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |40| | |
|`ReasonForChangeText`|Reason for Change Text|string| |255| | |
|`ReasonForRejection`|Reason for Rejection|picklist| |40| | |
|`ReasonForReturn`|Reason For Return|picklist| |40| | |
|`RepaymentMethod`|Repayment Method|picklist| |40| | |
|`ReturnOrderId`|Return Order ID|reference| |18| | |
|`ReturnOrderLineItemNumber`|Return Order Line Item Number|string| |255| | |
|`SourceLocationId`|Source Location ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAdjustmentAmount`|Adjustments|currency| | |18|2|
|`TotalAdjustmentAmountWithTax`|Adjustments with Tax|currency| | |18|2|
|`TotalAdjustmentTaxAmount`|Adjustments Tax|currency| | |18|2|
|`TotalAmount`|Total with Tax|currency| | |18|2|
|`TotalLineAmount`|Line Subtotal|currency| | |18|2|
|`TotalLineAmountWithTax`|Line Subtotal with Tax|currency| | |18|2|
|`TotalLineTaxAmount`|Line Subtotal Tax|currency| | |18|2|
|`TotalPrice`|Pretax Total|currency| | |18|2|
|`TotalTaxAmount`|Tax|currency| | |18|2|
|`Type`|Type|picklist| |40| | |
|`TypeCode`|Type Code|picklist| |255| | |
|`UnitPrice`|Unit Price|currency| | |18|2|

## ReturnOrderLineItemFeed

Feed tracking for ReturnOrderLineItem.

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

## ReturnOrderLineItemHistory

History for tracked fields of ReturnOrderLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Return Order Line Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ReturnOrderLineItemId`|Return Order Line Item ID|reference| |18| | |

