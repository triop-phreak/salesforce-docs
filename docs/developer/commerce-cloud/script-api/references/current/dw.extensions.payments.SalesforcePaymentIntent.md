---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0f282c8c261efa6964549253c2f65c6001ffb113fe0f8980cc50e9176633f34
title: Class SalesforcePaymentIntent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforcePaymentIntent.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ba1e6d4ccabf82d7f75c94cbf33ee401a6a65d1de627a8066ecca4bfd64010a
products:
  - B2C Commerce
---

# Class SalesforcePaymentIntent

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md)



Salesforce Payments representation of a Stripe payment intent object. See Salesforce Payments documentation for how
to gain access and configure it for use on your sites.




A payment intent is automatically created when a shopper is ready to pay for items in their basket. It becomes
confirmed when the shopper provides information to the payment provider that is acceptable to authorize payment for a
given amount. Once that information has been provided it becomes available as the payment method associated with the
payment intent.



## Constant Summary

| Constant | Description |
| --- | --- |
| [SETUP_FUTURE_USAGE_OFF_SESSION](#setup_future_usage_off_session): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "off_session" | Represents the payment method setup future usage is off session. |
| [SETUP_FUTURE_USAGE_ON_SESSION](#setup_future_usage_on_session): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "on_session" | Represents the payment method setup future usage is on session. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the identifier of this payment intent. |
| [amount](#amount): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the amount of this payment intent. |
| [cancelable](#cancelable): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if this payment intent has a status which indicates it can be canceled,  or `false` if its status does not indicate it can be canceled. |
| [clientSecret](#clientsecret): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the client secret of this payment intent. |
| [confirmed](#confirmed): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if this payment intent has been confirmed, or `false` if not. |
| [paymentMethod](#paymentmethod): [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md) `(read-only)` | Returns the payment method for this payment intent, or `null` if none has been established. |
| [refundable](#refundable): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if this payment intent has a status and other state which indicate it can be refunded,  or `false` if it cannot be refunded. |
| [setupFutureUsage](#setupfutureusage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns [SETUP_FUTURE_USAGE_OFF_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_off_session) or [SETUP_FUTURE_USAGE_ON_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_on_session) to indicate how the payment  intent can be used in the future or returns `null` if future usage is not set up. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#getamount)() | Returns the amount of this payment intent. |
| [getClientSecret](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#getclientsecret)() | Returns the client secret of this payment intent. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#getid)() | Returns the identifier of this payment intent. |
| [getPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#getpaymentinstrumentbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)) | Returns the payment instrument for this payment intent in the given basket, or `null` if the given  basket has none. |
| [getPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#getpaymentinstrumentorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)) | Returns the payment instrument for this payment intent in the given order, or `null` if the given  order has none. |
| [getPaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#getpaymentmethod)() | Returns the payment method for this payment intent, or `null` if none has been established. |
| [getSetupFutureUsage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#getsetupfutureusage)() | Returns [SETUP_FUTURE_USAGE_OFF_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_off_session) or [SETUP_FUTURE_USAGE_ON_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_on_session) to indicate how the payment  intent can be used in the future or returns `null` if future usage is not set up. |
| [isCancelable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#iscancelable)() | Returns `true` if this payment intent has a status which indicates it can be canceled,  or `false` if its status does not indicate it can be canceled. |
| [isConfirmed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#isconfirmed)() | Returns `true` if this payment intent has been confirmed, or `false` if not. |
| [isRefundable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#isrefundable)() | Returns `true` if this payment intent has a status and other state which indicate it can be refunded,  or `false` if it cannot be refunded. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### SETUP_FUTURE_USAGE_OFF_SESSION

- SETUP_FUTURE_USAGE_OFF_SESSION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "off_session"
  - : Represents the payment method setup future usage is off session.


---

### SETUP_FUTURE_USAGE_ON_SESSION

- SETUP_FUTURE_USAGE_ON_SESSION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "on_session"
  - : Represents the payment method setup future usage is on session.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the identifier of this payment intent.


---

### amount
- amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the amount of this payment intent.


---

### cancelable
- cancelable: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if this payment intent has a status which indicates it can be canceled,
      or `false` if its status does not indicate it can be canceled.



---

### clientSecret
- clientSecret: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the client secret of this payment intent.


---

### confirmed
- confirmed: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if this payment intent has been confirmed, or `false` if not.


---

### paymentMethod
- paymentMethod: [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md) `(read-only)`
  - : Returns the payment method for this payment intent, or `null` if none has been established.


---

### refundable
- refundable: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if this payment intent has a status and other state which indicate it can be refunded,
      or `false` if it cannot be refunded.



---

### setupFutureUsage
- setupFutureUsage: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns [SETUP_FUTURE_USAGE_OFF_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_off_session) or [SETUP_FUTURE_USAGE_ON_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_on_session) to indicate how the payment
      intent can be used in the future or returns `null` if future usage is not set up.


    **See Also:**
    - [SalesforcePaymentRequest.setSetupFutureUsage(Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentRequest.md#setsetupfutureusageboolean)
    - [SETUP_FUTURE_USAGE_OFF_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_off_session)
    - [SETUP_FUTURE_USAGE_ON_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_on_session)


---

## Method Details

### getAmount()
- getAmount(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the amount of this payment intent.

    **Returns:**
    - payment intent amount


---

### getClientSecret()
- getClientSecret(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the client secret of this payment intent.

    **Returns:**
    - payment intent client secret


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the identifier of this payment intent.

    **Returns:**
    - payment intent identifier


---

### getPaymentInstrument(Basket)
- getPaymentInstrument(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)
  - : Returns the payment instrument for this payment intent in the given basket, or `null` if the given
      basket has none.


    **Parameters:**
    - basket - basket

    **Returns:**
    - basket payment instrument


---

### getPaymentInstrument(Order)
- getPaymentInstrument(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)
  - : Returns the payment instrument for this payment intent in the given order, or `null` if the given
      order has none.


    **Parameters:**
    - order - order

    **Returns:**
    - order payment instrument


---

### getPaymentMethod()
- getPaymentMethod(): [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md)
  - : Returns the payment method for this payment intent, or `null` if none has been established.

    **Returns:**
    - payment method


---

### getSetupFutureUsage()
- getSetupFutureUsage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns [SETUP_FUTURE_USAGE_OFF_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_off_session) or [SETUP_FUTURE_USAGE_ON_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_on_session) to indicate how the payment
      intent can be used in the future or returns `null` if future usage is not set up.


    **Returns:**
    - setup future usage or `null` if future usage is not set up

    **See Also:**
    - [SalesforcePaymentRequest.setSetupFutureUsage(Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentRequest.md#setsetupfutureusageboolean)
    - [SETUP_FUTURE_USAGE_OFF_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_off_session)
    - [SETUP_FUTURE_USAGE_ON_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_on_session)


---

### isCancelable()
- isCancelable(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if this payment intent has a status which indicates it can be canceled,
      or `false` if its status does not indicate it can be canceled.


    **Returns:**
    - `true` if this payment intent has a status which indicates it can be canceled


---

### isConfirmed()
- isConfirmed(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if this payment intent has been confirmed, or `false` if not.

    **Returns:**
    - `true` if this payment intent has been confirmed


---

### isRefundable()
- isRefundable(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if this payment intent has a status and other state which indicate it can be refunded,
      or `false` if it cannot be refunded.


    **Returns:**
    - `true` if this payment intent has a status and other state which indicate it can be refunded


---


