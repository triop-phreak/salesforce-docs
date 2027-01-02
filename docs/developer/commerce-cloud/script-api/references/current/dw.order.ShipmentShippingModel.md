---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3848eec63e795a01baf2385989ff6a889ee8f7af8ec8d5ff73d98237580241d
title: Class ShipmentShippingModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.ShipmentShippingModel.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingModel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5092ef364a1f8961b6ee9adf4ff5e6b24b4a37bfad4dced3a16f149b178c3cd4
products:
  - B2C Commerce
---

# Class ShipmentShippingModel

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.ShipmentShippingModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingModel.md)

Instances of ShipmentShippingModel provide access to shipment-level
shipping information, such as applicable and inapplicable shipping methods
and shipping cost. 


Use [ShippingMgr.getShipmentShippingModel(Shipment)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMgr.md#getshipmentshippingmodelshipment) to get
the shipping model for a specific shipment.



## Property Summary

| Property | Description |
| --- | --- |
| [applicableShippingMethods](#applicableshippingmethods): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the active applicable shipping methods for the shipment related  to this shipping model. |
| [inapplicableShippingMethods](#inapplicableshippingmethods): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the active inapplicable shipping methods for the shipment related  to this shipping model. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getApplicableShippingMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingModel.md#getapplicableshippingmethods)() | Returns the active applicable shipping methods for the shipment related  to this shipping model. |
| [getApplicableShippingMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingModel.md#getapplicableshippingmethodsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the active applicable shipping methods for the shipment related  to this shipping model and the specified shipping address. |
| [getInapplicableShippingMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingModel.md#getinapplicableshippingmethods)() | Returns the active inapplicable shipping methods for the shipment related  to this shipping model. |
| [getInapplicableShippingMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingModel.md#getinapplicableshippingmethodsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the active inapplicable shipping methods for the shipment related  to this shipping model and the specified shipping address. |
| [getShippingCost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingModel.md#getshippingcostshippingmethod)([ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)) | Returns the shipping cost object for the related shipment and  the specified shipping method. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### applicableShippingMethods
- applicableShippingMethods: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the active applicable shipping methods for the shipment related
      to this shipping model. A shipping method is applicable for a shipment
      if it does not exclude any of the products in the shipment, and does
      not exclude the shipment's shipping address, if this is set. Also checks
      that the the shipment customer belongs to an assigned customer group of the shipment
      (if any are assigned).



---

### inapplicableShippingMethods
- inapplicableShippingMethods: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the active inapplicable shipping methods for the shipment related
      to this shipping model. A shipping method is inapplicable for a shipment
      if it is inapplicable for at least one product contained in the
      shipment, or the shipping address is excluded by the shipping method, or the
      shipping method is restricted to customer groups that the shipment customer
      is not a part of.



---

## Method Details

### getApplicableShippingMethods()
- getApplicableShippingMethods(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the active applicable shipping methods for the shipment related
      to this shipping model. A shipping method is applicable for a shipment
      if it does not exclude any of the products in the shipment, and does
      not exclude the shipment's shipping address, if this is set. Also checks
      that the the shipment customer belongs to an assigned customer group of the shipment
      (if any are assigned).


    **Returns:**
    - Applicable shipping methods for the shipment


---

### getApplicableShippingMethods(Object)
- getApplicableShippingMethods(shippingAddressObj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the active applicable shipping methods for the shipment related
      to this shipping model and the specified shipping address. A shipping
      method is applicable if it does not exclude any of the products in the
      shipment, it does not exclude the specified shipping address, and the
      shipment customer belongs to an assigned customer group for the shipment (if
      any are assigned).
      
      
      The parameter shippingAddressObj must be a JavaScript literal with the
      same properties as an OrderAddress object, or alternatively a Map.
      For example:
      
      
      
      
      ```
      model.getApplicableShippingMethods (
         { countryCode: "US",
           stateCode: "MA,
           custom { POBox : true }
         }
      )
      ```
      
      
      This method is useful when it is needed to retrieve the list of
      applicable shipping methods for an address before the address is saved to
      the shipment.


    **Parameters:**
    - shippingAddressObj - A JavaScript object representing an order             address, must not be null.

    **Returns:**
    - Applicable shipping methods for the shipment


---

### getInapplicableShippingMethods()
- getInapplicableShippingMethods(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the active inapplicable shipping methods for the shipment related
      to this shipping model. A shipping method is inapplicable for a shipment
      if it is inapplicable for at least one product contained in the
      shipment, or the shipping address is excluded by the shipping method, or the
      shipping method is restricted to customer groups that the shipment customer
      is not a part of.


    **Returns:**
    - Inapplicable shipping methods for the shipment


---

### getInapplicableShippingMethods(Object)
- getInapplicableShippingMethods(shippingAddressObj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the active inapplicable shipping methods for the shipment related
      to this shipping model and the specified shipping address. A shipping
      method is inapplicable if it is inapplicable for at least one product
      contained in the shipment, or the specified shipping address is excluded
      by the shipping method, or the shipping method is restricted to customer
      groups that the shipment customer is not a part of.
      
      
      The parameter shippingAddressObj must be a JavaScript literal with the
      same properties as an OrderAddress object, or alternatively a Map.
      For example:
      
      
      
      
      ```
      model.getApplicableShippingMethods (
         { countryCode: "US",
           stateCode: "MA,
           custom { POBox : true }
         }
      )
      ```
      
      
      This method is useful when it is needed to retrieve the list of
      applicable shipping methods for an address before the address is saved to
      the shipment.


    **Parameters:**
    - shippingAddressObj - A JavaScript object representing an order             address.

    **Returns:**
    - Inapplicable shipping methods for the shipment


---

### getShippingCost(ShippingMethod)
- getShippingCost(shippingMethod: [ShippingMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingMethod.md)): [ShipmentShippingCost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShipmentShippingCost.md)
  - : Returns the shipping cost object for the related shipment and
      the specified shipping method. Shipping cost for shipments
      depended on the merchandise total of the shipment. The method
      uses the adjusted merchandise total after product and order discounts,
      and excluding products with product-level fixed-price shipping
      cost.


    **Parameters:**
    - shippingMethod - the shipping method to use.

    **Returns:**
    - Product shipping cost


---


