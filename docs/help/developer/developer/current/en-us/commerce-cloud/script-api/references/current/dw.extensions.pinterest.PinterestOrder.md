---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c82f7716ec1215de571d61d160d78f98a4197a63251699f7a2ccb34f16ba0aa7
title: Class PinterestOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.pinterest.PinterestOrder.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb8fd73acb2c79a9aa4858e4032f8cfb450469b6a8f4455173b0fae4b032f30e
products:
  - B2C Commerce
---

# Class PinterestOrder

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.pinterest.PinterestOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md)

An order that was placed through Pinterest.


## Constant Summary

| Constant | Description |
| --- | --- |
| [PAYMENT_STATUS_NOT_PAID](#payment_status_not_paid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_PAID" | Indicates that payment has not been made. |
| [PAYMENT_STATUS_PAID](#payment_status_paid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PAID" | Indicates that payment is complete. |
| [PAYMENT_STATUS_PART_PAID](#payment_status_part_paid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PART_PAID" | Indicates that payment is incomplete. |
| [STATUS_BACKORDER](#status_backorder): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BACKORDER" | Indicates an order on backorder. |
| [STATUS_CANCELLED](#status_cancelled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CANCELLED" | Indicates an order that has been canceled. |
| [STATUS_DELIVERED](#status_delivered): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DELIVERED" | Indicates an order that has been delivered. |
| [STATUS_IN_PROGRESS](#status_in_progress): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "IN_PROGRESS" | Indicates an order in progress. |
| [STATUS_NEW](#status_new): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NEW" | Indicates a new order. |
| [STATUS_RETURNED](#status_returned): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RETURNED" | Indicates an order that has been returned. |
| [STATUS_SHIPPED](#status_shipped): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SHIPPED" | Indicates an order that has shipped. |

## Property Summary

| Property | Description |
| --- | --- |
| [itemId](#itemid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the item ID for this Pinterest order. |
| [orderNo](#orderno): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the order number for this Pinterest order. |
| [paymentStatus](#paymentstatus): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the status of this Pinterest order. |
| [status](#status): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the status of this Pinterest order. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getItemId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#getitemid)() | Returns the item ID for this Pinterest order. |
| [getOrderNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#getorderno)() | Returns the order number for this Pinterest order. |
| [getPaymentStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#getpaymentstatus)() | Returns the status of this Pinterest order. |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#getstatus)() | Returns the status of this Pinterest order. |
| [setItemId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#setitemidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the item ID for this Pinterest order. |
| [setPaymentStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#setpaymentstatusstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the status of this Pinterest order. |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#setstatusstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the status of this Pinterest order. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### PAYMENT_STATUS_NOT_PAID

- PAYMENT_STATUS_NOT_PAID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_PAID"
  - : Indicates that payment has not been made.


---

### PAYMENT_STATUS_PAID

- PAYMENT_STATUS_PAID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PAID"
  - : Indicates that payment is complete.


---

### PAYMENT_STATUS_PART_PAID

- PAYMENT_STATUS_PART_PAID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PART_PAID"
  - : Indicates that payment is incomplete.


---

### STATUS_BACKORDER

- STATUS_BACKORDER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BACKORDER"
  - : Indicates an order on backorder.


---

### STATUS_CANCELLED

- STATUS_CANCELLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CANCELLED"
  - : Indicates an order that has been canceled.


---

### STATUS_DELIVERED

- STATUS_DELIVERED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DELIVERED"
  - : Indicates an order that has been delivered.


---

### STATUS_IN_PROGRESS

- STATUS_IN_PROGRESS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "IN_PROGRESS"
  - : Indicates an order in progress.


---

### STATUS_NEW

- STATUS_NEW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NEW"
  - : Indicates a new order.


---

### STATUS_RETURNED

- STATUS_RETURNED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RETURNED"
  - : Indicates an order that has been returned.


---

### STATUS_SHIPPED

- STATUS_SHIPPED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SHIPPED"
  - : Indicates an order that has shipped.


---

## Property Details

### itemId
- itemId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the item ID for this Pinterest order.


---

### orderNo
- orderNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the order number for this Pinterest order. This is the same as the order number of the Demandware order.


---

### paymentStatus
- paymentStatus: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the status of this Pinterest order. Possible values are
      [PAYMENT_STATUS_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_paid),
      [PAYMENT_STATUS_NOT_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_not_paid),
      or [PAYMENT_STATUS_PART_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_part_paid).



---

### status
- status: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the status of this Pinterest order. Possible values are
      [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_new),
      [STATUS_IN_PROGRESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_in_progress),
      [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_shipped),
      [STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_backorder),
      [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_cancelled),
      [STATUS_DELIVERED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_delivered),
      or [STATUS_RETURNED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_returned).



---

## Method Details

### getItemId()
- getItemId(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the item ID for this Pinterest order.


---

### getOrderNo()
- getOrderNo(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the order number for this Pinterest order. This is the same as the order number of the Demandware order.

    **Returns:**
    - order number


---

### getPaymentStatus()
- getPaymentStatus(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the status of this Pinterest order. Possible values are
      [PAYMENT_STATUS_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_paid),
      [PAYMENT_STATUS_NOT_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_not_paid),
      or [PAYMENT_STATUS_PART_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_part_paid).



---

### getStatus()
- getStatus(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the status of this Pinterest order. Possible values are
      [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_new),
      [STATUS_IN_PROGRESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_in_progress),
      [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_shipped),
      [STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_backorder),
      [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_cancelled),
      [STATUS_DELIVERED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_delivered),
      or [STATUS_RETURNED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_returned).



---

### setItemId(String)
- setItemId(itemId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the item ID for this Pinterest order.

    **Parameters:**
    - itemId - item ID


---

### setPaymentStatus(String)
- setPaymentStatus(status: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the status of this Pinterest order. Possible values are
      [PAYMENT_STATUS_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_paid),
      [PAYMENT_STATUS_NOT_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_not_paid),
      or [PAYMENT_STATUS_PART_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#payment_status_part_paid).


    **Parameters:**
    - status - the status to set for this order


---

### setStatus(String)
- setStatus(status: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the status of this Pinterest order. Possible values are
      [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_new),
      [STATUS_IN_PROGRESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_in_progress),
      [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_shipped),
      [STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_backorder),
      [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_cancelled),
      [STATUS_DELIVERED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_delivered),
      or [STATUS_RETURNED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.pinterest.PinterestOrder.md#status_returned).


    **Parameters:**
    - status - the status to set for this order


---


