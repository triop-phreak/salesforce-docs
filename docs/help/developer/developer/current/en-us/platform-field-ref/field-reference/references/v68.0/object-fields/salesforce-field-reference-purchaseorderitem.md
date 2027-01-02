---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 426ada53e42ea08705031b24ef1d2f32ff11ffa719b80c186d99562ec6fabc2d
title: PurchaseOrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-purchaseorderitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-purchaseorderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac612da8517dd83a9dc6f3aa59b2f5c53a4e37befb3d99ea4336a99e6b46ad12
products:
  - Salesforce Platform
---

# PurchaseOrderItem

Represents an individual line on a parent Purchase Order, detailing a specific product or service being procured. It captures the core transactional data including the Quantity, UnitPrice, a reference to the Product, and the calculated LineTotal. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PurchaseOrderItem in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInfo`|Additional Information|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DiscountPercentage`|Discount Percentage|percent| | |3|0|
|`Id`|Purchase Order Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ListPrice`|List Price|currency| | |18|0|
|`Name`|Purchase Order Item Number|string| |255| | |
|`NetUnitPrice`|Net Unit Price|currency| | |18|0|
|`OrderedQuantity`|Ordered Quantity|double| | |18|0|
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`PurchaseOrderId`|Purchase Order ID|reference| |18| | |
|`QuantityReceived`|Quantity Received|double| | |18|0|
|`QuantityUnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`RequestedDeliveryDate`|Requested Delivery Date|datetime| | | | |
|`ShipToContactId`|Contact ID|reference| |18| | |
|`ShippingAddress`|Shipping Address|address| | | | |
|`ShippingCity`|Shipping City|string| |40| | |
|`ShippingCountry`|Shipping Country|string| |80| | |
|`ShippingGeocodeAccuracy`|Shipping Geocode Accuracy|picklist| |40| | |
|`ShippingLatitude`|Shipping Latitude|double| | |18|15|
|`ShippingLocationId`|Location ID|reference| |18| | |
|`ShippingLongitude`|Shipping Longitude|double| | |18|15|
|`ShippingPostalCode`|Shipping Postal Code|string| |20| | |
|`ShippingState`|Shipping State|string| |80| | |
|`ShippingStreet`|Shipping Street|textarea| |255| | |
|`StatusCode`|Status Code|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmount`|Total Amount|currency| | |18|0|

## PurchaseOrderItemHistory

History for tracked fields of PurchaseOrderItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Purchase Order Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PurchaseOrderItemId`|Purchase Order Item ID|reference| |18| | |

