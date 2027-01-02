---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80600a512378cfb900b88aec4543252be6337b7f43dad32e15df99e1b28b3567
title: Shipment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-shipment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-shipment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 703cceb78d17e97cff67f5d12e324cc92ed2354f1ab4cb56b301d0ac41176154
products:
  - Salesforce Platform
---

# Shipment

Represents the transport of inventory in field service or a shipment of order items in Order Management.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Shipment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shipment.htm) in the *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualDeliveryDate`|Actual Delivery Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeliveredToId`|Delivered To ID|reference| |18| | |
|`DeliveryMethodId`|Order Delivery Method ID|reference| |18| | |
|`Description`|Description|textarea| |32000| | |
|`DestinationLocationId`|Destination Location ID|reference| |18| | |
|`ExpectedDeliveryDate`|Expected Delivery Date|datetime| | | | |
|`FulfillmentOrderId`|Fulfillment Order ID|reference| |18| | |
|`Id`|Shipment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Provider`|Shipping Provider|picklist| |40| | |
|`ReturnOrderId`|Return Order ID|reference| |18| | |
|`ShipFromAddress`|Ship From Address|address| | | | |
|`ShipFromCity`|Ship From City|string| |40| | |
|`ShipFromCountry`|Ship From Country|string| |80| | |
|`ShipFromGeocodeAccuracy`|Ship From Geocode Accuracy|picklist| |40| | |
|`ShipFromLatitude`|Ship From Latitude|double| | |18|15|
|`ShipFromLongitude`|Ship From Longitude|double| | |18|15|
|`ShipFromPostalCode`|Ship From Zip/Postal Code|string| |20| | |
|`ShipFromState`|Ship From State/Province|string| |80| | |
|`ShipFromStreet`|Ship From Street|textarea| |255| | |
|`ShipToAddress`|Ship To Address|address| | | | |
|`ShipToCity`|Ship To City|string| |40| | |
|`ShipToCountry`|Ship To Country|string| |80| | |
|`ShipToGeocodeAccuracy`|Ship To Geocode Accuracy|picklist| |40| | |
|`ShipToLatitude`|Ship To Latitude|double| | |18|15|
|`ShipToLongitude`|Ship To Longitude|double| | |18|15|
|`ShipToName`|Ship To Name|string| |255| | |
|`ShipToPostalCode`|Ship To Zip/Postal Code|string| |20| | |
|`ShipToState`|Ship To State/Province|string| |80| | |
|`ShipToStreet`|Ship To Street|textarea| |255| | |
|`ShipmentNumber`|Shipment Number|string| |255| | |
|`SourceLocationId`|Source Location ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalItemsQuantity`|Total Items Quantity|double| | |18|2|
|`TrackingNumber`|Tracking Number|string| |255| | |
|`TrackingUrl`|Tracking URL|url| |255| | |

## ShipmentFeed

Feed tracking for Shipment.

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

## ShipmentHistory

History for tracked fields of Shipment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Shipment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ShipmentId`|Shipment ID|reference| |18| | |

## ShipmentShare

Sharing for Shipment.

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

