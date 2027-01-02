---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 105edb014b1a49776f0c534615086f8123e6cc0601bc61cff1d2423af054dea8
title: QuoteLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotelineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotelineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6178bf604ed4244dcf2490dcb0438793efb06d2e6e5eefc8d0a833fa30b8bdcc
products:
  - Salesforce Platform
---

# QuoteLineItem

Represents a quote line item, which is a member of the list of Product2 products associated with a quote, along with other information about those line items on that quote. Available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [QuoteLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelineitem.htm) in the *Communications, Media, Energy and Utilities (CME) Developer Guide*, *Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregatedQuantity`|Aggregated Quantity|double| | |16|2|
|`BatchIdentifier`|Batch Identifier|string| |255| | |
|`BillingFrequency`|Billing Frequency|picklist| |255| | |
|`BillingReference`|Billing Reference|string| |80| | |
|`BillingTerm`|Billing Term|int|9| | | |
|`BindingInstanceTargetId`|BindingInstanceTarget ID|reference| |18| | |
|`ConstraintEngineNodeStatus__c`|ConstraintEngineNodeStatus|textarea| |5000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomProductName`|Custom Product Name|string| |255| | |
|`Description`|Line Item Description|string| |255| | |
|`Discount`|Discount (Percentage)|percent| | |5|2|
|`DiscountAmount`|Discount (Amount)|currency| | |18|2|
|`DoesAutomaticallyRenew`|Automatically Renew|boolean| | | | |
|`EffectiveGrantDate`|Effective Grant Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`EndQuantity`|End Quantity|double| | |12|2|
|`EndTime`|End Time|time| | | | |
|`HasQuantitySchedule`|Has Quantity Schedule|boolean| | | | |
|`HasRevenueSchedule`|Has Revenue Schedule|boolean| | | | |
|`HasSchedule`|Schedule|boolean| | | | |
|`Id`|Quote Line Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimarySegment`|Is Primary Segment|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`LineNumber`|Line Item Number|string| |255| | |
|`ListPrice`|List Price|currency| | |18|2|
|`Margin`|Margin|percent| | |5|2|
|`MarginAmount`|Margin Amount|currency| | |18|2|
|`NetTotalPrice`|Net Total Price|currency| | |18|2|
|`NetUnitPrice`|Net Unit Price|currency| | |18|2|
|`OpportunityLineItemId`|Line Item ID|reference| |18| | |
|`ParentQuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`PartnerDiscountPercent`|Partner Discount Percent|percent| | |5|2|
|`PartnerUnitPrice`|Partner Unit Price|currency| | |18|2|
|`PeriodBoundary`|Period Boundary|picklist| |255| | |
|`PeriodBoundaryDay`|Period Boundary Day|int|9| | | |
|`PeriodBoundaryStartMonth`|Period Boundary Start Month|picklist| |255| | |
|`PriceRevisionPolicyId`|Price Revision Policy ID|reference| |18| | |
|`PriceWaterfallIdentifier`|Price Waterfall Identifier|string| |80| | |
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`PricingContractId`|Contract ID|reference| |18| | |
|`PricingSource`|Pricing Source|picklist| |255| | |
|`PricingTerm`|Pricing Term|int|9| | | |
|`PricingTermCount`|Pricing Term Count|double| | |18|2|
|`PricingTermUnit`|Pricing Term Unit|picklist| |255| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductInstanceIdentifier`|Product Instance Identifier|string| |255| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`ProrationPolicyId`|Proration Policy ID|reference| |18| | |
|`Quantity`|Quantity|double| | |12|2|
|`QuantityUnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`QuoteActionId`|Quote Action ID|reference| |18| | |
|`QuoteId`|Quote ID|reference| |18| | |
|`QuoteLineGroupId`|Quote Line Group ID|reference| |18| | |
|`QuoteLineItemRecipientId`|Quote Line Item Recipient ID|reference| |18| | |
|`QuoteRecipientGroupId`|Quote Recipient Group ID|reference| |18| | |
|`RampIdentifier`|Ramp Identifier|string| |255| | |
|`RecipientScaledQuantity`|Recipient Scaled Quantity|int|9| | | |
|`RelatedQuoteLineItemId`|Quote Line Item ID|reference| |18| | |
|`ReplacementGroupId`|Quote Line Group ID|reference| |18| | |
|`RevenueCloudPackagingFlag`|Revenue Cloud Packaging Flag|string| |255| | |
|`SegmentIdentifier`|Segment Identifier|string| |255| | |
|`SegmentName`|Segment Name|string| |255| | |
|`SegmentType`|Segment Type|picklist| |255| | |
|`SellingModelType`|Selling Model Type|picklist| |255| | |
|`ServiceDate`|Date|date| | | | |
|`SortOrder`|Sort Order|int|9| | | |
|`StartDate`|Start Date|date| | | | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`StartEndTimeZone`|Start and End Time Zone|picklist| |255| | |
|`StartQuantity`|Start Quantity|double| | |12|2|
|`StartTime`|Start Time|time| | | | |
|`Status`|Status|picklist| |40| | |
|`SubscriptionTerm`|Subscription Term|int|9| | | |
|`SubscriptionTermUnit`|Subscription Term Unit|picklist| |255| | |
|`Subtotal`|Subtotal|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |
|`TotalAdjustment`|Total Adjustment|percent| | |5|2|
|`TotalAdjustmentAmount`|Total Adjustment Amount|currency| | |18|2|
|`TotalCost`|Total Cost|currency| | |18|2|
|`TotalLineAmount`|Total Line Amount|currency| | |18|2|
|`TotalMargin`|Total Margin|percent| | |5|2|
|`TotalMarginAmount`|Total Margin Amount|currency| | |18|2|
|`TotalPrice`|Total Price|currency| | |18|2|
|`TotalPriceWithTax`|Total Price with Tax|currency| | |18|2|
|`TotalTaxAmount`|Total Tax Amount|currency| | |18|2|
|`UnitCost`|Unit Cost|currency| | |18|2|
|`UnitPrice`|Sales Price|currency| | |18|2|
|`UnitPriceUplift`|Unit Price Uplift|percent| | |5|2|
|`ValidationResult`|Validation Result|picklist| |255| | |
|`Visibility`|Visibility|picklist| |255| | |

## QuoteLineItemHistory

History for tracked fields of QuoteLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|QuoteLineItem History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`QuoteLineItemId`|Quote Line Item ID|reference| |18| | |

