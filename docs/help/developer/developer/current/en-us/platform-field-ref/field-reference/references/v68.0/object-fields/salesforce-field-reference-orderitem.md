---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f89568b1c66775cf260ca705cf69f8a3625a9e59f79b81bd3788275f0d72cb7
title: OrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13f296434c38e7fb5901f4d76c83430c70adcb8484bb6d66b18aa52644851a41
products:
  - Salesforce Platform
---

# OrderItem

Represents an order product that your organization sells.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedLineAmount`|Adjusted Product Subtotal|currency| | |18|2|
|`AdjustedLineAmtWithTax`|Adjusted Product Subtotal with Tax|currency| | |18|2|
|`AggregatedQuantity`|Aggregated Quantity|double| | |16|2|
|`AvailableQuantity`|Available Quantity|double| | |18|2|
|`BatchIdentifier`|Batch Identifier|string| |255| | |
|`BillingFrequency2`|Billing Frequency|picklist| |40| | |
|`BillingReference2`|Billing Reference|string| |80| | |
|`BillingTerm`|Billing Term|int|9| | | |
|`BindingInstanceTargetId`|BindingInstanceTarget ID|reference| |18| | |
|`ConstraintEngineNodeStatus__c`|ConstraintEngineNodeStatus|textarea| |5000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomProductName`|Custom Product Name|string| |80| | |
|`DeliveryRecipientAccountId`|Account ID|reference| |18| | |
|`Description`|Line Description|string| |255| | |
|`Discount`|Discount (Percentage)|percent| | |5|2|
|`DiscountAmount`|Discount (Amount)|currency| | |18|2|
|`DoesAutomaticallyRenew`|Automatically Renew|boolean| | | | |
|`EffectiveGrantDate`|Effective Grant Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`EndQuantity`|End Quantity|double| | |12|2|
|`EndTime`|End Time|time| | | | |
|`GrossUnitPrice`|Gross Unit Price|currency| | |18|2|
|`Id`|Order Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOrderItemLocked`|Is Order Product Locked|boolean| | | | |
|`IsPrimarySegment`|Is Primary Segment|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`LineNumber`|Line Number|int|9| | | |
|`ListPrice`|List Price|currency| | |18|2|
|`Margin`|Margin|percent| | |5|2|
|`MarginAmount`|Margin Amount|currency| | |18|2|
|`NetTotalPrice`|Net Total Price|currency| | |18|2|
|`NetUnitPrice`|Net Unit Price|currency| | |18|2|
|`OrderActionId`|Order Action ID|reference| |18| | |
|`OrderDeliveryGroupId`|Order Delivery Group ID|reference| |18| | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderItemGroupId`|Order Product Group ID|reference| |18| | |
|`OrderItemNumber`|Order Product Number|string| |30| | |
|`OrderItemRecipientId`|Order Product Recipient ID|reference| |18| | |
|`OriginalOrderItemId`|Original Order Item ID|reference| |18| | |
|`ParentOrderItemId`|Order Product ID|reference| |18| | |
|`PartnerDiscountPercent`|Partner Discount Percent|percent| | |5|2|
|`PartnerUnitPrice`|Partner Unit Price|currency| | |18|2|
|`PeriodBoundary`|Period Boundary|picklist| |40| | |
|`PeriodBoundaryDay`|Period Boundary Day|int|9| | | |
|`PeriodBoundaryStartMonth`|Period Boundary Start Month|picklist| |40| | |
|`PriceRevisionPolicyId`|Price Revision Policy ID|reference| |18| | |
|`PriceWaterfallIdentifier`|Price Waterfall Identifier|string| |80| | |
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`PricingSource`|Pricing Source|picklist| |40| | |
|`PricingTermCount`|Pricing Term Count|double| | |18|2|
|`Product2Id`|Product ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`ProrationPolicyId`|Proration Policy ID|reference| |18| | |
|`Quantity`|Quantity|double| | |18|2|
|`QuantityUnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`QuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`RampIdentifier`|Ramp Identifier|string| |255| | |
|`ReferencePrice`|Reference Price|currency| | |18|2|
|`RelatedOrderItemId`|Order Product ID|reference| |18| | |
|`ReplacementGroupId`|Order Product Group ID|reference| |18| | |
|`ReservedAtLocationId`|Reserved at Location ID|reference| |18| | |
|`RevenueCloudPackagingFlag`|Revenue Cloud Packaging Flag|string| |80| | |
|`RoundedLineAmount`|Product Subtotal (Rounded)|currency| | |18|2|
|`SegmentIdentifier`|Segment Identifier|string| |255| | |
|`SegmentName`|Segment Name|string| |255| | |
|`SegmentType`|Segment Type|picklist| |40| | |
|`ServiceDate`|Start Date|date| | | | |
|`ServiceDateTime`|Start Date Time|datetime| | | | |
|`ServiceEndTimeZone`|Start and End Time Zone|picklist| |40| | |
|`ServiceTime`|Start Time|time| | | | |
|`StartQuantity`|Start Quantity|double| | |12|2|
|`Status`|Status|picklist| |255| | |
|`SubscriptionTerm`|Subscription Term|int|9| | | |
|`SupplementalChangeType`|Supplemental Change Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |
|`TotalAdjustedLineTaxAmount`|Adjusted Product Subtotal Tax|currency| | |18|2|
|`TotalAdjustment`|Total Adjustment|percent| | |5|2|
|`TotalAdjustmentAmount`|Total Adjustments|currency| | |18|2|
|`TotalAdjustmentAmtWithTax`|Total Adjustments with Tax|currency| | |18|2|
|`TotalAdjustmentDistAmount`|Distributed Order Adjustments|currency| | |18|2|
|`TotalAdjustmentDistAmtWithTax`|Distributed Order Adjustments with Tax|currency| | |18|2|
|`TotalAdjustmentDistTaxAmount`|Distributed Order Adjustments Tax|currency| | |18|2|
|`TotalAdjustmentTaxAmount`|Total Adjustments Tax|currency| | |18|2|
|`TotalAmtWithTax`|Total Amount with Tax|currency| | |18|2|
|`TotalCost`|Total Cost|currency| | |18|2|
|`TotalLineAdjustmentAmount`|Product Adjustments|currency| | |18|2|
|`TotalLineAdjustmentTaxAmount`|Product Adjustments Tax|currency| | |18|2|
|`TotalLineAmount`|Product Subtotal|currency| | |18|2|
|`TotalLineTaxAmount`|Product Subtotal Tax|currency| | |18|2|
|`TotalMargin`|Total Margin|percent| | |5|2|
|`TotalMarginAmount`|Total Margin Amount|currency| | |18|2|
|`TotalPrice`|Total Price|currency| | |18|2|
|`TotalTaxAmount`|Total Tax|currency| | |18|2|
|`Type`|Type|picklist| |100| | |
|`TypeCode`|Type Code|picklist| |40| | |
|`UnitCost`|Unit Cost|currency| | |18|2|
|`UnitPrice`|Unit Price|currency| | |18|2|
|`UnitPriceUplift`|Unit Price Uplift|percent| | |5|2|
|`ValidationResult`|Validation Result|picklist| |40| | |

## OrderItemFeed

Feed tracking for OrderItem.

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

## OrderItemHistory

History for tracked fields of OrderItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Order Product History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrderItemId`|Order Product ID|reference| |18| | |

