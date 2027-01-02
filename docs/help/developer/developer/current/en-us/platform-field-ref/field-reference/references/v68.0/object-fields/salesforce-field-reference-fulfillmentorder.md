---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 308189fe95096560951df6137b43d5ae0aefa04cc5f858d893508a3fd98a4d18
title: FulfillmentOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentorder.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2b1d8e3334a9505a72756aea01e9bed297077ce6fd80f6c3a72f1f3bd0439c2
products:
  - Salesforce Platform
---

# FulfillmentOrder

Represents a group of products, fees, and delivery charges on a single order that share the same fulfillment location, delivery method, and recipient. The FulfillmentOrderLineItems belonging to a FulfillmentOrder are associated with OrderItemSummary objects belonging to a single OrderSummary. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FulfillmentOrder](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fulfillmentorder.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActivatedDate`|Activated Date|datetime| | | | |
|`BillToContactId`|Contact ID|reference| |18| | |
|`ClosedDate`|Closed Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeliveryDate`|Delivery Date|datetime| | | | |
|`DeliveryMethodId`|Delivery Method ID|reference| |18| | |
|`FulfilledFromLocationId`|Fulfilled From Location ID|reference| |18| | |
|`FulfilledToAddress`|Fulfilled To Address|address| | | | |
|`FulfilledToCity`|City|string| |40| | |
|`FulfilledToCountry`|Country|string| |80| | |
|`FulfilledToEmailAddress`|Fulfilled To Email Address|email| |80| | |
|`FulfilledToGeocodeAccuracy`|Fulfilled To Geocode Accuracy|picklist| |40| | |
|`FulfilledToLatitude`|Latitude|double| | |18|15|
|`FulfilledToLongitude`|Longitude|double| | |18|15|
|`FulfilledToName`|Order Recipient|string| |255| | |
|`FulfilledToPhone`|Fulfilled To Phone|phone| |40| | |
|`FulfilledToPostalCode`|Zip|string| |20| | |
|`FulfilledToState`|State/Province|string| |80| | |
|`FulfilledToStreet`|Address|textarea| |255| | |
|`FulfillmentOrderNumber`|Fulfillment Order Number|string| |255| | |
|`GrandTotalAmount`|Total with Tax|currency| | |18|2|
|`Id`|Fulfillment Order ID|id| |18| | |
|`InvoiceId`|Invoice ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsReship`|Reship|boolean| | | | |
|`IsSuspended`|Is Suspended|boolean| | | | |
|`ItemCount`|Total Quantity|double| | |18|0|
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessingTimeInMinutes`|Processing Time In Minutes|int|9| | | |
|`RoutingReference`|Routing Reference|string| |255| | |
|`StartFulfillmentDate`|Start Fulfillment Date|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusCategory`|Status Category|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxLocaleType`|Tax Locale Type|picklist| |255| | |
|`TotalAdjustmentAmount`|Product Adjustments|currency| | |18|2|
|`TotalAdjustmentAmtWithTax`|Product Adjustments with Tax|currency| | |18|2|
|`TotalAdjustmentTaxAmount`|Product Adjustments Tax|currency| | |18|2|
|`TotalAmount`|Pretax Total|currency| | |18|2|
|`TotalDeliveryAdjustAmount`|Shipping Adjustments|currency| | |18|2|
|`TotalDeliveryAdjustAmtWithTax`|Shipping Adjustments with Tax|currency| | |18|2|
|`TotalDeliveryAdjustTaxAmount`|Shipping Adjustments Tax|currency| | |18|2|
|`TotalDeliveryAmount`|Shipping Subtotal|currency| | |18|2|
|`TotalDeliveryAmtWithTax`|Shipping Subtotal with Tax|currency| | |18|2|
|`TotalDeliveryTaxAmount`|Shipping Subtotal Tax|currency| | |18|2|
|`TotalFeeAdjustAmount`|Fee Adjustments|currency| | |18|2|
|`TotalFeeAdjustAmtWithTax`|Fee Adjustments with Tax|currency| | |18|2|
|`TotalFeeAdjustTaxAmount`|Fee Adjustments Tax|currency| | |18|2|
|`TotalFeeAmount`|Fee Subtotal|currency| | |18|2|
|`TotalFeeAmtWithTax`|Fee Subtotal with Tax|currency| | |18|2|
|`TotalFeeTaxAmount`|Fee Subtotal Tax|currency| | |18|2|
|`TotalProductAmount`|Product Subtotal|currency| | |18|2|
|`TotalProductAmtWithTax`|Product Subtotal with Tax|currency| | |18|2|
|`TotalProductTaxAmount`|Product Subtotal Tax|currency| | |18|2|
|`TotalTaxAmount`|Tax|currency| | |18|2|
|`Type`|Type|picklist| |40| | |
|`TypeCategory`|Type Category|picklist| |255| | |

## FulfillmentOrderFeed

Feed tracking for FulfillmentOrder.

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

## FulfillmentOrderHistory

History for tracked fields of FulfillmentOrder.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FulfillmentOrderId`|Fulfillment Order ID|reference| |18| | |
|`Id`|Fulfillment Order History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## FulfillmentOrderShare

Sharing for FulfillmentOrder.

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

