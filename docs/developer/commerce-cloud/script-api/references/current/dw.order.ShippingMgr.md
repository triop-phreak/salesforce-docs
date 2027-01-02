---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30320deb6b021d44efbe9716f99b75b9cc0ce83293ac383ec29cdd1358dab8f6
title: Class ShippingMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.ShippingMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b3fd4808457689476de30d33fbaf5ca0e945ae58f7271e2ff6c907eb5619c2
products:
  - B2C Commerce
---

# Class ShippingMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.ShippingMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md)

Provides methods to access the shipping information.


## Property Summary

| Property | Description |
| --- | --- |
| [allShippingMethods](#allshippingmethods): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the active shipping methods of the current site applicable to the session currency and current customer group. |
| [defaultShippingMethod](#defaultshippingmethod): [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md) `(read-only)` | Returns the default shipping method of the current site applicable to the session currency. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [applyShipping](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#applyshippingbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)) | Applies shipping to the given [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) using the platform's shipping hook dispatch logic. |
| static [applyShippingCost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#applyshippingcostlineitemctnr)([LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)) | Applies product and shipment-level shipping cost to the specified line  item container. |
| static [getAllShippingMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#getallshippingmethods)() | Returns the active shipping methods of the current site applicable to the session currency and current customer group. |
| static [getDefaultShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#getdefaultshippingmethod)() | Returns the default shipping method of the current site applicable to the session currency. |
| static [getProductShippingModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#getproductshippingmodelproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)) | Returns the shipping model for the specified product. |
| static [getShipmentShippingModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#getshipmentshippingmodelshipment)([Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)) | Returns the shipping model for the specified shipment. |
| static [getShippingCost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#getshippingcostshippingmethod-money)([ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)) | Returns the shipping cost amount for the specified shipping method and  the specified order value. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### allShippingMethods
- allShippingMethods: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the active shipping methods of the current site applicable to the session currency and current customer group.


---

### defaultShippingMethod
- defaultShippingMethod: [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md) `(read-only)`
  - : Returns the default shipping method of the current site applicable to the session currency.
      
      Does an additional check if there is a base method and if their currencies are
      the same. Returns NULL if the two currencies are different.



---

## Method Details

### applyShipping(Basket)
- static applyShipping(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): void
  - : Applies shipping to the given [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) using the platform's shipping hook dispatch logic.
      
      
      This method is intended for use in custom `dw.order.calculate` hook implementations (e.g., in SFRA or
      SiteGenesis) that override the default basket calculation. Calling this method instead of directly invoking
      `dw.order.calculateShipping` ensures that Commerce App shipping providers registered via
      `sfcc.app.shipping.calculate` are invoked when available, with automatic fallback to the legacy
      `dw.order.calculateShipping` hook or the platform default shipping calculation.
      
      
      
      
      **WARNING:** Do NOT call this method from within a `dw.order.calculateShipping` hook
      implementation, as this will cause infinite recursion. This method is designed to be called from
      `dw.order.calculate` hooks only.
      
      
      
      
      The dispatch precedence is:
      
      1. `sfcc.app.shipping.calculate`— if a Commerce App shipping provider is installed.
      2. `dw.order.calculateShipping`— if registered by the storefront.
      3. Platform default shipping calculation — using product and shipment shipping cost tables.
      
      
      
      
      
      **Typical usage in a custom `dw.order.calculate` hook:**
      
      
      
      
      ```
      var ShippingMgr = require('dw/order/ShippingMgr');
      
      exports.calculate = function (basket) {
          // ... product prices, promotions ...
          ShippingMgr.applyShipping(basket);
          // ... tax ...
          basket.updateTotals();
      };
      ```


    **Parameters:**
    - basket - the basket for which shipping should be calculated.

    **Throws:**
    - NullArgumentException - if `basket` is `null`.


---

### applyShippingCost(LineItemCtnr)
- static applyShippingCost(lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)): void
  - : Applies product and shipment-level shipping cost to the specified line
      item container.
      
      
      
      For each product line item in the specified line item container, a
      product shipping line item is created if product-level shipping cost is
      defined for the product. If no product-level shipping cost is defined for
      the product, an existing product shipping line item is removed. 
      
      
      For each shipment in the specified line item container, shipment-level
      shipping cost is calculated. This cost is determined based on the
      merchandise total of the shipment after all product and order discounts.
      Only products without or with surcharge product-specific shipping cost
      count towards this merchandise total. Products with fixed
      product-specific shipping cost don't count towards the merchandise total
      used to calculate shipment-level shipping cost. The calculated shipping
      cost is set at the standard shipping line item of the shipment. 
      
      
      If 'net' taxation is configured for the site, the merchandise total
      before tax is used. If 'gross' taxation is configured for the site, the
      merchandise total after tax is used.
      
      If no shipping method is set for a shipment, neither product nor
      shipment-level shipping cost can be calculated. In this case, the amount
      of the standard shipment shipping line item will be set to N/A, and
      shipping line items of product line items in this shipment will be
      removed from the line item container.
      
      Special cases for product-level shipping cost: 
      
      
      - if a product is member of multiple shipping cost groups, the lowest  shipping cost takes precedence
      - if fixed and surcharge shipping cost is defined for a product, the  fixed cost takes precedence
      - shipping cost defined for a master product is also defined for all  variants of this master
      - shipping cost is not applied to bundled product line items or options  line items


    **Parameters:**
    - lineItemCtnr - the line item container to use.


---

### getAllShippingMethods()
- static getAllShippingMethods(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the active shipping methods of the current site applicable to the session currency and current customer group.

    **Returns:**
    - the active shipping methods of the current site applicable to the session currency and current customer group.


---

### getDefaultShippingMethod()
- static getDefaultShippingMethod(): [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)
  - : Returns the default shipping method of the current site applicable to the session currency.
      
      Does an additional check if there is a base method and if their currencies are
      the same. Returns NULL if the two currencies are different.


    **Returns:**
    - the default shipping method of the current site applicable to the session currency or null.


---

### getProductShippingModel(Product)
- static getProductShippingModel(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [ProductShippingModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md)
  - : Returns the shipping model for the specified product.

    **Parameters:**
    - product - Product

    **Returns:**
    - Shipping model for specified product


---

### getShipmentShippingModel(Shipment)
- static getShipmentShippingModel(shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md)): [ShipmentShippingModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingModel.md)
  - : Returns the shipping model for the specified shipment.

    **Parameters:**
    - shipment - the shipment to use.

    **Returns:**
    - Shipping model for specified product


---

### getShippingCost(ShippingMethod, Money)
- static getShippingCost(shippingMethod: [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md), orderValue: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the shipping cost amount for the specified shipping method and
      the specified order value. 
      
      If shipping cost cannot be calculated for any reason, Money.NA is
      returned.


    **Parameters:**
    - shippingMethod - Selected shipping method
    - orderValue - Order value

    **Returns:**
    - Shipping cost


---


