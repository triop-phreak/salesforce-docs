---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da6d4c47d749d974cd8096d10ce38c4d721e6a8718978f7190cdde0d7b8fbf0d
title: ReturnOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-returnorder.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-returnorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c695d394d870f7d8d3897e0eb38e9b51a92e5bc6d6feca994d60ea0d86cbd957
products:
  - Salesforce Platform
---

# ReturnOrder

Represents the return or repair of inventory or products in Field Service, or the return of order products in Order Management. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ReturnOrder](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_returnorder.htm) in the *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`DestinationLocationId`|Destination Location ID|reference| |18| | |
|`ExpectedArrivalDate`|Expected Arrival Date|datetime| | | | |
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`GoodsReceivedNoteId`|Goods Received Note ID|reference| |18| | |
|`GrandTotalAmount`|Total with Tax|currency| | |18|2|
|`Id`|Return Order ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LifeCycleType`|Life Cycle Type|picklist| |255| | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessType`|Process Type|picklist| |255| | |
|`ProductRequestId`|Product Request ID|reference| |18| | |
|`ProductServiceCampaignId`|Product Service Campaign ID|reference| |18| | |
|`RefundInstructionsHint`|Refund Instructions Hint|textarea| |131072| | |
|`ReturnOrderNumber`|Return Order Number|string| |255| | |
|`ReturnedById`|Returned By ID|reference| |18| | |
|`ShipFromAddress`|Ship From Address|address| | | | |
|`ShipFromCity`|City|string| |40| | |
|`ShipFromCountry`|Country|string| |80| | |
|`ShipFromGeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`ShipFromLatitude`|Latitude|double| | |18|15|
|`ShipFromLongitude`|Longitude|double| | |18|15|
|`ShipFromPostalCode`|Zip/Postal Code|string| |20| | |
|`ShipFromState`|State/Province|string| |80| | |
|`ShipFromStreet`|Address|textarea| |255| | |
|`ShipmentType`|Shipment Type|picklist| |40| | |
|`SourceLocationId`|Source Location ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`StatusCategory`|Status Category|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxLocaleType`|Tax Locale Type|picklist| |255| | |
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
|`TotalProductAdjustAmount`|Product Adjustments|currency| | |18|2|
|`TotalProductAdjustAmtWithTax`|Product Adjustments with Tax|currency| | |18|2|
|`TotalProductAdjustTaxAmount`|Product Adjustments Tax|currency| | |18|2|
|`TotalProductAmount`|Product Subtotal|currency| | |18|2|
|`TotalProductAmtWithTax`|Product Subtotal with Tax|currency| | |18|2|
|`TotalProductTaxAmount`|Product Subtotal Tax|currency| | |18|2|
|`TotalTaxAmount`|Tax|currency| | |18|2|

## ReturnOrderFeed

Feed tracking for ReturnOrder.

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

## ReturnOrderHistory

History for tracked fields of ReturnOrder.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Return Order History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ReturnOrderId`|Return Order ID|reference| |18| | |

## ReturnOrderShare

Sharing for ReturnOrder.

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

