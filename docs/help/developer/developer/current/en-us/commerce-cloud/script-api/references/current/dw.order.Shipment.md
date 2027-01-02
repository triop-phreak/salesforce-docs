---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d76e7e026801582f978d103f9a385644a5eb06c9a5bc1ca321c0490c31c619d6
title: Class Shipment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.Shipment.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d26c66bf7b307546503d4fb52cf4fc6d0383326764438f84dfc08d65bfd5b9f
products:
  - B2C Commerce
---

# Class Shipment

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)

Represents an order shipment.


## Constant Summary

| Constant | Description |
| --- | --- |
| ~~[SHIPMENT_NOTSHIPPED](#shipment_notshipped): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0~~ | Shipment shipping status representing 'Not shipped'. |
| ~~[SHIPMENT_SHIPPED](#shipment_shipped): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2~~ | Shipment shipping status representing 'Shipped'. |
| [SHIPPING_STATUS_NOTSHIPPED](#shipping_status_notshipped): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Shipment shipping status representing 'Not shipped'. |
| [SHIPPING_STATUS_SHIPPED](#shipping_status_shipped): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | Shipment shipping status representing 'Shipped'. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of this shipment ("me" for the default shipment). |
| [adjustedMerchandizeTotalGrossPrice](#adjustedmerchandizetotalgrossprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the adjusted total gross price, including tax, in the purchase currency. |
| [adjustedMerchandizeTotalNetPrice](#adjustedmerchandizetotalnetprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the adjusted net price, excluding tax, in the purchase currency. |
| [adjustedMerchandizeTotalPrice](#adjustedmerchandizetotalprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the product total price after all product discounts. |
| [adjustedMerchandizeTotalTax](#adjustedmerchandizetotaltax): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the total adjusted product tax in the purchase currency. |
| [adjustedShippingTotalGrossPrice](#adjustedshippingtotalgrossprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the adjusted sum of all shipping line items of the shipment, including shipping adjustuments and tax |
| [adjustedShippingTotalNetPrice](#adjustedshippingtotalnetprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the sum of all shipping line items of the shipment, including shipping adjustments, excluding tax. |
| [adjustedShippingTotalPrice](#adjustedshippingtotalprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the adjusted shipping total price. |
| [adjustedShippingTotalTax](#adjustedshippingtotaltax): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the tax of all shipping line items of the shipment , including shipping adjustments. |
| [allLineItems](#alllineitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all line items related to the shipment. |
| [default](#default): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if this is the default shipment. |
| [gift](#gift): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | Returns true if this line item represents a gift, false otherwise. |
| [giftCertificateLineItems](#giftcertificatelineitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all gift certificate line items of the shipment. |
| [giftMessage](#giftmessage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the value set for gift message or null if no value set. |
| [merchandizeTotalGrossPrice](#merchandizetotalgrossprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the gross product subtotal in the purchase currency. |
| [merchandizeTotalNetPrice](#merchandizetotalnetprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the net product subtotal, excluding tax, in the purchase currency. |
| [merchandizeTotalPrice](#merchandizetotalprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the product total price. |
| ~~[merchandizeTotalPriceAdjustments](#merchandizetotalpriceadjustments): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~ `(read-only)` | Returns a collection of price adjustments that have been applied to the totals, such as a promotion on the  purchase value (i.e. |
| [merchandizeTotalTax](#merchandizetotaltax): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the total product tax in the purchase currency. |
| [productLineItems](#productlineitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a collection of all product line items related to this shipment. |
| [proratedMerchandizeTotalPrice](#proratedmerchandizetotalprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the total product price of the shipment, including product-level adjustments and prorating all  Buy-X-Get-Y and order-level adjustments, according to the scheme described in  [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices). |
| [shipmentNo](#shipmentno): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the shipment number for this shipment. |
| [shippingAddress](#shippingaddress): [OrderAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md) `(read-only)` | Returns the shipping address or null if none is set. |
| [shippingLineItems](#shippinglineitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a collection of all shipping line items of the shipment, excluding any product-level shipping costs that  are associated with [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)s of the shipment. |
| [shippingMethod](#shippingmethod): [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md) | Returns the shipping method or null if none is set. |
| [shippingMethodID](#shippingmethodid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the shipping method ID or null if none is set. |
| [shippingPriceAdjustments](#shippingpriceadjustments): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a collection of price adjustments that have been applied to the shipping costs of the shipment, for  example by the promotions engine.<br/>  Note that this method returns all shipping price adjustments in this shipment, regardless of which shipping line  item they belong to. |
| [shippingStatus](#shippingstatus): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md) | Returns the shipping status. |
| [shippingTotalGrossPrice](#shippingtotalgrossprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the sum of all shipping line items of the shipment, including tax, excluding shipping adjustments. |
| [shippingTotalNetPrice](#shippingtotalnetprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the sum of all shipping line items of the shipment, excluding tax and adjustments. |
| [shippingTotalPrice](#shippingtotalprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the shipping total price. |
| [shippingTotalTax](#shippingtotaltax): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the tax of all shipping line items of the shipment before shipping adjustments have been applied. |
| [standardShippingLineItem](#standardshippinglineitem): [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md) `(read-only)` | Convenience method. |
| [totalGrossPrice](#totalgrossprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the total gross price of the shipment in the purchase currency. |
| [totalNetPrice](#totalnetprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the total net price of the shipment in the purchase currency. |
| [totalTax](#totaltax): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the total tax for the shipment in the purchase currency. |
| [trackingNumber](#trackingnumber): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the tracking number of this shipment. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [createShippingAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#createshippingaddress)() | A shipment has initially no shipping address. |
| [createShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#createshippinglineitemstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new shipping line item for this shipment. |
| ~~[createShippingPriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#createshippingpriceadjustmentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Creates a shipping price adjustment to be applied to the shipment. |
| [getAdjustedMerchandizeTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedmerchandizetotalgrossprice)() | Returns the adjusted total gross price, including tax, in the purchase currency. |
| [getAdjustedMerchandizeTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedmerchandizetotalnetprice)() | Returns the adjusted net price, excluding tax, in the purchase currency. |
| [getAdjustedMerchandizeTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedmerchandizetotalprice)() | Returns the product total price after all product discounts. |
| [getAdjustedMerchandizeTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedmerchandizetotalpriceboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns the total product price including product-level adjustments and, optionally, prorated order-level  adjustments. |
| [getAdjustedMerchandizeTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedmerchandizetotaltax)() | Returns the total adjusted product tax in the purchase currency. |
| [getAdjustedShippingTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedshippingtotalgrossprice)() | Returns the adjusted sum of all shipping line items of the shipment, including shipping adjustuments and tax |
| [getAdjustedShippingTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedshippingtotalnetprice)() | Returns the sum of all shipping line items of the shipment, including shipping adjustments, excluding tax. |
| [getAdjustedShippingTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedshippingtotalprice)() | Returns the adjusted shipping total price. |
| [getAdjustedShippingTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedshippingtotaltax)() | Returns the tax of all shipping line items of the shipment , including shipping adjustments. |
| [getAllLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getalllineitems)() | Returns all line items related to the shipment. |
| [getGiftCertificateLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getgiftcertificatelineitems)() | Returns all gift certificate line items of the shipment. |
| [getGiftMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getgiftmessage)() | Returns the value set for gift message or null if no value set. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getid)() | Returns the ID of this shipment ("me" for the default shipment). |
| [getMerchandizeTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getmerchandizetotalgrossprice)() | Returns the gross product subtotal in the purchase currency. |
| [getMerchandizeTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getmerchandizetotalnetprice)() | Returns the net product subtotal, excluding tax, in the purchase currency. |
| [getMerchandizeTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getmerchandizetotalprice)() | Returns the product total price. |
| ~~[getMerchandizeTotalPriceAdjustments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getmerchandizetotalpriceadjustments)()~~ | Returns a collection of price adjustments that have been applied to the totals, such as a promotion on the  purchase value (i.e. |
| [getMerchandizeTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getmerchandizetotaltax)() | Returns the total product tax in the purchase currency. |
| [getProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getproductlineitems)() | Returns a collection of all product line items related to this shipment. |
| [getProratedMerchandizeTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getproratedmerchandizetotalprice)() | Returns the total product price of the shipment, including product-level adjustments and prorating all  Buy-X-Get-Y and order-level adjustments, according to the scheme described in  [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices). |
| [getShipmentNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshipmentno)() | Returns the shipment number for this shipment. |
| [getShippingAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingaddress)() | Returns the shipping address or null if none is set. |
| [getShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippinglineitemstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the shipping line item identified by the specified ID, or null if not found. |
| [getShippingLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippinglineitems)() | Returns a collection of all shipping line items of the shipment, excluding any product-level shipping costs that  are associated with [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)s of the shipment. |
| [getShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingmethod)() | Returns the shipping method or null if none is set. |
| [getShippingMethodID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingmethodid)() | Returns the shipping method ID or null if none is set. |
| ~~[getShippingPriceAdjustmentByPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingpriceadjustmentbypromotionidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns the shipping price adjustment associated with the specified promotion ID. |
| [getShippingPriceAdjustments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingpriceadjustments)() | Returns a collection of price adjustments that have been applied to the shipping costs of the shipment, for  example by the promotions engine.<br/>  Note that this method returns all shipping price adjustments in this shipment, regardless of which shipping line  item they belong to. |
| [getShippingStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingstatus)() | Returns the shipping status. |
| [getShippingTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingtotalgrossprice)() | Returns the sum of all shipping line items of the shipment, including tax, excluding shipping adjustments. |
| [getShippingTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingtotalnetprice)() | Returns the sum of all shipping line items of the shipment, excluding tax and adjustments. |
| [getShippingTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingtotalprice)() | Returns the shipping total price. |
| [getShippingTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getshippingtotaltax)() | Returns the tax of all shipping line items of the shipment before shipping adjustments have been applied. |
| [getStandardShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getstandardshippinglineitem)() | Convenience method. |
| [getTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#gettotalgrossprice)() | Returns the total gross price of the shipment in the purchase currency. |
| [getTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#gettotalnetprice)() | Returns the total net price of the shipment in the purchase currency. |
| [getTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#gettotaltax)() | Returns the total tax for the shipment in the purchase currency. |
| [getTrackingNumber](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#gettrackingnumber)() | Returns the tracking number of this shipment. |
| [isDefault](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#isdefault)() | Returns true if this is the default shipment. |
| [isGift](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#isgift)() | Returns true if this line item represents a gift, false otherwise. |
| [removeShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#removeshippinglineitemshippinglineitem)([ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)) | Removes the specified shipping line item and any of its dependent shipping price adjustments. |
| ~~[removeShippingPriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#removeshippingpriceadjustmentpriceadjustment)([PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md))~~ | Removes the specified shipping price adjustment from the shipment. |
| [setGift](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#setgiftboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Controls if this line item is a gift or not. |
| [setGiftMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#setgiftmessagestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the value to set for the gift message. |
| [setShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#setshippingmethodshippingmethod)([ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)) | Set the specified shipping method for the specified shipment. |
| [setShippingStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#setshippingstatusnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the shipping status of the shipment. |
| [setTrackingNumber](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#settrackingnumberstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the tracking number of this shipment. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### SHIPMENT_NOTSHIPPED

- ~~SHIPMENT_NOTSHIPPED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0~~
  - : Shipment shipping status representing 'Not shipped'.

    **Deprecated:**
**warning:** Use [SHIPPING_STATUS_NOTSHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#shipping_status_notshipped) instead.

---

### SHIPMENT_SHIPPED

- ~~SHIPMENT_SHIPPED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2~~
  - : Shipment shipping status representing 'Shipped'.

    **Deprecated:**
**warning:** Use [SHIPPING_STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#shipping_status_shipped) instead.

---

### SHIPPING_STATUS_NOTSHIPPED

- SHIPPING_STATUS_NOTSHIPPED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Shipment shipping status representing 'Not shipped'.


---

### SHIPPING_STATUS_SHIPPED

- SHIPPING_STATUS_SHIPPED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Shipment shipping status representing 'Shipped'.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of this shipment ("me" for the default shipment).


---

### adjustedMerchandizeTotalGrossPrice
- adjustedMerchandizeTotalGrossPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the adjusted total gross price, including tax, in the purchase currency. The adjusted total gross price
      represents the sum of product prices and adjustments including tax, excluding services.



---

### adjustedMerchandizeTotalNetPrice
- adjustedMerchandizeTotalNetPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the adjusted net price, excluding tax, in the purchase currency. The adjusted net price represents the
      the sum of product prices and adjustments, excluding services and tax.



---

### adjustedMerchandizeTotalPrice
- adjustedMerchandizeTotalPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the product total price after all product discounts. If the line item container is based on net pricing
      the adjusted product total net price is returned. If the line item container is based on gross pricing the
      adjusted product total gross price is returned.



---

### adjustedMerchandizeTotalTax
- adjustedMerchandizeTotalTax: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the total adjusted product tax in the purchase currency. The total adjusted product tax represents the
      tax on products and adjustments, excluding services.



---

### adjustedShippingTotalGrossPrice
- adjustedShippingTotalGrossPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the adjusted sum of all shipping line items of the shipment, including shipping adjustuments and tax


---

### adjustedShippingTotalNetPrice
- adjustedShippingTotalNetPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the sum of all shipping line items of the shipment, including shipping adjustments, excluding tax.


---

### adjustedShippingTotalPrice
- adjustedShippingTotalPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the adjusted shipping total price. If the line item container is based on net pricing the adjusted
      shipping total net price is returned. If the line item container is based on gross pricing the adjusted shipping
      total gross price is returned.



---

### adjustedShippingTotalTax
- adjustedShippingTotalTax: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the tax of all shipping line items of the shipment , including shipping adjustments.


---

### allLineItems
- allLineItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all line items related to the shipment.
      
      
      The returned collection may include line items of the following types:
      
      - [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)
      - [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)
      - [GiftCertificateLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateLineItem.md)
      - [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)
      
      Their common type is [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md).
      
      
      Each [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md) in the collection may itself contain bundled or option product line items,
      as well as a product-level shipping line item.



---

### default
- default: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if this is the default shipment. The default is the shipment with ID "me". If no shipment with
      ID "me" exists, the shipment with the lowest ID is used as the default. A "me" shipment can be absent if
      [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) removed it for being empty, in which case another
      shipment becomes the default.



---

### gift
- gift: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this line item represents a gift, false otherwise.


---

### giftCertificateLineItems
- giftCertificateLineItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all gift certificate line items of the shipment.


---

### giftMessage
- giftMessage: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value set for gift message or null if no value set.


---

### merchandizeTotalGrossPrice
- merchandizeTotalGrossPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the gross product subtotal in the purchase currency. The gross product subtotal represents the sum of
      product prices including tax, excluding services and adjustments.



---

### merchandizeTotalNetPrice
- merchandizeTotalNetPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the net product subtotal, excluding tax, in the purchase currency. The net product subtotal represents
      the sum of product prices, excluding services, adjustments, and tax.



---

### merchandizeTotalPrice
- merchandizeTotalPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the product total price. If the line item container is based on net pricing the product total net
      price is returned. If the line item container is based on gross pricing the product total gross price is
      returned.



---

### merchandizeTotalPriceAdjustments
- ~~merchandizeTotalPriceAdjustments: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~ `(read-only)`
  - : Returns a collection of price adjustments that have been applied to the totals, such as a promotion on the
      purchase value (i.e. $10 Off or 10% Off).


    **Deprecated:**
**warning:** Shipments cannot have product price adjustments, therefore this method will always return an
            empty collection

---

### merchandizeTotalTax
- merchandizeTotalTax: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the total product tax in the purchase currency. The total product tax represents the tax on products,
      excluding services and adjustments.



---

### productLineItems
- productLineItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection of all product line items related to this shipment.


---

### proratedMerchandizeTotalPrice
- proratedMerchandizeTotalPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the total product price of the shipment, including product-level adjustments and prorating all
      Buy-X-Get-Y and order-level adjustments, according to the scheme described in
      [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices). For net pricing the net price is returned. For gross
      pricing, the gross price is returned.



---

### shipmentNo
- shipmentNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the shipment number for this shipment.
      
      
      When an order is placed ([OrderMgr.placeOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#placeorderorder)) shipment number will be filled using a
      sequence. Before order was placed `null` will be returned.



---

### shippingAddress
- shippingAddress: [OrderAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md) `(read-only)`
  - : Returns the shipping address or null if none is set.


---

### shippingLineItems
- shippingLineItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection of all shipping line items of the shipment, excluding any product-level shipping costs that
      are associated with [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)s of the shipment.



---

### shippingMethod
- shippingMethod: [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)
  - : Returns the shipping method or null if none is set.


---

### shippingMethodID
- shippingMethodID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the shipping method ID or null if none is set.


---

### shippingPriceAdjustments
- shippingPriceAdjustments: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection of price adjustments that have been applied to the shipping costs of the shipment, for
      example by the promotions engine.
      
      Note that this method returns all shipping price adjustments in this shipment, regardless of which shipping line
      item they belong to. Use [ShippingLineItem.getShippingPriceAdjustments()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md#getshippingpriceadjustments) to retrieve the shipping
      price adjustments associated with a specific shipping line item.



---

### shippingStatus
- shippingStatus: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the shipping status. Possible values are SHIPMENT\_NOTSHIPPED or SHIPMENT\_SHIPPED.


---

### shippingTotalGrossPrice
- shippingTotalGrossPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the sum of all shipping line items of the shipment, including tax, excluding shipping adjustments.


---

### shippingTotalNetPrice
- shippingTotalNetPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the sum of all shipping line items of the shipment, excluding tax and adjustments.


---

### shippingTotalPrice
- shippingTotalPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the shipping total price. If the line item container is based on net pricing the shipping total net price
      is returned. If the line item container is based on gross pricing the shipping total gross price is returned.



---

### shippingTotalTax
- shippingTotalTax: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the tax of all shipping line items of the shipment before shipping adjustments have been applied.


---

### standardShippingLineItem
- standardShippingLineItem: [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md) `(read-only)`
  - : Convenience method. Same as `getShippingLineItem(ShippingLineItem.STANDARD_SHIPPING_ID)`


---

### totalGrossPrice
- totalGrossPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the total gross price of the shipment in the purchase currency. The total gross price is the sum of
      product prices, service prices, adjustments, and tax.



---

### totalNetPrice
- totalNetPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the total net price of the shipment in the purchase currency. The total net price is the sum of product
      prices, service prices, and adjustments, excluding tax.



---

### totalTax
- totalTax: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the total tax for the shipment in the purchase currency.


---

### trackingNumber
- trackingNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tracking number of this shipment.


---

## Method Details

### createShippingAddress()
- createShippingAddress(): [OrderAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md)
  - : A shipment has initially no shipping address. This method creates a shipping address for the shipment and
      replaces an existing shipping address.


    **Returns:**
    - The new shipping address of the shipment


---

### createShippingLineItem(String)
- createShippingLineItem(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)
  - : Creates a new shipping line item for this shipment. If the specified ID is already assigned to any of the
      existing shipping line items of the shipment, the method throws an exception.


    **Parameters:**
    - id - The id to use to locate the new shipping line item.

    **Returns:**
    - The new shipping line item.


---

### createShippingPriceAdjustment(String)
- ~~createShippingPriceAdjustment(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)~~
  - : Creates a shipping price adjustment to be applied to the shipment. The price adjustment implicitly belongs to the
      standard shipping line item if this line item exists, otherwise it belongs to the shipment itself.
      
      The promotion ID is mandatory and must not be the ID of any actual promotion defined in Salesforce B2C
      Commerce.
      
      If there already exists a shipping price adjustment line item referring to the specified promotion ID, an
      exception is thrown.


    **Parameters:**
    - promotionID - Promotion ID

    **Returns:**
    - The new price adjustment line item.

    **Deprecated:**
**warning:** Deprecated in favor of [ShippingLineItem.createShippingPriceAdjustment(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md#createshippingpriceadjustmentstring), which
            explicitly relates the price adjustment to a shipping line item.

---

### getAdjustedMerchandizeTotalGrossPrice()
- getAdjustedMerchandizeTotalGrossPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the adjusted total gross price, including tax, in the purchase currency. The adjusted total gross price
      represents the sum of product prices and adjustments including tax, excluding services.


    **Returns:**
    - the adjusted total gross price, including tax, in the purchase currency.


---

### getAdjustedMerchandizeTotalNetPrice()
- getAdjustedMerchandizeTotalNetPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the adjusted net price, excluding tax, in the purchase currency. The adjusted net price represents the
      the sum of product prices and adjustments, excluding services and tax.


    **Returns:**
    - the adjusted net price, excluding tax, in the purchase currency.


---

### getAdjustedMerchandizeTotalPrice()
- getAdjustedMerchandizeTotalPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the product total price after all product discounts. If the line item container is based on net pricing
      the adjusted product total net price is returned. If the line item container is based on gross pricing the
      adjusted product total gross price is returned.


    **Returns:**
    - either the adjusted product total net or gross price.


---

### getAdjustedMerchandizeTotalPrice(Boolean)
- getAdjustedMerchandizeTotalPrice(applyOrderLevelAdjustments: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the total product price including product-level adjustments and, optionally, prorated order-level
      adjustments. For net pricing the net price is returned. For gross pricing, the gross price is returned.


    **Parameters:**
    - applyOrderLevelAdjustments - If true, prorated order-level adjustments will be applied to total price

    **Returns:**
    - Adjusted net or gross product total price

    **See Also:**
    - [getAdjustedMerchandizeTotalPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#getadjustedmerchandizetotalprice)


---

### getAdjustedMerchandizeTotalTax()
- getAdjustedMerchandizeTotalTax(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the total adjusted product tax in the purchase currency. The total adjusted product tax represents the
      tax on products and adjustments, excluding services.


    **Returns:**
    - the total tax in purchase currency.


---

### getAdjustedShippingTotalGrossPrice()
- getAdjustedShippingTotalGrossPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the adjusted sum of all shipping line items of the shipment, including shipping adjustuments and tax

    **Returns:**
    - the adjusted sum of all shipping line items of the shipment, including shipping adjustuments and tax


---

### getAdjustedShippingTotalNetPrice()
- getAdjustedShippingTotalNetPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the sum of all shipping line items of the shipment, including shipping adjustments, excluding tax.

    **Returns:**
    - the sum of all shipping line items of the shipment, including shipping adjustments, excluding tax.


---

### getAdjustedShippingTotalPrice()
- getAdjustedShippingTotalPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the adjusted shipping total price. If the line item container is based on net pricing the adjusted
      shipping total net price is returned. If the line item container is based on gross pricing the adjusted shipping
      total gross price is returned.


    **Returns:**
    - either the adjusted shipping total net or gross price


---

### getAdjustedShippingTotalTax()
- getAdjustedShippingTotalTax(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the tax of all shipping line items of the shipment , including shipping adjustments.

    **Returns:**
    - the tax of all shipping line items of the shipment , including shipping adjustments.


---

### getAllLineItems()
- getAllLineItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all line items related to the shipment.
      
      
      The returned collection may include line items of the following types:
      
      - [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)
      - [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)
      - [GiftCertificateLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateLineItem.md)
      - [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)
      
      Their common type is [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md).
      
      
      Each [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md) in the collection may itself contain bundled or option product line items,
      as well as a product-level shipping line item.


    **Returns:**
    - all line items related to ths shipment.


---

### getGiftCertificateLineItems()
- getGiftCertificateLineItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all gift certificate line items of the shipment.

    **Returns:**
    - A collection of all GiftCertificateLineItems of the shipment.


---

### getGiftMessage()
- getGiftMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value set for gift message or null if no value set.

    **Returns:**
    - the value set for gift message or null if no value set.


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of this shipment ("me" for the default shipment).

    **Returns:**
    - the ID of this shipment


---

### getMerchandizeTotalGrossPrice()
- getMerchandizeTotalGrossPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the gross product subtotal in the purchase currency. The gross product subtotal represents the sum of
      product prices including tax, excluding services and adjustments.


    **Returns:**
    - the total gross price, including tax, in the purchase currency.


---

### getMerchandizeTotalNetPrice()
- getMerchandizeTotalNetPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the net product subtotal, excluding tax, in the purchase currency. The net product subtotal represents
      the sum of product prices, excluding services, adjustments, and tax.


    **Returns:**
    - the net price, excluding tax, in the purchase currency.


---

### getMerchandizeTotalPrice()
- getMerchandizeTotalPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the product total price. If the line item container is based on net pricing the product total net
      price is returned. If the line item container is based on gross pricing the product total gross price is
      returned.


    **Returns:**
    - either the product total net or gross price


---

### getMerchandizeTotalPriceAdjustments()
- ~~getMerchandizeTotalPriceAdjustments(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns a collection of price adjustments that have been applied to the totals, such as a promotion on the
      purchase value (i.e. $10 Off or 10% Off).


    **Returns:**
    - a collection of price adjustments that have been applied to the totals, such as a promotion on the
              purchase value (i.e. $10 Off or 10% Off).


    **Deprecated:**
**warning:** Shipments cannot have product price adjustments, therefore this method will always return an
            empty collection

---

### getMerchandizeTotalTax()
- getMerchandizeTotalTax(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the total product tax in the purchase currency. The total product tax represents the tax on products,
      excluding services and adjustments.


    **Returns:**
    - the total tax in purchase currency.


---

### getProductLineItems()
- getProductLineItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of all product line items related to this shipment.

    **Returns:**
    - a collection of all product line items related to this shipment.


---

### getProratedMerchandizeTotalPrice()
- getProratedMerchandizeTotalPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the total product price of the shipment, including product-level adjustments and prorating all
      Buy-X-Get-Y and order-level adjustments, according to the scheme described in
      [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices). For net pricing the net price is returned. For gross
      pricing, the gross price is returned.


    **Returns:**
    - Adjusted and prorated net or gross product total price


---

### getShipmentNo()
- getShipmentNo(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the shipment number for this shipment.
      
      
      When an order is placed ([OrderMgr.placeOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#placeorderorder)) shipment number will be filled using a
      sequence. Before order was placed `null` will be returned.


    **Returns:**
    - the shipment number for this shipment.


---

### getShippingAddress()
- getShippingAddress(): [OrderAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md)
  - : Returns the shipping address or null if none is set.

    **Returns:**
    - the shipping address or null if none is set.


---

### getShippingLineItem(String)
- getShippingLineItem(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)
  - : Returns the shipping line item identified by the specified ID, or null if not found.
      
      
      To get the standard shipping line item for this shipment, use the identifier
      [ShippingLineItem.STANDARD_SHIPPING_ID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md#standard_shipping_id).


    **Parameters:**
    - id - the identifier to use to locate the shipping line item.

    **Returns:**
    - the shipping line item identified by the specified ID, or null if not found.


---

### getShippingLineItems()
- getShippingLineItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of all shipping line items of the shipment, excluding any product-level shipping costs that
      are associated with [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)s of the shipment.


    **Returns:**
    - a collection of all shipping line items of the shipment, excluding any product-level shipping costs.


---

### getShippingMethod()
- getShippingMethod(): [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)
  - : Returns the shipping method or null if none is set.

    **Returns:**
    - the shipping method or null if none is set.


---

### getShippingMethodID()
- getShippingMethodID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the shipping method ID or null if none is set.

    **Returns:**
    - the shipping method ID or null if none is set.


---

### getShippingPriceAdjustmentByPromotionID(String)
- ~~getShippingPriceAdjustmentByPromotionID(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)~~
  - : Returns the shipping price adjustment associated with the specified promotion ID.

    **Parameters:**
    - promotionID - the promotion ID

    **Returns:**
    - The price adjustment associated with the given promotion ID


---

### getShippingPriceAdjustments()
- getShippingPriceAdjustments(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of price adjustments that have been applied to the shipping costs of the shipment, for
      example by the promotions engine.
      
      Note that this method returns all shipping price adjustments in this shipment, regardless of which shipping line
      item they belong to. Use [ShippingLineItem.getShippingPriceAdjustments()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md#getshippingpriceadjustments) to retrieve the shipping
      price adjustments associated with a specific shipping line item.


    **Returns:**
    - a collection of price adjustments that have been applied to the shipping costs of the shipment.


---

### getShippingStatus()
- getShippingStatus(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the shipping status. Possible values are SHIPMENT\_NOTSHIPPED or SHIPMENT\_SHIPPED.

    **Returns:**
    - the shipping status. Possible values are SHIPMENT\_NOTSHIPPED or SHIPMENT\_SHIPPED.


---

### getShippingTotalGrossPrice()
- getShippingTotalGrossPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the sum of all shipping line items of the shipment, including tax, excluding shipping adjustments.

    **Returns:**
    - the sum of all shipping line items of the shipment, including tax, excluding shipping adjustments.


---

### getShippingTotalNetPrice()
- getShippingTotalNetPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the sum of all shipping line items of the shipment, excluding tax and adjustments.

    **Returns:**
    - the sum of all shipping line items of the shipment, excluding tax and adjustments.


---

### getShippingTotalPrice()
- getShippingTotalPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the shipping total price. If the line item container is based on net pricing the shipping total net price
      is returned. If the line item container is based on gross pricing the shipping total gross price is returned.


    **Returns:**
    - either the shipping total net or gross price


---

### getShippingTotalTax()
- getShippingTotalTax(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the tax of all shipping line items of the shipment before shipping adjustments have been applied.

    **Returns:**
    - the tax of all shipping line items of the shipment before shipping adjustments have been applied.


---

### getStandardShippingLineItem()
- getStandardShippingLineItem(): [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)
  - : Convenience method. Same as `getShippingLineItem(ShippingLineItem.STANDARD_SHIPPING_ID)`

    **Returns:**
    - The standard shipping line item, or null if it does not exist.


---

### getTotalGrossPrice()
- getTotalGrossPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the total gross price of the shipment in the purchase currency. The total gross price is the sum of
      product prices, service prices, adjustments, and tax.


    **Returns:**
    - the grand total price gross of tax for the shipment, in purchase currency.


---

### getTotalNetPrice()
- getTotalNetPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the total net price of the shipment in the purchase currency. The total net price is the sum of product
      prices, service prices, and adjustments, excluding tax.


    **Returns:**
    - the grand total price for the shipment net of tax, in purchase currency.


---

### getTotalTax()
- getTotalTax(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the total tax for the shipment in the purchase currency.

    **Returns:**
    - the total tax for the shipment, in purchase currency.


---

### getTrackingNumber()
- getTrackingNumber(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tracking number of this shipment.

    **Returns:**
    - the tracking number of this shipment.


---

### isDefault()
- isDefault(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this is the default shipment. The default is the shipment with ID "me". If no shipment with
      ID "me" exists, the shipment with the lowest ID is used as the default. A "me" shipment can be absent if
      [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) removed it for being empty, in which case another
      shipment becomes the default.


    **Returns:**
    - `true` if this shipment is the default shipment


---

### isGift()
- isGift(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this line item represents a gift, false otherwise.

    **Returns:**
    - true if this line item represents a gift, false otherwise.


---

### removeShippingLineItem(ShippingLineItem)
- removeShippingLineItem(shippingLineItem: [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)): void
  - : Removes the specified shipping line item and any of its dependent shipping price adjustments.

    **Parameters:**
    - shippingLineItem - The shipping line item to be removed.


---

### removeShippingPriceAdjustment(PriceAdjustment)
- ~~removeShippingPriceAdjustment(priceAdjustment: [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)): void~~
  - : Removes the specified shipping price adjustment from the shipment.

    **Parameters:**
    - priceAdjustment - The price adjustment line item to remove

    **Deprecated:**
**warning:** Deprecated in favor of
            [ShippingLineItem.removeShippingPriceAdjustment(PriceAdjustment)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md#removeshippingpriceadjustmentpriceadjustment) since shipping price
            adjustments belong to a specific shipping line item.

---

### setGift(Boolean)
- setGift(isGift: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Controls if this line item is a gift or not.

    **Parameters:**
    - isGift - set to true if you want this line item to represent a gift.


---

### setGiftMessage(String)
- setGiftMessage(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the value to set for the gift message.

    **Parameters:**
    - message - the value to set for the gift message.


---

### setShippingMethod(ShippingMethod)
- setShippingMethod(method: [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)): void
  - : Set the specified shipping method for the specified shipment.

    **Parameters:**
    - method - the shipping method to use.


---

### setShippingStatus(Number)
- setShippingStatus(status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the shipping status of the shipment. 
      
      Possible values are [SHIPPING_STATUS_NOTSHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#shipping_status_notshipped) or [SHIPPING_STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md#shipping_status_shipped).


    **Parameters:**
    - status - Shipment shipping status


---

### setTrackingNumber(String)
- setTrackingNumber(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the tracking number of this shipment.

    **Parameters:**
    - aValue - the tracking number of this shipment.


---


