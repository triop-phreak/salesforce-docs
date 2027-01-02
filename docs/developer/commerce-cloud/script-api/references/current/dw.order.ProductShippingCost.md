---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 303988014468ace297f071ffb580af2a49312f504fefebfe1736ac7000c6b901
title: Class ProductShippingCost
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.ProductShippingCost.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingCost.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9582c9854d07af6aff3a5a4cdc4eb5934f788c08791ff46dc2ea1dce18f5711e
products:
  - B2C Commerce
---

# Class ProductShippingCost

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.ProductShippingCost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingCost.md)

Instances of ProductShippingCost represent product specific shipping costs.



Use [ProductShippingModel.getShippingCost(ShippingMethod)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md#getshippingcostshippingmethod) to get
the shipping cost for a specific product.



## Property Summary

| Property | Description |
| --- | --- |
| [amount](#amount): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the shipping amount. |
| [fixedPrice](#fixedprice): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if shipping cost is a fixed-price shipping cost,  and false if surcharge shipping cost. |
| [surcharge](#surcharge): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if shipping cost is a surcharge to the shipment  shipping cost, and false if fixed-price shipping cost. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingCost.md#getamount)() | Returns the shipping amount. |
| [isFixedPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingCost.md#isfixedprice)() | Returns true if shipping cost is a fixed-price shipping cost,  and false if surcharge shipping cost. |
| [isSurcharge](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingCost.md#issurcharge)() | Returns true if shipping cost is a surcharge to the shipment  shipping cost, and false if fixed-price shipping cost. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### amount
- amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the shipping amount.


---

### fixedPrice
- fixedPrice: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if shipping cost is a fixed-price shipping cost,
      and false if surcharge shipping cost.



---

### surcharge
- surcharge: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if shipping cost is a surcharge to the shipment
      shipping cost, and false if fixed-price shipping cost.



---

## Method Details

### getAmount()
- getAmount(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the shipping amount.

    **Returns:**
    - Shipping amount


---

### isFixedPrice()
- isFixedPrice(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if shipping cost is a fixed-price shipping cost,
      and false if surcharge shipping cost.


    **Returns:**
    - true of fixed-price shipping cost, else false


---

### isSurcharge()
- isSurcharge(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if shipping cost is a surcharge to the shipment
      shipping cost, and false if fixed-price shipping cost.


    **Returns:**
    - true of surcharge shipping cost, else false


---


