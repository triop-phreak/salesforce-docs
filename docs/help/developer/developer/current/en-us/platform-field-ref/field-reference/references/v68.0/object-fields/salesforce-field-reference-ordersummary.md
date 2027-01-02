---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 934b27263391bed2388a19879cc1b59d178144ec8b7987f43f529aaef00839c5
title: OrderSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ordersummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ordersummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 775acf8a9db89eaacf781951db45bfe24ca8d6541041982ea163c67482cf7d9b
products:
  - Salesforce Platform
---

# OrderSummary

Represents the current properties and state of an order. Corresponds to one or more order objects, consisting of an original object and any change objects applicable to it. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummary.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActiveProcessExceptionCount`|Active Process Exception Count|int|9| | | |
|`BillToContactId`|Contact ID|reference| |18| | |
|`BillingAddress`|Billing Address|address| | | | |
|`BillingCity`|City|string| |40| | |
|`BillingCountry`|Country|string| |80| | |
|`BillingEmailAddress`|Billing Email Address|email| |80| | |
|`BillingGeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`BillingLatitude`|Latitude|double| | |18|15|
|`BillingLongitude`|Longitude|double| | |18|15|
|`BillingPhoneNumber`|Billing Phone Number|phone| |40| | |
|`BillingPostalCode`|Zip|string| |20| | |
|`BillingState`|State/Province|string| |80| | |
|`BillingStreet`|Address|textarea| |255| | |
|`BusinessModel`|Business Model|picklist| |255| | |
|`ChangeOrderId`|Change Order ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |1175| | |
|`EffectiveDate`|Effective Date|date| | | | |
|`ExternalCustomerIdReference`|External Customer Id Reference|string| |255| | |
|`ExternalReferenceIdentifier`|External Reference Identifier|string| |80| | |
|`GrandTotalAmount`|Total|currency| | |18|2|
|`Id`|Order Summary ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSuspended`|Suspended|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OperationInProgress`|Operation in Progress|picklist| |255| | |
|`OrderLifeCycleType`|Order Life Cycle Type|picklist| |255| | |
|`OrderManagementBillingType`|Order Management Billing Type|picklist| |255| | |
|`OrderNumber`|Order Summary Number|string| |255| | |
|`OrderProductLineCount`|Order Product Line Count|int|9| | | |
|`OrderedDate`|Ordered Date|datetime| | | | |
|`OriginalOrderId`|Original Order ID|reference| |18| | |
|`OriginalOrderName`|Original Order Name|string| |80| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PoDate`|PO Date|datetime| | | | |
|`PoNumber`|PO Number|string| |80| | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |
|`QuoteId`|Quote ID|reference| |18| | |
|`RoutingAttempts`|Routing Attempts|int|9| | | |
|`SalesChannelId`|Sales Channel ID|reference| |18| | |
|`SalesStoreId`|Sales Store ID|reference| |18| | |
|`SourceOrderSummaryId`|Order Summary ID|reference| |18| | |
|`SourceProcess`|Source Process|picklist| |255| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxLocaleType`|Tax Locale Type|picklist| |255| | |
|`TotalAdjDeliveryAmtWithTax`|Shipping with Tax|currency| | |18|2|
|`TotalAdjDistAmount`|Order Adjustments|currency| | |18|2|
|`TotalAdjDistAmountWithTax`|Order Adjustments with Tax|currency| | |18|2|
|`TotalAdjDistTaxAmount`|Order Adjustments Tax|currency| | |18|2|
|`TotalAdjFeeAmtWithTax`|Fees with Tax|currency| | |18|2|
|`TotalAdjProductAmtWithTax`|Subtotal with Tax|currency| | |18|2|
|`TotalAdjustedDeliveryAmount`|Shipping|currency| | |18|2|
|`TotalAdjustedDeliveryTaxAmount`|Shipping Tax|currency| | |18|2|
|`TotalAdjustedFeeAmount`|Fees|currency| | |18|2|
|`TotalAdjustedFeeTaxAmount`|Fees Tax|currency| | |18|2|
|`TotalAdjustedProductAmount`|Subtotal|currency| | |18|2|
|`TotalAdjustedProductTaxAmount`|Subtotal Tax|currency| | |18|2|
|`TotalAmount`|Pretax Subtotal|currency| | |18|2|
|`TotalDeliveryAdjDistAmount`|Order Shipping Adjustments|currency| | |18|2|
|`TotalDeliveryAdjDistAmtWithTax`|Order Shipping Adjustments with Tax|currency| | |18|2|
|`TotalDeliveryAdjDistTaxAmount`|Order Shipping Adjustments Tax|currency| | |18|2|
|`TotalDeliveryAmount`|Shipping Subtotal|currency| | |18|2|
|`TotalDeliveryAmountWithTax`|Shipping Subtotal With Tax|currency| | |18|2|
|`TotalDeliveryTaxAmount`|Shipping Subtotal Tax|currency| | |18|2|
|`TotalFeeAdjDistAmount`|Order Fee Adjustments|currency| | |18|2|
|`TotalFeeAdjDistAmtWithTax`|Order Fee Adjustments with Tax|currency| | |18|2|
|`TotalFeeAdjDistTaxAmount`|Order Fee Adjustments Tax|currency| | |18|2|
|`TotalFeeAmount`|Fee Subtotal|currency| | |18|2|
|`TotalFeeAmountWithTax`|Fee Subtotal With Tax|currency| | |18|2|
|`TotalFeeTaxAmount`|Fee Subtotal Tax|currency| | |18|2|
|`TotalProductAdjDistAmount`|Order Product Adjustments|currency| | |18|2|
|`TotalProductAdjDistAmtWithTax`|Order Product Adjustments with Tax|currency| | |18|2|
|`TotalProductAdjDistTaxAmount`|Order Product Adjustments Tax|currency| | |18|2|
|`TotalProductAmount`|Product Subtotal|currency| | |18|2|
|`TotalProductAmountWithTax`|Product Subtotal With Tax|currency| | |18|2|
|`TotalProductTaxAmount`|Product Subtotal Tax|currency| | |18|2|
|`TotalTaxAmount`|Tax|currency| | |18|2|

## OrderSummaryFeed

Feed tracking for OrderSummary.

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

## OrderSummaryShare

Sharing for OrderSummary.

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

