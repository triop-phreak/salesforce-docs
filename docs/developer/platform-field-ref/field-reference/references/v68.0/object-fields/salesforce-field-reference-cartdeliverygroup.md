---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71b6896f65c3104ab1e3888065c5523cbe08f256eb6bb1e517bfba1e952ed53d
title: CartDeliveryGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-cartdeliverygroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-cartdeliverygroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d03d1c4f6d536fbe80cdb32c5f82c4626ffea2bb54acdf2e77ae2f2f5078838
products:
  - Salesforce Platform
---

# CartDeliveryGroup

Represents shipping information for the delivery of items in an order against a store built with B2B Commerce or D2C Commerce. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CartDeliveryGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CartId`|Cart ID|reference| |18| | |
|`CompanyName`|Name of the company|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeliverToAddress`|Delivery Address|address| | | | |
|`DeliverToCity`|City|string| |40| | |
|`DeliverToCountry`|Country|string| |80| | |
|`DeliverToFirstName`|Deliver To First Name|string| |255| | |
|`DeliverToGeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`DeliverToLastName`|Deliver To Last Name|string| |255| | |
|`DeliverToLatitude`|Latitude|double| | |18|15|
|`DeliverToLongitude`|Longitude|double| | |18|15|
|`DeliverToName`|Deliver To Name|string| |255| | |
|`DeliverToPostalCode`|Zip|string| |20| | |
|`DeliverToState`|State/Province|string| |80| | |
|`DeliverToStreet`|Street|textarea| |255| | |
|`DeliveryMethodId`|Order Delivery Method ID|reference| |18| | |
|`DesiredDeliveryDate`|Desired Delivery Date|datetime| | | | |
|`GiftMessage`|Gift message|textarea| |2000| | |
|`GiftToName`|Gift recipient name|string| |255| | |
|`GrandTotalAmount`|Grand Total Amount|currency| | |18|2|
|`Id`|Cart Delivery Group ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGift`|Is this is a gift?|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Cart Delivery Group Name|string| |255| | |
|`SelectedDeliveryMethodId`|Cart Delivery Group Method ID|reference| |18| | |
|`ShipToPhoneNumber`|Phone number given in shipping address|phone| |40| | |
|`ShippingInstructions`|Shipping Instructions|textarea| |2000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAdjustmentAmount`|Total Adjustment Amount|currency| | |18|2|
|`TotalAdjustmentTaxAmount`|Total Adjustment Tax Amount|currency| | |18|2|
|`TotalAmount`|Total Amount|currency| | |18|2|
|`TotalCartItemCount`|Total Cart Items in Delivery Group|int|9| | | |
|`TotalCartItemQuantity`|Total Cart Item Quantity in Delivery Group|double| | |18|0|
|`TotalChargeAmount`|Total Charge Amount|currency| | |18|2|
|`TotalChargeTaxAmount`|Total Charge Tax Amount|currency| | |18|2|
|`TotalProductAmount`|Total Product Amount|currency| | |18|2|
|`TotalProductTaxAmount`|Total Product Tax Amount|currency| | |18|2|
|`TotalTaxAmount`|Total Tax Amount|currency| | |18|2|

