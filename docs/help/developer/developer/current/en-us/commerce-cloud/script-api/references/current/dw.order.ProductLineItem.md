---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 974f8f73ab1e4e58d22a54ec00a1314a7a37a855b6cfdf5c1f4c3839cfe469e6
title: Class ProductLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.ProductLineItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9408c9603f34d8ed6caac83d5da473a2024b38b46173c09ee5bc789db849c20a
products:
  - B2C Commerce
---

# Class ProductLineItem

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md)
        - [dw.order.ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)

Represents a specific product line item.


## Property Summary

| Property                                                                                                                                            | Description                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [adjustedGrossPrice](#adjustedgrossprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                                                 | Returns the gross price of the product line item after applying all product-level  adjustments.                                                                                                                                                                                      |
| [adjustedNetPrice](#adjustednetprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                                                     | Returns the net price of the product line item after applying all product-level  adjustments.                                                                                                                                                                                        |
| [adjustedPrice](#adjustedprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                                                           | Returns the price of the product line item after applying all product-level  adjustments.                                                                                                                                                                                            |
| [adjustedTax](#adjustedtax): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                                                               | Returns the tax of the unit after applying adjustments, in the purchase currency.                                                                                                                                                                                                    |
| [bonusDiscountLineItem](#bonusdiscountlineitem): [BonusDiscountLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md) `(read-only)`                           | Returns the parent bonus discount line item of this line item.                                                                                                                                                                                                                       |
| [bonusProductLineItem](#bonusproductlineitem): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                         | Identifies if the product line item represents a bonus line item.                                                                                                                                                                                                                    |
| [bundledProductLineItem](#bundledproductlineitem): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                     | Identifies if the product line item represents a bundled line item.                                                                                                                                                                                                                  |
| [bundledProductLineItems](#bundledproductlineitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                                              | Returns a collection containing the bundled product line items.                                                                                                                                                                                                                      |
| [catalogProduct](#catalogproduct): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                                     | Returns true if the product line item represents a catalog product.                                                                                                                                                                                                                  |
| [category](#category): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)                                                                                           | Returns the category the product line item is associated with.                                                                                                                                                                                                                       |
| [categoryID](#categoryid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                                             | Returns the ID of the category the product line item is associated with.                                                                                                                                                                                                             |
| [externalLineItemStatus](#externallineitemstatus): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                     | Returns the value set for the external line item status  or null if no value set.                                                                                                                                                                                                    |
| [externalLineItemText](#externallineitemtext): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                         | Returns the value set for the external line item text  or null if no value set.                                                                                                                                                                                                      |
| [gift](#gift): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)                                                                                                       | Returns true if this line item represents a gift, false otherwise.                                                                                                                                                                                                                   |
| [giftMessage](#giftmessage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                                           | Returns the value set for gift message or null if no value set.                                                                                                                                                                                                                      |
| [manufacturerName](#manufacturername): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                                 | Returns the name of the manfacturer of the product.                                                                                                                                                                                                                                  |
| [manufacturerSKU](#manufacturersku): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                                   | Returns the name of the manfacturer's SKU of this product line item.                                                                                                                                                                                                                 |
| [minOrderQuantity](#minorderquantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`                                                               | Returns the minimal order quantity allowed for the product represented by the  ProductLineItem (copied from product on initialization).                                                                                                                                              |
| [minOrderQuantityValue](#minorderquantityvalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)                                                                       | Return the value portion of getMinOrderQuantity().                                                                                                                                                                                                                                   |
| [optionID](#optionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                                                                   | Returns the ID of the product option this product line item  represents.                                                                                                                                                                                                             |
| [optionModel](#optionmodel): [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md) `(read-only)`                                                   | Returns the product option model for a product line item representing an option product.                                                                                                                                                                                             |
| [optionProductLineItem](#optionproductlineitem): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                       | Identifies if the product line item represents an option line item.                                                                                                                                                                                                                  |
| [optionProductLineItems](#optionproductlineitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                                                | Returns a collection containing option product line items.                                                                                                                                                                                                                           |
| [optionValueID](#optionvalueid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                                                         | Returns the ID of the product option value this product line item  represents.                                                                                                                                                                                                       |
| [orderItem](#orderitem): [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) `(read-only)`                                                                           | Returns the [order-item extension](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) for this item, or null.                                                                                                                                                                                                    |
| [parent](#parent): [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md) `(read-only)`                                                                     | Returns the parent line item of this line item or null if the line item  is independent.                                                                                                                                                                                             |
| [position](#position): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)                                                                                                 | Returns the position within the line item container assigned to the ProductLineItem upon its creation, may be  used as a sort-order.                                                                                                                                                 |
| [priceAdjustments](#priceadjustments): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                                                            | Returns an iterator of price adjustments that have been applied to this  product line item such as promotions on the purchase price  (i.e.                                                                                                                                           |
| [product](#product): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)`                                                                                 | Returns the product associated with the product line item.                                                                                                                                                                                                                           |
| [productID](#productid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                                                                 | Returns the ID of the related product.                                                                                                                                                                                                                                               |
| [productInventoryList](#productinventorylist): [ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md)                                           | Returns the inventory list the product line item is associated with.                                                                                                                                                                                                                 |
| [productInventoryListID](#productinventorylistid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                     | Returns the ID of the inventory list the product line item is associated with.                                                                                                                                                                                                       |
| [productListItem](#productlistitem): [ProductListItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md) `(read-only)`                                                | Returns the associated ProductListItem.                                                                                                                                                                                                                                              |
| [productName](#productname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                                           | Returns the name of the product that was copied when  product was added to line item container.                                                                                                                                                                                      |
| [proratedPrice](#proratedprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                                                           | Returns the price of this product line item after considering all  dependent price adjustments and prorating all Buy-X-Get-Y  and order-level discounts, according to the scheme described in  [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices). |
| [proratedPriceAdjustmentPrices](#proratedpriceadjustmentprices): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`                                                | Returns a Map of PriceAdjustment to Money instances.                                                                                                                                                                                                                                 |
| [qualifyingProductLineItemForBonusProduct](#qualifyingproductlineitemforbonusproduct): [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md) `(read-only)` | Returns the ProductLineItem that qualified the basket for this bonus product.                                                                                                                                                                                                        |
| [quantity](#quantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`                                                                               | Returns the quantity of the product represented by this ProductLineItem.                                                                                                                                                                                                             |
| [quantityValue](#quantityvalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)                                                                                       | Returns the value of the quantity of this ProductLineItem.                                                                                                                                                                                                                           |
| [relatedBonusProductLineItems](#relatedbonusproductlineitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                                    | Returns all bonus product line items for which this line item is a  qualifying product line item.                                                                                                                                                                                    |
| [reserved](#reserved): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                                                 | Returns if the product line item is reserved.                                                                                                                                                                                                                                        |
| [shipment](#shipment): [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)                                                                                             | Returns the associated Shipment.                                                                                                                                                                                                                                                     |
| [shippingLineItem](#shippinglineitem): [ProductShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingLineItem.md) `(read-only)`                                 | Returns the dependent shipping line item of this line item.                                                                                                                                                                                                                          |
| [stepQuantity](#stepquantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`                                                                       | Returns step quantity allowed for the product represented by the ProductLineItem  (copied from product on initialization).                                                                                                                                                           |
| [stepQuantityValue](#stepquantityvalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)                                                                               | Return the value portion of getStepQuantity().                                                                                                                                                                                                                                       |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                                                                            | Description                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [createPriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#createpriceadjustmentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                    | Creates a product price adjustment.                                                                                                                                                                                                                                                  |
| [createPriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#createpriceadjustmentstring-discount)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md))                                      | Creates a product price adjustment representing a specific discount.                                                                                                                                                                                                                 |
| [createShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#createshippinglineitem)()                                                                                                                    | Creates the dependent shipping line item for this line item.                                                                                                                                                                                                                         |
| [getAdjustedGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedgrossprice)()                                                                                                                      | Returns the gross price of the product line item after applying all product-level  adjustments.                                                                                                                                                                                      |
| [getAdjustedNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustednetprice)()                                                                                                                          | Returns the net price of the product line item after applying all product-level  adjustments.                                                                                                                                                                                        |
| [getAdjustedPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedprice)()                                                                                                                                | Returns the price of the product line item after applying all product-level  adjustments.                                                                                                                                                                                            |
| [getAdjustedPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedpriceboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))                                                                                           | Returns the price of this product line item after considering all  dependent price adjustments and optionally prorating all order-level  price adjustments.                                                                                                                          |
| [getAdjustedTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedtax)()                                                                                                                                    | Returns the tax of the unit after applying adjustments, in the purchase currency.                                                                                                                                                                                                    |
| [getBonusDiscountLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getbonusdiscountlineitem)()                                                                                                                | Returns the parent bonus discount line item of this line item.                                                                                                                                                                                                                       |
| [getBundledProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getbundledproductlineitems)()                                                                                                            | Returns a collection containing the bundled product line items.                                                                                                                                                                                                                      |
| [getCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getcategory)()                                                                                                                                          | Returns the category the product line item is associated with.                                                                                                                                                                                                                       |
| [getCategoryID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getcategoryid)()                                                                                                                                      | Returns the ID of the category the product line item is associated with.                                                                                                                                                                                                             |
| [getExternalLineItemStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getexternallineitemstatus)()                                                                                                              | Returns the value set for the external line item status  or null if no value set.                                                                                                                                                                                                    |
| [getExternalLineItemText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getexternallineitemtext)()                                                                                                                  | Returns the value set for the external line item text  or null if no value set.                                                                                                                                                                                                      |
| [getGiftMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getgiftmessage)()                                                                                                                                    | Returns the value set for gift message or null if no value set.                                                                                                                                                                                                                      |
| [getManufacturerName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getmanufacturername)()                                                                                                                          | Returns the name of the manfacturer of the product.                                                                                                                                                                                                                                  |
| [getManufacturerSKU](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getmanufacturersku)()                                                                                                                            | Returns the name of the manfacturer's SKU of this product line item.                                                                                                                                                                                                                 |
| [getMinOrderQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getminorderquantity)()                                                                                                                          | Returns the minimal order quantity allowed for the product represented by the  ProductLineItem (copied from product on initialization).                                                                                                                                              |
| [getMinOrderQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getminorderquantityvalue)()                                                                                                                | Return the value portion of getMinOrderQuantity().                                                                                                                                                                                                                                   |
| [getOptionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getoptionid)()                                                                                                                                          | Returns the ID of the product option this product line item  represents.                                                                                                                                                                                                             |
| [getOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getoptionmodel)()                                                                                                                                    | Returns the product option model for a product line item representing an option product.                                                                                                                                                                                             |
| [getOptionProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getoptionproductlineitems)()                                                                                                              | Returns a collection containing option product line items.                                                                                                                                                                                                                           |
| [getOptionValueID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getoptionvalueid)()                                                                                                                                | Returns the ID of the product option value this product line item  represents.                                                                                                                                                                                                       |
| [getOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getorderitem)()                                                                                                                                        | Returns the [order-item extension](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) for this item, or null.                                                                                                                                                                                                    |
| [getParent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getparent)()                                                                                                                                              | Returns the parent line item of this line item or null if the line item  is independent.                                                                                                                                                                                             |
| [getPosition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getposition)()                                                                                                                                          | Returns the position within the line item container assigned to the ProductLineItem upon its creation, may be  used as a sort-order.                                                                                                                                                 |
| [getPriceAdjustmentByPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getpriceadjustmentbypromotionidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                | Returns the first price adjustment associated to the specified promotion ID.                                                                                                                                                                                                         |
| [getPriceAdjustmentByPromotionIDAndCouponCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getpriceadjustmentbypromotionidandcouponcodestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the price adjustment associated to the specified promotion ID and coupon code combination.                                                                                                                                                                                   |
| [getPriceAdjustments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getpriceadjustments)()                                                                                                                          | Returns an iterator of price adjustments that have been applied to this  product line item such as promotions on the purchase price  (i.e.                                                                                                                                           |
| [getPriceAdjustmentsByPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getpriceadjustmentsbypromotionidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                              | Returns the collection of price adjustments associated to the specified promotion ID.                                                                                                                                                                                                |
| [getProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproduct)()                                                                                                                                            | Returns the product associated with the product line item.                                                                                                                                                                                                                           |
| [getProductID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproductid)()                                                                                                                                        | Returns the ID of the related product.                                                                                                                                                                                                                                               |
| [getProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproductinventorylist)()                                                                                                                  | Returns the inventory list the product line item is associated with.                                                                                                                                                                                                                 |
| [getProductInventoryListID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproductinventorylistid)()                                                                                                              | Returns the ID of the inventory list the product line item is associated with.                                                                                                                                                                                                       |
| [getProductListItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproductlistitem)()                                                                                                                            | Returns the associated ProductListItem.                                                                                                                                                                                                                                              |
| [getProductName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproductname)()                                                                                                                                    | Returns the name of the product that was copied when  product was added to line item container.                                                                                                                                                                                      |
| [getProratedPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproratedprice)()                                                                                                                                | Returns the price of this product line item after considering all  dependent price adjustments and prorating all Buy-X-Get-Y  and order-level discounts, according to the scheme described in  [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices). |
| [getProratedPriceAdjustmentPrices](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproratedpriceadjustmentprices)()                                                                                                | Returns a Map of PriceAdjustment to Money instances.                                                                                                                                                                                                                                 |
| [getQualifyingProductLineItemForBonusProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getqualifyingproductlineitemforbonusproduct)()                                                                          | Returns the ProductLineItem that qualified the basket for this bonus product.                                                                                                                                                                                                        |
| [getQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getquantity)()                                                                                                                                          | Returns the quantity of the product represented by this ProductLineItem.                                                                                                                                                                                                             |
| [getQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getquantityvalue)()                                                                                                                                | Returns the value of the quantity of this ProductLineItem.                                                                                                                                                                                                                           |
| [getRelatedBonusProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getrelatedbonusproductlineitems)()                                                                                                  | Returns all bonus product line items for which this line item is a  qualifying product line item.                                                                                                                                                                                    |
| [getShipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getshipment)()                                                                                                                                          | Returns the associated Shipment.                                                                                                                                                                                                                                                     |
| [getShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getshippinglineitem)()                                                                                                                          | Returns the dependent shipping line item of this line item.                                                                                                                                                                                                                          |
| [getStepQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getstepquantity)()                                                                                                                                  | Returns step quantity allowed for the product represented by the ProductLineItem  (copied from product on initialization).                                                                                                                                                           |
| [getStepQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getstepquantityvalue)()                                                                                                                        | Return the value portion of getStepQuantity().                                                                                                                                                                                                                                       |
| [isBonusProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#isbonusproductlineitem)()                                                                                                                    | Identifies if the product line item represents a bonus line item.                                                                                                                                                                                                                    |
| [isBundledProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#isbundledproductlineitem)()                                                                                                                | Identifies if the product line item represents a bundled line item.                                                                                                                                                                                                                  |
| [isCatalogProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#iscatalogproduct)()                                                                                                                                | Returns true if the product line item represents a catalog product.                                                                                                                                                                                                                  |
| [isGift](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#isgift)()                                                                                                                                                    | Returns true if this line item represents a gift, false otherwise.                                                                                                                                                                                                                   |
| [isOptionProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#isoptionproductlineitem)()                                                                                                                  | Identifies if the product line item represents an option line item.                                                                                                                                                                                                                  |
| [isReserved](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#isreserved)()                                                                                                                                            | Returns if the product line item is reserved.                                                                                                                                                                                                                                        |
| [removePriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#removepriceadjustmentpriceadjustment)([PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md))                                                         | Removes the specified price adjustment from the product line item.                                                                                                                                                                                                                   |
| [removeShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#removeshippinglineitem)()                                                                                                                    | Removes the dependent shipping line item for this line item.                                                                                                                                                                                                                         |
| [replaceProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#replaceproductproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md))                                                                                             | Replaces the current product of the product line item with the product specified in parameter _newProduct_.                                                                                                                                                                          |
| [setCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setcategorycategory)([Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md))                                                                                                | Sets the specified category as the product line item category context.                                                                                                                                                                                                               |
| [setCategoryID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setcategoryidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                                    | Sets the ID of the category the product line item is associated with.                                                                                                                                                                                                                |
| [setExternalLineItemStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setexternallineitemstatusstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                            | Sets the value to set for the external line item status.                                                                                                                                                                                                                             |
| [setExternalLineItemText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setexternallineitemtextstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                | Sets the value to set for the external line item text.                                                                                                                                                                                                                               |
| [setGift](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setgiftboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))                                                                                                             | Controls if this line item is a gift or not.                                                                                                                                                                                                                                         |
| [setGiftMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setgiftmessagestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                                  | Sets the value to set for the gift message.                                                                                                                                                                                                                                          |
| [setManufacturerName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setmanufacturernamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                        | Sets the name of the manufacturer of this product.                                                                                                                                                                                                                                   |
| [setManufacturerSKU](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setmanufacturerskustring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                          | Sets the SKU of the manufacturer of this product.                                                                                                                                                                                                                                    |
| [setMinOrderQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setminorderquantityvaluenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                              | Set the minimum order quantity value for this object.                                                                                                                                                                                                                                |
| [setPosition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setpositionnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                                        | Sets the position within the line item container.                                                                                                                                                                                                                                    |
| [setPriceValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setpricevaluenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                                    | Sets price attributes of the line item based on the current  purchase currency, taxation policy and line item quantity.                                                                                                                                                              |
| [setProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setproductinventorylistproductinventorylist)([ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md))                                    | Sets the specified inventory list as the product line item inventory context.                                                                                                                                                                                                        |
| [setProductInventoryListID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setproductinventorylistidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                            | Sets the ID of the inventory list the product line item is associated with.                                                                                                                                                                                                          |
| [setProductName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setproductnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                                  | Sets the name of the product.                                                                                                                                                                                                                                                        |
| [setQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setquantityvaluenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                              | Updates the quantity value of the product line item.                                                                                                                                                                                                                                 |
| [setShipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setshipmentshipment)([Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md))                                                                                                  | Associates the specified product line item with the specified shipment.                                                                                                                                                                                                              |
| [setStepQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setstepquantityvaluenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                      | Set the step quantity value for this object.                                                                                                                                                                                                                                         |
| [updateOptionPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#updateoptionprice)()                                                                                                                              | Determines and sets the price of a option line item based on the selected option value this line item represents.                                                                                                                                                                    |
| [updateOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#updateoptionvalueproductoptionvalue)([ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md))                                                      | Updates an option line item with a new option value.                                                                                                                                                                                                                                 |
| ~~[updatePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#updatepricemoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md))~~                                                                                                       | Updates the price attributes of the line item based  on the specified price.                                                                                                                                                                                                         |
| ~~[updateQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#updatequantitynumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))~~                                                                                              | Updates the quantity value of the product line item and all its dependent product line items.                                                                                                                                                                                        |

### Methods inherited from class LineItem

[getBasePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getbaseprice), [getGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getgrossprice), [getLineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getlineitemctnr), [getLineItemText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getlineitemtext), [getNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getnetprice), [getPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getprice), [getPriceValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getpricevalue), [getTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettax), [getTaxBasis](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxbasis), [getTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxclassid), [getTaxRate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxrate), [getTaxes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxes), [setBasePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setbasepricemoney), [setGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setgrosspricemoney), [setLineItemText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setlineitemtextstring), [setNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setnetpricemoney), [setPriceValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setpricevaluenumber), [setTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxmoney), [setTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxclassidstring), [setTaxRate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxratenumber), [setTaxes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection), [updatePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatepricemoney), [updateTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatetaxnumber), [updateTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatetaxnumber-money), [updateTaxAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatetaxamountmoney)
### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### adjustedGrossPrice
- adjustedGrossPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the gross price of the product line item after applying all product-level
      adjustments.


    **See Also:**
    - [getAdjustedNetPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustednetprice)
    - [getAdjustedPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedprice)


---

### adjustedNetPrice
- adjustedNetPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the net price of the product line item after applying all product-level
      adjustments.


    **See Also:**
    - [getAdjustedGrossPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedgrossprice)
    - [getAdjustedPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedprice)


---

### adjustedPrice
- adjustedPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the price of the product line item after applying all product-level
      adjustments. For net pricing the adjusted net price is returned
      (see [getAdjustedNetPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustednetprice)). For gross pricing, the adjusted
      gross price is returned (see [getAdjustedGrossPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedgrossprice)).


    **See Also:**
    - [getAdjustedGrossPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedgrossprice)
    - [getAdjustedNetPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustednetprice)


---

### adjustedTax
- adjustedTax: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the tax of the unit after applying adjustments, in the purchase currency.


---

### bonusDiscountLineItem
- bonusDiscountLineItem: [BonusDiscountLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md) `(read-only)`
  - : Returns the parent bonus discount line item of this line item.  Only
      bonus product line items that have been selected by the customer as
      part of a BONUS\_CHOICE discount have one of these.



---

### bonusProductLineItem
- bonusProductLineItem: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the product line item represents a bonus line item.


---

### bundledProductLineItem
- bundledProductLineItem: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the product line item represents a bundled line item.


---

### bundledProductLineItems
- bundledProductLineItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection containing the bundled product line items.


---

### catalogProduct
- catalogProduct: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if the product line item represents a catalog product.
      
      
      That flag is determined during product line item creation with
      [LineItemCtnr.createProductLineItem(String, Shipment)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createproductlineitemstring-shipment), stored at the line item container and can
      be accessed as productLineItem.catalogProduct. It represents what can be evaluated with
      
      
      ```
      dw.catalog.ProductMgr.getProduct( productID ) != null
          && dw.catalog.ProductMgr.getProduct( productID ).isAssignedToSiteCatalog()
      ```
      
      
      If the product is not available during product line item creation it is considered a non catalog product line item without
      connection to a product.


    **See Also:**
    - [getProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproduct)


---

### category
- category: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
  - : Returns the category the product line item is associated with. If the
      line item is not associated with a category, or the category does not
      exist in the site catalog, the method returns null.



---

### categoryID
- categoryID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the category the product line item is associated with.


---

### externalLineItemStatus
- externalLineItemStatus: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value set for the external line item status
      or null if no value set.



---

### externalLineItemText
- externalLineItemText: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value set for the external line item text
      or null if no value set.



---

### gift
- gift: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this line item represents a gift, false otherwise.


---

### giftMessage
- giftMessage: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value set for gift message or null if no value set.


---

### manufacturerName
- manufacturerName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the manfacturer of the product.


---

### manufacturerSKU
- manufacturerSKU: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the manfacturer's SKU of this product line item.


---

### minOrderQuantity
- minOrderQuantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`
  - : Returns the minimal order quantity allowed for the product represented by the
      ProductLineItem (copied from product on initialization).
      Note: the quantity of a ProductLineItem must obey the limits set by the
      ProductLineItem's attributes 'MinOrderQuantity' and 'StepQuantity', i.e.
      for a 'MinOrderQuantity' of 2.0 and a 'StepQuantity' of 2.5 then values
      2.0, 4.5, 7.0... are allowed values.



---

### minOrderQuantityValue
- minOrderQuantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the value portion of getMinOrderQuantity().


---

### optionID
- optionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the product option this product line item
      represents. If the product line item does not represent an option,
      null is returned.



---

### optionModel
- optionModel: [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md) `(read-only)`
  - : Returns the product option model for a product line item representing an option product.
      
      
      The returned option model has preselected values based on the dependent option line items of this product line
      item. Null is returned if this line item does not represent an option product.



---

### optionProductLineItem
- optionProductLineItem: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the product line item represents an option line item.
      Option line items do not represent true products but rather options of
      products.  An option line item always has a parent product line item
      representing a true product.



---

### optionProductLineItems
- optionProductLineItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection containing option product line items.


---

### optionValueID
- optionValueID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the product option value this product line item
      represents. If the product line item does not represent an option,
      null is returned.



---

### orderItem
- orderItem: [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) `(read-only)`
  - : Returns the [order-item extension](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) for this item, or null. An order-item
      extension will only exist for a ProductLineItem which belongs to an [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md).
      
      
      Order post-processing APIs (gillian) are now inactive by default and will throw
      an exception if accessed. Activation needs preliminary approval by Product Management.
      Please contact support in this case. Existing customers using these APIs are not
      affected by this change and can use the APIs until further notice.



---

### parent
- parent: [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md) `(read-only)`
  - : Returns the parent line item of this line item or null if the line item
      is independent.



---

### position
- position: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the position within the line item container assigned to the ProductLineItem upon its creation, may be
      used as a sort-order.
      
      
      The position is updated in the following way:
      
      - When a ProductLineItem is added to the LineItemCtnr, it is assigned the next available position, based on the  current count
      - When a ProductLineItem is removed from the LineItemCtnr then LineItemCtnr method reassignPositions is called,  so that the 'gap' left by the removed line-item is refilled. This method is dependent on no 2 ProductLineItem  having the same position.
      - When a LineItemCtnr is copied (e.g. when a PlacedOrder is created from a Basket), no special position  handling is necessary as the ProductLineItems are added according to their current position ordering in the  source LineItemCtnr.



---

### priceAdjustments
- priceAdjustments: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns an iterator of price adjustments that have been applied to this
      product line item such as promotions on the purchase price
      (i.e. $10 Off or 10% Off).



---

### product
- product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)`
  - : Returns the product associated with the product line item.
      
      
      The product line item might not be related to an actual catalog product, for example if it represents an option,
      or was not created from a catalog product, or if the product does not exist in the catalog anymore. In these
      cases, the method returns null.


    **See Also:**
    - [isCatalogProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#iscatalogproduct)


---

### productID
- productID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the related product.
      
      
      Returns empty if no product is related.


    **See Also:**
    - [isCatalogProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#iscatalogproduct)
    - [getProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproduct)


---

### productInventoryList
- productInventoryList: [ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md)
  - : Returns the inventory list the product line item is associated with. If the
      line item is not associated with a inventory list, or the inventory list does not
      exist, the method returns null.



---

### productInventoryListID
- productInventoryListID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the inventory list the product line item is associated with.


---

### productListItem
- productListItem: [ProductListItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md) `(read-only)`
  - : Returns the associated ProductListItem.


---

### productName
- productName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the product that was copied when
      product was added to line item container.



---

### proratedPrice
- proratedPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the price of this product line item after considering all
      dependent price adjustments and prorating all Buy-X-Get-Y
      and order-level discounts, according to the scheme described in
      [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices). For net pricing the
      net price is returned. For gross pricing, the gross price is returned.



---

### proratedPriceAdjustmentPrices
- proratedPriceAdjustmentPrices: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns a Map of PriceAdjustment to Money instances. They keys to this
      map are the price adjustments that apply to this ProductLineItem either
      directly or indirectly when discounts are prorated according to the
      scheme described in [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices).
      The values in the map are the portion of the adjustment which applies to
      this particular product line item.



---

### qualifyingProductLineItemForBonusProduct
- qualifyingProductLineItemForBonusProduct: [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md) `(read-only)`
  - : Returns the ProductLineItem that qualified the basket for this bonus product.
      
      
      This method is only applicable if the product line item is a bonus product line item, and if the promotion is a
      product promotion with number of qualifying products granting a bonus-product discount. If these conditions
      aren't met, the method returns null. If there are multiple product line items that triggered this bonus product,
      this method returns the last one by position within the order.



---

### quantity
- quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`
  - : Returns the quantity of the product represented by this ProductLineItem.


---

### quantityValue
- quantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the quantity of this ProductLineItem.


---

### relatedBonusProductLineItems
- relatedBonusProductLineItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all bonus product line items for which this line item is a
      qualifying product line item. This method is usually called when
      rendering the cart so that bonus products can be shown next to the
      products that triggered their creation.



---

### reserved
- reserved: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns if the product line item is reserved.
      
      
      Reservations for the basket can be created with e.g. [Basket.reserveInventory(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventorynumber).
      
      
      Method must only be called for basket product line items. Exception is thrown if called for order product line
      item.



---

### shipment
- shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)
  - : Returns the associated Shipment.


---

### shippingLineItem
- shippingLineItem: [ProductShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingLineItem.md) `(read-only)`
  - : Returns the dependent shipping line item of this line item.
      The shipping line item can define product-specific shipping
      costs for this product line item.



---

### stepQuantity
- stepQuantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`
  - : Returns step quantity allowed for the product represented by the ProductLineItem
      (copied from product on initialization).
      Note: the quantity of a ProductLineItem must obey the limits set by the
      ProductLineItem's attributes 'MinOrderQuantity' and 'StepQuantity', i.e.
      for a 'MinOrderQuantity' of 2.0 and a 'StepQuantity' of 2.5 then values
      2.0, 4.5, 7.0... are allowed values.



---

### stepQuantityValue
- stepQuantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the value portion of getStepQuantity().


---

## Method Details

### createPriceAdjustment(String)
- createPriceAdjustment(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)
  - : Creates a product price adjustment.
      
      
      The price adjustment line item is being initialized with the tax class code and tax rate of the product line
      item. The promotion ID is mandatory and must not be the ID of any actual promotion defined in B2C Commerce. If
      there already exists a price adjustment for the same promotionID, an exception is thrown.


    **Parameters:**
    - promotionID - Promotion ID

    **Returns:**
    - The new price adjustment


---

### createPriceAdjustment(String, Discount)
- createPriceAdjustment(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), discount: [Discount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.Discount.md)): [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)
  - : Creates a product price adjustment representing a specific discount. The price adjustment line item is
      initialized with the tax class code and tax rate of the product line item.
      
      
      The promotion ID is mandatory and must not be the ID of any actual promotion defined in B2C Commerce. If a price
      adjustment already exists for the same promotionID, an exception is thrown.
      
      
      
      
      The possible discounts are [FixedPriceDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.FixedPriceDiscount.md), [AmountDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.AmountDiscount.md),
      [PercentageDiscount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.campaign.PercentageDiscount.md). Example:
      
      
      
      
      ```
      var myProductItem : dw.order.ProductLineItem; // assume known
      var paFixedUnitPrice100 : dw.order.PriceAdjustment = myProductItem.createPriceAdjustment("myPromotionID1", new FixedPriceDiscount(100.00));
      var paTenPercent : dw.order.PriceAdjustment = myProductItem.createPriceAdjustment("myPromotionID2", new PercentageDiscount(10));
      var paReduceBy20 : dw.order.PriceAdjustment = myProductItem.createPriceAdjustment("myPromotionID3", new AmountDiscount(20.00);
      ```


    **Parameters:**
    - promotionID - Unique custom promotion ID, not null
    - discount - The desired discount, not null

    **Returns:**
    - The new custom price adjustment


---

### createShippingLineItem()
- createShippingLineItem(): [ProductShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingLineItem.md)
  - : Creates the dependent shipping line item for this line item.
      The shipping line item can define product-specific shipping
      costs for this product line item.
      This method has replace semantics: If there is an existing
      shipping line item it will be replaced
      with a new shipping line item.


    **Returns:**
    - the created shipping line item


---

### getAdjustedGrossPrice()
- getAdjustedGrossPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the gross price of the product line item after applying all product-level
      adjustments.


    **Returns:**
    - gross price after applying product-level adjustments

    **See Also:**
    - [getAdjustedNetPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustednetprice)
    - [getAdjustedPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedprice)


---

### getAdjustedNetPrice()
- getAdjustedNetPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the net price of the product line item after applying all product-level
      adjustments.


    **Returns:**
    - net price after applying product-level adjustments

    **See Also:**
    - [getAdjustedGrossPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedgrossprice)
    - [getAdjustedPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedprice)


---

### getAdjustedPrice()
- getAdjustedPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the price of the product line item after applying all product-level
      adjustments. For net pricing the adjusted net price is returned
      (see [getAdjustedNetPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustednetprice)). For gross pricing, the adjusted
      gross price is returned (see [getAdjustedGrossPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedgrossprice)).


    **Returns:**
    - Adjusted net or gross price

    **See Also:**
    - [getAdjustedGrossPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedgrossprice)
    - [getAdjustedNetPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustednetprice)


---

### getAdjustedPrice(Boolean)
- getAdjustedPrice(applyOrderLevelAdjustments: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the price of this product line item after considering all
      dependent price adjustments and optionally prorating all order-level
      price adjustments. For net pricing the net price is returned. For gross
      pricing, the gross price is returned.


    **Parameters:**
    - applyOrderLevelAdjustments - If true, order-level adjustments will             be applied to line item price.

    **Returns:**
    - Adjusted net or gross price

    **See Also:**
    - [getAdjustedPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getadjustedprice)


---

### getAdjustedTax()
- getAdjustedTax(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the tax of the unit after applying adjustments, in the purchase currency.

    **Returns:**
    - the tax of the unit after applying adjustments, in the purchase currency.


---

### getBonusDiscountLineItem()
- getBonusDiscountLineItem(): [BonusDiscountLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BonusDiscountLineItem.md)
  - : Returns the parent bonus discount line item of this line item.  Only
      bonus product line items that have been selected by the customer as
      part of a BONUS\_CHOICE discount have one of these.


    **Returns:**
    - the bonus discount line item of this line item or null


---

### getBundledProductLineItems()
- getBundledProductLineItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection containing the bundled product line items.

    **Returns:**
    - a collection containing the bundled product line items.


---

### getCategory()
- getCategory(): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
  - : Returns the category the product line item is associated with. If the
      line item is not associated with a category, or the category does not
      exist in the site catalog, the method returns null.


    **Returns:**
    - Category or null


---

### getCategoryID()
- getCategoryID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the category the product line item is associated with.

    **Returns:**
    - Category ID or null.


---

### getExternalLineItemStatus()
- getExternalLineItemStatus(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value set for the external line item status
      or null if no value set.


    **Returns:**
    - the value set for the external line item status
      or null if no value set.



---

### getExternalLineItemText()
- getExternalLineItemText(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value set for the external line item text
      or null if no value set.


    **Returns:**
    - the value set for the external line item text
      or null if no value set.



---

### getGiftMessage()
- getGiftMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value set for gift message or null if no value set.

    **Returns:**
    - the value set for gift message or null if no value set.


---

### getManufacturerName()
- getManufacturerName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the manfacturer of the product.

    **Returns:**
    - The name of the manfacturer of the product.


---

### getManufacturerSKU()
- getManufacturerSKU(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the manfacturer's SKU of this product line item.

    **Returns:**
    - the name of the manfacturer's SKU of this product line item.


---

### getMinOrderQuantity()
- getMinOrderQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the minimal order quantity allowed for the product represented by the
      ProductLineItem (copied from product on initialization).
      Note: the quantity of a ProductLineItem must obey the limits set by the
      ProductLineItem's attributes 'MinOrderQuantity' and 'StepQuantity', i.e.
      for a 'MinOrderQuantity' of 2.0 and a 'StepQuantity' of 2.5 then values
      2.0, 4.5, 7.0... are allowed values.


    **Returns:**
    - the minimal order quantity allowed for the product.


---

### getMinOrderQuantityValue()
- getMinOrderQuantityValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the value portion of getMinOrderQuantity().

    **Returns:**
    - the minimal order quantity value allowed for the product.


---

### getOptionID()
- getOptionID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the product option this product line item
      represents. If the product line item does not represent an option,
      null is returned.


    **Returns:**
    - the ID of the product option this product line item represents.


---

### getOptionModel()
- getOptionModel(): [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md)
  - : Returns the product option model for a product line item representing an option product.
      
      
      The returned option model has preselected values based on the dependent option line items of this product line
      item. Null is returned if this line item does not represent an option product.


    **Returns:**
    - the product option model for a product line item representing an option product.


---

### getOptionProductLineItems()
- getOptionProductLineItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection containing option product line items.

    **Returns:**
    - a collection containing option product line items.


---

### getOptionValueID()
- getOptionValueID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the product option value this product line item
      represents. If the product line item does not represent an option,
      null is returned.


    **Returns:**
    - the ID of the product option value this product line item represents.


---

### getOrderItem()
- getOrderItem(): [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md)
  - : Returns the [order-item extension](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) for this item, or null. An order-item
      extension will only exist for a ProductLineItem which belongs to an [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md).
      
      
      Order post-processing APIs (gillian) are now inactive by default and will throw
      an exception if accessed. Activation needs preliminary approval by Product Management.
      Please contact support in this case. Existing customers using these APIs are not
      affected by this change and can use the APIs until further notice.


    **Returns:**
    - null or the order-item extension


---

### getParent()
- getParent(): [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)
  - : Returns the parent line item of this line item or null if the line item
      is independent.


    **Returns:**
    - the parent line item of this line item or null if the line item
      is independent.



---

### getPosition()
- getPosition(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the position within the line item container assigned to the ProductLineItem upon its creation, may be
      used as a sort-order.
      
      
      The position is updated in the following way:
      
      - When a ProductLineItem is added to the LineItemCtnr, it is assigned the next available position, based on the  current count
      - When a ProductLineItem is removed from the LineItemCtnr then LineItemCtnr method reassignPositions is called,  so that the 'gap' left by the removed line-item is refilled. This method is dependent on no 2 ProductLineItem  having the same position.
      - When a LineItemCtnr is copied (e.g. when a PlacedOrder is created from a Basket), no special position  handling is necessary as the ProductLineItems are added according to their current position ordering in the  source LineItemCtnr.


    **Returns:**
    - the position within the line item container assigned to the ProductLineItem upon its creation.


---

### getPriceAdjustmentByPromotionID(String)
- getPriceAdjustmentByPromotionID(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)
  - : Returns the first price adjustment associated to the specified promotion ID. It is highly recommended to use
      [getPriceAdjustmentsByPromotionID(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getpriceadjustmentsbypromotionidstring) instead. If there are multiple price adjustments for the same
      promotion, this method will return the first found. Alternatively, to uniquely identify a price adjustment using
      its promotion id and coupon code, use [getPriceAdjustmentByPromotionIDAndCouponCode(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getpriceadjustmentbypromotionidandcouponcodestring-string)


    **Parameters:**
    - promotionID - Promotion id

    **Returns:**
    - The price adjustment associated with the promotion ID or null


---

### getPriceAdjustmentByPromotionIDAndCouponCode(String, String)
- getPriceAdjustmentByPromotionIDAndCouponCode(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), couponCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)
  - : Returns the price adjustment associated to the specified promotion ID and coupon code combination.

    **Parameters:**
    - promotionID - Promotion id
    - couponCode - the code of the coupon used to apply the promotion, or null if the promotion is not coupon             based.

    **Returns:**
    - The price adjustment associated with the promotion ID and coupon code combination, or null


---

### getPriceAdjustments()
- getPriceAdjustments(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns an iterator of price adjustments that have been applied to this
      product line item such as promotions on the purchase price
      (i.e. $10 Off or 10% Off).


    **Returns:**
    - a collection of price adjustments that have been applied to this
      product line item.



---

### getPriceAdjustmentsByPromotionID(String)
- getPriceAdjustmentsByPromotionID(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the collection of price adjustments associated to the specified promotion ID. If only one coupon code is
      allowed per order, then the collection should only ever have a single entry in it. The multiple coupon code
      feature can cause multiple price adjustments to be returned.


    **Parameters:**
    - promotionID - Promotion id

    **Returns:**
    - The collection of price adjustments associated with the promotion ID or null if the promotionID was null.
              If there are no price adjustments for the passed promotion, the collection will be empty.



---

### getProduct()
- getProduct(): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
  - : Returns the product associated with the product line item.
      
      
      The product line item might not be related to an actual catalog product, for example if it represents an option,
      or was not created from a catalog product, or if the product does not exist in the catalog anymore. In these
      cases, the method returns null.


    **Returns:**
    - the product of the line item, or null

    **See Also:**
    - [isCatalogProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#iscatalogproduct)


---

### getProductID()
- getProductID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the related product.
      
      
      Returns empty if no product is related.


    **Returns:**
    - the ID of the related product.

    **See Also:**
    - [isCatalogProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#iscatalogproduct)
    - [getProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproduct)


---

### getProductInventoryList()
- getProductInventoryList(): [ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md)
  - : Returns the inventory list the product line item is associated with. If the
      line item is not associated with a inventory list, or the inventory list does not
      exist, the method returns null.


    **Returns:**
    - ProductInventoryList or null


---

### getProductInventoryListID()
- getProductInventoryListID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the inventory list the product line item is associated with.

    **Returns:**
    - ProductInventoryList ID or null.


---

### getProductListItem()
- getProductListItem(): [ProductListItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md)
  - : Returns the associated ProductListItem.

    **Returns:**
    - item or null.


---

### getProductName()
- getProductName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the product that was copied when
      product was added to line item container.


    **Returns:**
    - the name of the product.


---

### getProratedPrice()
- getProratedPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the price of this product line item after considering all
      dependent price adjustments and prorating all Buy-X-Get-Y
      and order-level discounts, according to the scheme described in
      [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices). For net pricing the
      net price is returned. For gross pricing, the gross price is returned.


    **Returns:**
    - Adjusted and prorated net or gross price


---

### getProratedPriceAdjustmentPrices()
- getProratedPriceAdjustmentPrices(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns a Map of PriceAdjustment to Money instances. They keys to this
      map are the price adjustments that apply to this ProductLineItem either
      directly or indirectly when discounts are prorated according to the
      scheme described in [PriceAdjustment.getProratedPrices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md#getproratedprices).
      The values in the map are the portion of the adjustment which applies to
      this particular product line item.


    **Returns:**
    - Map of PriceAdjustment to Money instances, representing the
              prorated adjustments applied to this ProductLineItem.



---

### getQualifyingProductLineItemForBonusProduct()
- getQualifyingProductLineItemForBonusProduct(): [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)
  - : Returns the ProductLineItem that qualified the basket for this bonus product.
      
      
      This method is only applicable if the product line item is a bonus product line item, and if the promotion is a
      product promotion with number of qualifying products granting a bonus-product discount. If these conditions
      aren't met, the method returns null. If there are multiple product line items that triggered this bonus product,
      this method returns the last one by position within the order.


    **Returns:**
    - the ProductLineItem that qualified the basket for this bonus product. Returns null if this is not a bonus
              product, or if there was no distinct qualifying product.



---

### getQuantity()
- getQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the quantity of the product represented by this ProductLineItem.

    **Returns:**
    - the quantity of the product.


---

### getQuantityValue()
- getQuantityValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the quantity of this ProductLineItem.

    **Returns:**
    - quantity value of product line item


---

### getRelatedBonusProductLineItems()
- getRelatedBonusProductLineItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all bonus product line items for which this line item is a
      qualifying product line item. This method is usually called when
      rendering the cart so that bonus products can be shown next to the
      products that triggered their creation.


    **Returns:**
    - the bonus product line items triggered by the addition of this
              product to the cart.



---

### getShipment()
- getShipment(): [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)
  - : Returns the associated Shipment.

    **Returns:**
    - The shipment of the product line item


---

### getShippingLineItem()
- getShippingLineItem(): [ProductShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingLineItem.md)
  - : Returns the dependent shipping line item of this line item.
      The shipping line item can define product-specific shipping
      costs for this product line item.


    **Returns:**
    - the shipping line item of this line item or null


---

### getStepQuantity()
- getStepQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns step quantity allowed for the product represented by the ProductLineItem
      (copied from product on initialization).
      Note: the quantity of a ProductLineItem must obey the limits set by the
      ProductLineItem's attributes 'MinOrderQuantity' and 'StepQuantity', i.e.
      for a 'MinOrderQuantity' of 2.0 and a 'StepQuantity' of 2.5 then values
      2.0, 4.5, 7.0... are allowed values.


    **Returns:**
    - step quantity allowed for the product.


---

### getStepQuantityValue()
- getStepQuantityValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the value portion of getStepQuantity().

    **Returns:**
    - step quantity value allowed for the product.


---

### isBonusProductLineItem()
- isBonusProductLineItem(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the product line item represents a bonus line item.

    **Returns:**
    - true if the product line item represents a bonus
      line item, false otherwise.



---

### isBundledProductLineItem()
- isBundledProductLineItem(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the product line item represents a bundled line item.

    **Returns:**
    - true if the product line item represents a bundled line item.


---

### isCatalogProduct()
- isCatalogProduct(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the product line item represents a catalog product.
      
      
      That flag is determined during product line item creation with
      [LineItemCtnr.createProductLineItem(String, Shipment)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createproductlineitemstring-shipment), stored at the line item container and can
      be accessed as productLineItem.catalogProduct. It represents what can be evaluated with
      
      
      ```
      dw.catalog.ProductMgr.getProduct( productID ) != null
          && dw.catalog.ProductMgr.getProduct( productID ).isAssignedToSiteCatalog()
      ```
      
      
      If the product is not available during product line item creation it is considered a non catalog product line item without
      connection to a product.


    **Returns:**
    - true if product line item represents catalog product, otherwise false

    **See Also:**
    - [getProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproduct)


---

### isGift()
- isGift(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this line item represents a gift, false otherwise.

    **Returns:**
    - true if this line item represents a gift, false otherwise.


---

### isOptionProductLineItem()
- isOptionProductLineItem(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the product line item represents an option line item.
      Option line items do not represent true products but rather options of
      products.  An option line item always has a parent product line item
      representing a true product.


    **Returns:**
    - true if the product line item represents an option
      line item, false otherwise.



---

### isReserved()
- isReserved(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if the product line item is reserved.
      
      
      Reservations for the basket can be created with e.g. [Basket.reserveInventory(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventorynumber).
      
      
      Method must only be called for basket product line items. Exception is thrown if called for order product line
      item.


    **Returns:**
    - true if line item is reserved, false otherwise.


---

### removePriceAdjustment(PriceAdjustment)
- removePriceAdjustment(priceAdjustmentLineItem: [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md)): void
  - : Removes the specified price adjustment from the product line item.

    **Parameters:**
    - priceAdjustmentLineItem - The price adjustment to remove


---

### removeShippingLineItem()
- removeShippingLineItem(): void
  - : Removes the dependent shipping line item for this line item.


---

### replaceProduct(Product)
- replaceProduct(newProduct: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): void
  - : Replaces the current product of the product line item with the product specified in parameter _newProduct_.
      
      
      The following rules apply:
      
      - Preserve line item attributes UUID, Quantity, CategoryID, ExternalLineItemStatus, ExternalLineItemText,  isGift, GiftMessage, Position, Parent, Shipment
      - Replace product-specific attributes ProductID, ProductName, MinOrderQuantity, StepQuantity, ManufacturerName,  ManufacturerSKU
      - Remove all price adjustments related to the product line item
      - Remove the shipping line item related to the product line item
      - Remove all bundled line items of current product, and add bundled line items if new product is a bundle
      - Remove all option line items of current product, and add option line items if new product is an option  product; use default option selections
      - Set all price attributes to N/A
      - Preserve all custom attributes of line item, but override order-required attributes with values from new  product
      
      
      
      
      
      The primary use is to replace one variation product with another, without having to both create a new line item
      for the replacement and remove the line item for the replaced product.


    **Parameters:**
    - newProduct - The new product of the product line item


---

### setCategory(Category)
- setCategory(category: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)): void
  - : Sets the specified category as the product line item category context.

    **Parameters:**
    - category - Category instance or null


---

### setCategoryID(String)
- setCategoryID(categoryID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the ID of the category the product line item is associated with.

    **Parameters:**
    - categoryID - the Category ID or null.


---

### setExternalLineItemStatus(String)
- setExternalLineItemStatus(status: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the value to set for the external line item status.

    **Parameters:**
    - status - the value to set for the external line item status.


---

### setExternalLineItemText(String)
- setExternalLineItemText(text: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the value to set for the external line item text.

    **Parameters:**
    - text - the value to set for the external line item text.


---

### setGift(Boolean)
- setGift(isGift: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Controls if this line item is a gift or not.

    **Parameters:**
    - isGift - set to true if you want this line item to  represent a gift.


---

### setGiftMessage(String)
- setGiftMessage(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the value to set for the gift message.

    **Parameters:**
    - message - the value to set for the gift message.


---

### setManufacturerName(String)
- setManufacturerName(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the name of the manufacturer of this product.

    **Parameters:**
    - name - The name of the manfacturer of this product


---

### setManufacturerSKU(String)
- setManufacturerSKU(sku: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the SKU of the manufacturer of this product.

    **Parameters:**
    - sku - The SKU of the manfacturer of this product


---

### setMinOrderQuantityValue(Number)
- setMinOrderQuantityValue(quantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the minimum order quantity value for this object.
      
      
      This will be used to validate and adjust quantities when setQuantityValue() is called. For typical catalog
      product line items, it is usually desirable to have this value inherited from the product attributes, but for
      non-catalog products, it is sometimes desirable to set this value programmatically.
      
      
      
      
      Null is accepted and represents Quantity.NA. Otherwise, the quantity value must be &gt; 0.


    **Parameters:**
    - quantityValue - The minimal order quantity allowed for the product or null.


---

### setPosition(Number)
- setPosition(aValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the position within the line item container. This value may be used as a sort-order.
      
      
      The position is updated in the following way:
      
      - When a ProductLineItem is added to the LineItemCtnr, it is assigned the next available position, based on the  current count
      - When a ProductLineItem is removed from the LineItemCtnr then LineItemCtnr method reassignPositions is called,  so that the 'gap' left by the removed line-item is refilled. This method is dependent on no 2 ProductLineItem  having the same position.
      - When a LineItemCtnr is copied (e.g. when an Order is created from a Basket), no special position handling is  necessary as the ProductLineItems are added according to their current position ordering in the source  LineItemCtnr.


    **Parameters:**
    - aValue - the position within the line item container.


---

### setPriceValue(Number)
- setPriceValue(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets price attributes of the line item based on the current
      purchase currency, taxation policy and line item quantity.
      
      
      The method sets the 'basePrice' attribute of the line item.
      Additionally, it sets the 'netPrice' attribute of the line item
      if the current taxation policy is 'net', and the 'grossPrice'
      attribute, if the current taxation policy is 'gross'. The
      'netPrice'/'grossPrice' attributes are set by multiplying the
      specified price value with the line item quantity.
      
      
      
      
      If null is specified as value, the price attributes are reset to
      Money.NA.


    **Parameters:**
    - value - Price value or null


---

### setProductInventoryList(ProductInventoryList)
- setProductInventoryList(productInventoryList: [ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md)): void
  - : Sets the specified inventory list as the product line item inventory context.

    **Parameters:**
    - productInventoryList - ProductInventoryList instance or null


---

### setProductInventoryListID(String)
- setProductInventoryListID(productInventoryListID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the ID of the inventory list the product line item is associated with.

    **Parameters:**
    - productInventoryListID - the ProductInventoryList ID or null.


---

### setProductName(String)
- setProductName(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the name of the product.

    **Parameters:**
    - aValue - the name of the product.


---

### setQuantityValue(Number)
- setQuantityValue(quantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Updates the quantity value of the product line item.
      
      
      Validates the specified quantity value against the line item's min order and step quantity and adjusts it if
      necessary. In particular, if 0 is passed, then the value will be adjusted to the min order quantity, not removed
      from the line item container.
      
      
      
      
      Null values or values < 0.0 are not accepted.


    **Parameters:**
    - quantityValue - Quantity value.


---

### setShipment(Shipment)
- setShipment(shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)): void
  - : Associates the specified product line item with the specified shipment.
      
      
      The method is only applicable for independent product line items. If called for any dependent line item (option
      or bundled line item), the method will throw an exception. The shipment for all dependent line items will be
      updated automatically by the method. Product line item and shipment must belong to the same line item ctnr.


    **Parameters:**
    - shipment - The new shipment of the product line item


---

### setStepQuantityValue(Number)
- setStepQuantityValue(quantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the step quantity value for this object.
      
      
      This will be used to validate and adjust quantities when updateQuantity() is called. For typical catalog product
      line items, it is usually desirable to have this value inherited from the product attributes, but for non-catalog
      products, it is sometimes desirable to set this value programmatically.
      
      
      
      
      Null is accepted and represents Quantity.NA. Otherwise, the quantity value must be &gt; 0.


    **Parameters:**
    - quantityValue - The minimal order quantity allowed for the product or null.


---

### updateOptionPrice()
- updateOptionPrice(): void
  - : Determines and sets the price of a option line item based on the selected option value this line item represents.


---

### updateOptionValue(ProductOptionValue)
- updateOptionValue(optionValue: [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)): void
  - : Updates an option line item with a new option value.
      
      This method will not do anything if the current line item is no
      option line item, if the specified value does not exist for the
      current option or if this value is already selected.
      
      Note, that this method will update the attributes optionValueID,
      productID, productName and lineItemText. It will not update the price
      attributes of the line item. To update the price of the line item you
      need to call [updateOptionPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#updateoptionprice) in addition. This is
      usually done during calculation in the calculate hook.


    **Parameters:**
    - optionValue - The value to update the option line item with


---

### updatePrice(Money)
- ~~updatePrice(price: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void~~
  - : Updates the price attributes of the line item based
      on the specified price.  The base price is set to the specified
      value.  If the line item is based on net pricing then the net price
      attribute is set.  If the line item is based on  gross pricing then the
      gross price attribute is set.  Whether or not a line item is based
      on net or gross pricing is a site-wide configuration parameter.
      In either case, this price is equal to the product of the base price
      and the quantity of this line item in its container.


    **Parameters:**
    - price - The price to use when performing the update.  This price               must not be null and must either be equal to NOT\_AVAIALBLE               or must have a currency code equal to that of the parent               container.

    **Deprecated:**
**warning:** Use [setPriceValue(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setpricevaluenumber)

---

### updateQuantity(Number)
- ~~updateQuantity(quantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)~~
  - : Updates the quantity value of the product line item and all its dependent product line items.
      
      
      Validates the specified quantity value against the line item's min order and step quantity and adjusts it if
      necessary. The adjusted quantity value is returned.
      
      
      
      
      In general, quantity values < 0.0 are not accepted.


    **Parameters:**
    - quantityValue - Numeric quantity value.

    **Returns:**
    - Adjusted quantity value

    **Deprecated:**
**warning:** Use [setQuantityValue(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#setquantityvaluenumber) followed by [getQuantity()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getquantity) instead.

---


