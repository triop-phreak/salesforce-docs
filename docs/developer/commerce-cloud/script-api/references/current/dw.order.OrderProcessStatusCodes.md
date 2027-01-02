---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98ebcffc85e9c24ebe45148a89284febe310ea85ac8468318b4451f52aa341e9
title: Class OrderProcessStatusCodes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.OrderProcessStatusCodes.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06a9d19d35f7c64922c4878571bb7adca877e2b803d4ff3c0583b6ee2a940366
products:
  - B2C Commerce
---

# Class OrderProcessStatusCodes

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.OrderProcessStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderProcessStatusCodes.md)

Contains constants representing different status codes
for interacting with an order, such as cancelling
or editing an order.



## Constant Summary

| Constant | Description |
| --- | --- |
| [COUPON_INVALID](#coupon_invalid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_INVALID" | Indicates that a coupon in the order is not valid. |
| [INVENTORY_RESERVATION_FAILED](#inventory_reservation_failed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVENTORY_RESERVATION_FAILED" | Indicates that no inventory could be reserved for the order. |
| [ORDER_ALREADY_CANCELLED](#order_already_cancelled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_CANCELLED" | Indicates that the order could not be used because  it has already been cancelled. |
| [ORDER_ALREADY_EXPORTED](#order_already_exported): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_EXPORTED" | Indicates that the order could not be used because it  has already been exported. |
| [ORDER_ALREADY_FAILED](#order_already_failed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_FAILED" | Indicates that the order could not be used because  it has already been failed. |
| [ORDER_ALREADY_REPLACED](#order_already_replaced): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_REPLACED" | Indicates that the order could not be used because  it has already been replaced. |
| [ORDER_CONTAINS_GC](#order_contains_gc): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CANCEL_ORDER_GC" | Indicates that the order could not be used because it  contains gift certificates. |
| [ORDER_NOT_CANCELLED](#order_not_cancelled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_NOT_CANCELLED" | Indicates that the order could not be used because  it is not cancelled. |
| [ORDER_NOT_FAILED](#order_not_failed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_NOT_FAILED" | Indicates that the order could not be used because  it has not been failed. |
| [ORDER_NOT_PLACED](#order_not_placed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_NOT_PLACED" | Indicates that the order could not be used because  it has not been placed. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [OrderProcessStatusCodes](#orderprocessstatuscodes)() |  |

## Method Summary

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### COUPON_INVALID

- COUPON_INVALID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COUPON_INVALID"
  - : Indicates that a coupon in the order is not valid.


---

### INVENTORY_RESERVATION_FAILED

- INVENTORY_RESERVATION_FAILED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVENTORY_RESERVATION_FAILED"
  - : Indicates that no inventory could be reserved for the order.


---

### ORDER_ALREADY_CANCELLED

- ORDER_ALREADY_CANCELLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_CANCELLED"
  - : Indicates that the order could not be used because
      it has already been cancelled.



---

### ORDER_ALREADY_EXPORTED

- ORDER_ALREADY_EXPORTED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_EXPORTED"
  - : Indicates that the order could not be used because it
      has already been exported.



---

### ORDER_ALREADY_FAILED

- ORDER_ALREADY_FAILED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_FAILED"
  - : Indicates that the order could not be used because
      it has already been failed.



---

### ORDER_ALREADY_REPLACED

- ORDER_ALREADY_REPLACED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_REPLACED"
  - : Indicates that the order could not be used because
      it has already been replaced.



---

### ORDER_CONTAINS_GC

- ORDER_CONTAINS_GC: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CANCEL_ORDER_GC"
  - : Indicates that the order could not be used because it
      contains gift certificates.



---

### ORDER_NOT_CANCELLED

- ORDER_NOT_CANCELLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_NOT_CANCELLED"
  - : Indicates that the order could not be used because
      it is not cancelled.



---

### ORDER_NOT_FAILED

- ORDER_NOT_FAILED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_NOT_FAILED"
  - : Indicates that the order could not be used because
      it has not been failed.



---

### ORDER_NOT_PLACED

- ORDER_NOT_PLACED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ORDER_NOT_PLACED"
  - : Indicates that the order could not be used because
      it has not been placed.



---

## Constructor Details

### OrderProcessStatusCodes()
- OrderProcessStatusCodes()
  - : 


---


