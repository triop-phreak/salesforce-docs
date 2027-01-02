---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbd09d21e6f0d9d47223b2ec9ea1c55c4441c44148d6ae628cf7b64068665fda
title: Class ProductShippingModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.ProductShippingModel.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88876667bea19a03b686e695c2258bed9c772dfa53b2bbb5691bfa70c70a7ea3
products:
  - B2C Commerce
---

# Class ProductShippingModel

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.ProductShippingModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md)

Instances of ProductShippingModel provide access to product-level
shipping information, such as applicable or inapplicable shipping methods
and shipping cost defined for the product for a specified shipping
method. 


Use [ShippingMgr.getProductShippingModel(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#getproductshippingmodelproduct) to get
the shipping model for a specific product.



## Property Summary

| Property | Description |
| --- | --- |
| [applicableShippingMethods](#applicableshippingmethods): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the active applicable shipping methods for the product related  to this shipping model, i.e. |
| [inapplicableShippingMethods](#inapplicableshippingmethods): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the active inapplicable shipping methods for the product related  to this shipping model, i.e. |
| [shippingMethodsWithShippingCost](#shippingmethodswithshippingcost): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the active shipping methods for which either any fixed-price or  surcharge product-level shipping cost is defined for the specified product. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getApplicableShippingMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md#getapplicableshippingmethods)() | Returns the active applicable shipping methods for the product related  to this shipping model, i.e. |
| [getInapplicableShippingMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md#getinapplicableshippingmethods)() | Returns the active inapplicable shipping methods for the product related  to this shipping model, i.e. |
| [getShippingCost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md#getshippingcostshippingmethod)([ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)) | Returns the shipping cost object for the related product and  the specified shipping method, or null if no product-level fixed-price or  surcharge shipping cost are defined for the specified product. |
| [getShippingMethodsWithShippingCost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md#getshippingmethodswithshippingcost)() | Returns the active shipping methods for which either any fixed-price or  surcharge product-level shipping cost is defined for the specified product. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### applicableShippingMethods
- applicableShippingMethods: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the active applicable shipping methods for the product related
      to this shipping model, i.e. shipping methods the product can be shipped
      with. A product can be shipping with a shipping methods if the shipping
      method is not explicitely marked as inapplicable for this product.



---

### inapplicableShippingMethods
- inapplicableShippingMethods: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the active inapplicable shipping methods for the product related
      to this shipping model, i.e. shipping methods the product cannot be
      shipped with. A product cannot be shipping with a shipping methods if the
      shipping method is explicitely marked as inapplicable for this product.



---

### shippingMethodsWithShippingCost
- shippingMethodsWithShippingCost: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the active shipping methods for which either any fixed-price or
      surcharge product-level shipping cost is defined for the specified product. 
      
      Note that this can include inapplicable shipping methods
      (see [getInapplicableShippingMethods()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md#getinapplicableshippingmethods)).



---

## Method Details

### getApplicableShippingMethods()
- getApplicableShippingMethods(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the active applicable shipping methods for the product related
      to this shipping model, i.e. shipping methods the product can be shipped
      with. A product can be shipping with a shipping methods if the shipping
      method is not explicitely marked as inapplicable for this product.


    **Returns:**
    - Applicable shipping methods for the product


---

### getInapplicableShippingMethods()
- getInapplicableShippingMethods(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the active inapplicable shipping methods for the product related
      to this shipping model, i.e. shipping methods the product cannot be
      shipped with. A product cannot be shipping with a shipping methods if the
      shipping method is explicitely marked as inapplicable for this product.


    **Returns:**
    - Inapplicable shipping methods for the product


---

### getShippingCost(ShippingMethod)
- getShippingCost(shippingMethod: [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)): [ProductShippingCost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingCost.md)
  - : Returns the shipping cost object for the related product and
      the specified shipping method, or null if no product-level fixed-price or
      surcharge shipping cost are defined for the specified product. 
      
      The following rules apply:
      
      - if fixed and surcharge shipping cost is defined for a product, the fixed cost takes precedence
      - if a product is member of multiple shipping cost groups, the lowest shipping cost takes precedence


    **Parameters:**
    - shippingMethod - the shipping method to use.

    **Returns:**
    - Product shipping cost


---

### getShippingMethodsWithShippingCost()
- getShippingMethodsWithShippingCost(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the active shipping methods for which either any fixed-price or
      surcharge product-level shipping cost is defined for the specified product. 
      
      Note that this can include inapplicable shipping methods
      (see [getInapplicableShippingMethods()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingModel.md#getinapplicableshippingmethods)).


    **Returns:**
    - Shipping methods with shipping cost


---


