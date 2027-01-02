---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a8eed64fb36e57602e8a9632cad4284fc6b7fc02c88b414b22ac3acd37d590d
title: Class SalesforcePayPalOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforcePayPalOrder.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57827c0021ab3b14cda96757295f0da5a0417df857e067c1b379d2daf73cc4b9
products:
  - B2C Commerce
---

# Class SalesforcePayPalOrder

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md)



Salesforce Payments representation of a PayPal order object. See Salesforce Payments documentation for how
to gain access and configure it for use on your sites.




A PayPal order is automatically created when a shopper is ready to pay for items in their basket. It becomes
completed when the shopper provides information to the payment provider that is acceptable to authorize payment for a
given amount.



## Constant Summary

| Constant | Description |
| --- | --- |
| [INTENT_AUTHORIZE](#intent_authorize): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTHORIZE" | Represents the `"AUTHORIZE"` intent, meaning manual capture. |
| [INTENT_CAPTURE](#intent_capture): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CAPTURE" | Represents the `"CAPTURE"` intent, meaning automatic capture. |
| [TYPE_PAYPAL](#type_paypal): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "paypal" | Represents the PayPal funding source. |
| [TYPE_VENMO](#type_venmo): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "venmo" | Represents the Venmo funding source. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the identifier of this PayPal order. |
| [amount](#amount): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the amount of this PayPal order. |
| [authorizationID](#authorizationid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the authorization against this order, or `null` if not available. |
| [captureID](#captureid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the capture against this order, or `null` if not available. |
| [completed](#completed): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if this PayPal order has been completed, or `false` if not. |
| [payer](#payer): [SalesforcePayPalOrderPayer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrderPayer.md) `(read-only)` | Returns the payer information for this PayPal order, or `null` if not known. |
| [shipping](#shipping): [SalesforcePayPalOrderAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrderAddress.md) `(read-only)` | Returns the shipping address for this PayPal order, or `null` if not known. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getamount)() | Returns the amount of this PayPal order. |
| [getAuthorizationID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getauthorizationid)() | Returns the ID of the authorization against this order, or `null` if not available. |
| [getCaptureID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getcaptureid)() | Returns the ID of the capture against this order, or `null` if not available. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getid)() | Returns the identifier of this PayPal order. |
| [getPayer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getpayer)() | Returns the payer information for this PayPal order, or `null` if not known. |
| [getPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getpaymentdetailsorderpaymentinstrument)([OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)) | Returns the details to the Salesforce Payments payment for this PayPal order, using the given payment instrument. |
| [getPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getpaymentinstrumentbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)) | Returns the payment instrument for this PayPal order in the given basket, or `null` if the given  basket has none. |
| [getPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getpaymentinstrumentorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)) | Returns the payment instrument for this PayPal order in the given order, or `null` if the given  order has none. |
| [getShipping](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getshipping)() | Returns the shipping address for this PayPal order, or `null` if not known. |
| [isCompleted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#iscompleted)() | Returns `true` if this PayPal order has been completed, or `false` if not. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### INTENT_AUTHORIZE

- INTENT_AUTHORIZE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTHORIZE"
  - : Represents the `"AUTHORIZE"` intent, meaning manual capture.


---

### INTENT_CAPTURE

- INTENT_CAPTURE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CAPTURE"
  - : Represents the `"CAPTURE"` intent, meaning automatic capture.


---

### TYPE_PAYPAL

- TYPE_PAYPAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "paypal"
  - : Represents the PayPal funding source.


---

### TYPE_VENMO

- TYPE_VENMO: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "venmo"
  - : Represents the Venmo funding source.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the identifier of this PayPal order.


---

### amount
- amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the amount of this PayPal order.


---

### authorizationID
- authorizationID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the authorization against this order, or `null` if not available.


---

### captureID
- captureID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the capture against this order, or `null` if not available.


---

### completed
- completed: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if this PayPal order has been completed, or `false` if not.


---

### payer
- payer: [SalesforcePayPalOrderPayer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrderPayer.md) `(read-only)`
  - : Returns the payer information for this PayPal order, or `null` if not known.


---

### shipping
- shipping: [SalesforcePayPalOrderAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrderAddress.md) `(read-only)`
  - : Returns the shipping address for this PayPal order, or `null` if not known.


---

## Method Details

### getAmount()
- getAmount(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the amount of this PayPal order.

    **Returns:**
    - PayPal order amount


---

### getAuthorizationID()
- getAuthorizationID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the authorization against this order, or `null` if not available.

    **Returns:**
    - PayPal order authorization identifier


---

### getCaptureID()
- getCaptureID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the capture against this order, or `null` if not available.

    **Returns:**
    - PayPal order capture identifier


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the identifier of this PayPal order.

    **Returns:**
    - PayPal order identifier


---

### getPayer()
- getPayer(): [SalesforcePayPalOrderPayer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrderPayer.md)
  - : Returns the payer information for this PayPal order, or `null` if not known.

    **Returns:**
    - order payer information


---

### getPaymentDetails(OrderPaymentInstrument)
- getPaymentDetails(paymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)): [SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)
  - : Returns the details to the Salesforce Payments payment for this PayPal order, using the given payment instrument.

    **Parameters:**
    - paymentInstrument - payment instrument

    **Returns:**
    - The payment details


---

### getPaymentInstrument(Basket)
- getPaymentInstrument(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)
  - : Returns the payment instrument for this PayPal order in the given basket, or `null` if the given
      basket has none.


    **Parameters:**
    - basket - basket

    **Returns:**
    - basket payment instrument


---

### getPaymentInstrument(Order)
- getPaymentInstrument(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)
  - : Returns the payment instrument for this PayPal order in the given order, or `null` if the given
      order has none.


    **Parameters:**
    - order - order

    **Returns:**
    - order payment instrument


---

### getShipping()
- getShipping(): [SalesforcePayPalOrderAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrderAddress.md)
  - : Returns the shipping address for this PayPal order, or `null` if not known.

    **Returns:**
    - order shipping address


---

### isCompleted()
- isCompleted(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if this PayPal order has been completed, or `false` if not.

    **Returns:**
    - `true` if this PayPal order has been completed


---


