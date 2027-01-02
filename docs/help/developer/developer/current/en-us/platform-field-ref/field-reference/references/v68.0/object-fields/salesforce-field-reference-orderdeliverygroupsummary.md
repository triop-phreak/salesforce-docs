---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6029a4e2b01f1c524adbfe9c34e96afd19d2f381358d0318f9515c6e7a001a50
title: OrderDeliveryGroupSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderdeliverygroupsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderdeliverygroupsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cf20719bb3cec4105ccd84ceced65abbedc0d01de24e0f140d7d909cc1be50a
products:
  - Salesforce Platform
---

# OrderDeliveryGroupSummary

Represents the current properties and state of a group of OrderItemSummaries, belonging to one OrderSummary, to be fulfilled using the same delivery method and delivered to the same address. A single shipment can include them all, but that isn’t guaranteed. Corresponds to one or more order delivery group objects, consisting of an original object and any change objects applicable to it. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderDeliveryGroupSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverygroupsummary.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeliverToAddress`|Shipping Address|address| | | | |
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
|`DeliverToName`|Name|string| |255| | |
|`DeliverToPostalCode`|Zip|string| |20| | |
|`DeliverToState`|State/Province|string| |80| | |
|`DeliverToStreet`|Address|textarea| |255| | |
|`DeliveryInstructions`|Delivery Instructions|textarea| |2000| | |
|`Description`|Description|textarea| |2000| | |
|`DesiredDeliveryDate`|Desired Delivery Date|datetime| | | | |
|`EmailAddress`|Email Address|email| |80| | |
|`GiftMessage`|Gift Message|textarea| |2000| | |
|`GrandTotalAmount`|Total with Tax|currency| | |18|2|
|`Id`|Order Delivery Group Summary ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGift`|Is Gift|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderDeliveryGroupSummaryNumber`|Name|string| |255| | |
|`OrderDeliveryMethodId`|Order Delivery Method ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`OriginalOrderDeliveryGroupId`|Order Delivery Group ID|reference| |18| | |
|`PhoneNumber`|Phone Number|phone| |40| | |
|`PromisedDeliveryDate`|Promised Delivery Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAdjustmentAmount`|Adjustments|currency| | |18|2|
|`TotalAdjustmentAmtWithTax`|Adjustments with Tax|currency| | |18|2|
|`TotalAdjustmentTaxAmount`|Adjustments Tax|currency| | |18|2|
|`TotalAmount`|Pretax Total|currency| | |18|2|
|`TotalLineAmount`|Subtotal|currency| | |18|2|
|`TotalLineAmtWithTax`|Subtotal with Tax|currency| | |18|2|
|`TotalLineTaxAmount`|Subtotal Tax|currency| | |18|2|
|`TotalTaxAmount`|Tax|currency| | |18|2|

## OrderDeliveryGroupSummaryFeed

Feed tracking for OrderDeliveryGroupSummary.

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

