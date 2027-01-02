---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e143ada0d46337fedc6fd6f93fa1eddc914fb40c92d780aa93e98ef76c9b88b
title: OrderDeliveryGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderdeliverygroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderdeliverygroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee116ebc6ea958e348653c9400bc9d39535544d9858258f3d4b5099d54b41295
products:
  - Salesforce Platform
---

# OrderDeliveryGroup

A group of order items that share a delivery method and address. The delivery method and address are used during the fulfillment process, such as shipping as a gift, downloading, picking up in store, or shipping to a standard address This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderDeliveryGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverygroup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeliverToAddress`|Deliver to Address|address| | | | |
|`DeliverToCity`|City|string| |40| | |
|`DeliverToCompanyName`|Deliver to Company Name|string| |255| | |
|`DeliverToCountry`|Country|string| |80| | |
|`DeliverToFullFirstName`|First Name|string| |40| | |
|`DeliverToFullLastName`|Last Name|string| |80| | |
|`DeliverToFullName`|Deliver to Full Name|string| |121| | |
|`DeliverToFullSalutation`|Salutation|picklist| |40| | |
|`DeliverToGeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`DeliverToLatitude`|Latitude|double| | |18|15|
|`DeliverToLongitude`|Longitude|double| | |18|15|
|`DeliverToName`|Deliver to Name|string| |255| | |
|`DeliverToPostalCode`|Zip|string| |20| | |
|`DeliverToState`|State/Province|string| |80| | |
|`DeliverToStreet`|Street|textarea| |255| | |
|`DeliveryInstructions`|Delivery Instructions|textarea| |2000| | |
|`Description`|Description|textarea| |2000| | |
|`DesiredDeliveryDate`|Desired Delivery Date|date| | | | |
|`EmailAddress`|Email Address|email| |80| | |
|`GiftMessage`|Gift Message|textarea| |2000| | |
|`GrandTotalAmount`|Total with Tax|currency| | |18|2|
|`Id`|Order Delivery Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGift`|Is Gift|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderDeliveryGroupNumber`|Order Delivery Group Number|string| |255| | |
|`OrderDeliveryMethodId`|Order Delivery Method ID|reference| |18| | |
|`OrderId`|Order ID|reference| |18| | |
|`PhoneNumber`|Phone Number|phone| |40| | |
|`PromisedDeliveryDate`|Promised Delivery Date|date| | | | |
|`RelatedDeliveryGroupId`|Order Delivery Group ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAdjustmentAmount`|Total Adjustment|currency| | |18|2|
|`TotalAdjustmentAmtWithTax`|Total Adjustment with Tax|currency| | |18|2|
|`TotalAdjustmentTaxAmount`|Total Adjustments Tax|currency| | |18|2|
|`TotalAmount`|Pretax Total|currency| | |18|2|
|`TotalLineAmount`|Delivery Subtotal|currency| | |18|2|
|`TotalLineAmtWithTax`|Delivery Subtotal with Tax|currency| | |18|2|
|`TotalLineTaxAmount`|Delivery Tax|currency| | |18|2|
|`TotalTaxAmount`|Total Tax|currency| | |18|2|

## OrderDeliveryGroupFeed

Feed tracking for OrderDeliveryGroup.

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

## OrderDeliveryGroupHistory

History for tracked fields of OrderDeliveryGroup.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Order Delivery Group History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrderDeliveryGroupId`|Order Delivery Group ID|reference| |18| | |

