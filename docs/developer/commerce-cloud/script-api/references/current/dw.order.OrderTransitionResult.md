---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be580274b36d441e313ea1bf97ceaa546ab5db29e0a0e1b397f0b09a167da55c
title: Class OrderTransitionResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.OrderTransitionResult.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdab2ccefdc861788111c504293b010f94747211a1249f9006bb5d096fce838a
products:
  - B2C Commerce
---

# Class OrderTransitionResult

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.OrderTransitionResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md)

Read-only result of [OrderMgr.attemptOrderTransition(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#attemptordertransitionorder).


[getCompleted()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getcompleted) and [getRemaining()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getremaining) preserve lifecycle order and partition the applicable steps.
[getExecuted()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getexecuted) contains only applicable steps invoked by the current request. Progress reflects the steps
currently applicable for the installed Commerce Apps and the order's current state. A final result requires no
further processing in this invocation. Final results include successful placement, a domain failure that transitions
the order to `FAILED`, and no attempt when the order is not in `CREATED` status. For a `FAILED`
order, [getBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getbasket) returns the reopened basket, or `null` when the underlying operation did not
reopen a basket.



## Constant Summary

| Constant                                                                                                  | Description                                                                                           |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [REASON_ORDER_NOT_CREATED](#reason_order_not_created): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "order_not_created" | Stable reason indicating that no transition was attempted because the order is not in CREATED status. |
| [STEP_FRAUD](#step_fraud): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "fraud"                                         | Post-payment fraud lifecycle step identifier.                                                         |
| [STEP_GIFT_CARD](#step_gift_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "giftcard"                              | Gift-card capture lifecycle step identifier.                                                          |
| [STEP_PAYMENT](#step_payment): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "payment"                                   | Payment-app processing lifecycle step identifier.                                                     |

## Property Summary

| Property                                                                | Description                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [basket](#basket): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) `(read-only)`           | The reopened basket for a `FAILED` order, or `null` when the underlying operation did not reopen a  basket (for example the basket was already removed or the open-basket limit was reached) or no domain failure  occurred. |
| [completed](#completed): [String\[\]](TopLevel.String.md) `(read-only)` |                                                                                                                                                                                                                              |
| [error](#error): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`           | Whether this terminal result represents a domain failure that transitioned the order to `FAILED`.                                                                                                                            |
| [executed](#executed): [String\[\]](TopLevel.String.md) `(read-only)`   |                                                                                                                                                                                                                              |
| [final](#final): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`           |                                                                                                                                                                                                                              |
| [reason](#reason): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`           |                                                                                                                                                                                                                              |
| [remaining](#remaining): [String\[\]](TopLevel.String.md) `(read-only)` |                                                                                                                                                                                                                              |
| [step](#step): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`               |                                                                                                                                                                                                                              |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                           | Description                                                                                                                                                                                                                  |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getbasket)()       | The reopened basket for a `FAILED` order, or `null` when the underlying operation did not reopen a  basket (for example the basket was already removed or the open-basket limit was reached) or no domain failure  occurred. |
| [getCompleted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getcompleted)() |                                                                                                                                                                                                                              |
| [getExecuted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getexecuted)()   |                                                                                                                                                                                                                              |
| [getReason](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getreason)()       |                                                                                                                                                                                                                              |
| [getRemaining](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getremaining)() |                                                                                                                                                                                                                              |
| [getStep](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getstep)()           |                                                                                                                                                                                                                              |
| [isError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#iserror)()           | Whether this terminal result represents a domain failure that transitioned the order to `FAILED`.                                                                                                                            |
| [isFinal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#isfinal)()           |                                                                                                                                                                                                                              |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### REASON_ORDER_NOT_CREATED

- REASON_ORDER_NOT_CREATED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "order_not_created"
  - : Stable reason indicating that no transition was attempted because the order is not in CREATED status.


---

### STEP_FRAUD

- STEP_FRAUD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "fraud"
  - : Post-payment fraud lifecycle step identifier.


---

### STEP_GIFT_CARD

- STEP_GIFT_CARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "giftcard"
  - : Gift-card capture lifecycle step identifier.


---

### STEP_PAYMENT

- STEP_PAYMENT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "payment"
  - : Payment-app processing lifecycle step identifier.


---

## Property Details

### basket
- basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) `(read-only)`
  - : The reopened basket for a `FAILED` order, or `null` when the underlying operation did not reopen a
      basket (for example the basket was already removed or the open-basket limit was reached) or no domain failure
      occurred. [BasketMgr.getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) returns this basket only when it remains the session's current
      basket; otherwise callers should use this return value.



---

### completed
- completed: [String\[\]](TopLevel.String.md) `(read-only)`
  - : 


---

### error
- error: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Whether this terminal result represents a domain failure that transitioned the order to `FAILED`.
      Unexpected provider or infrastructure exceptions are not represented as soft results; they propagate. When
      `true`, [getStep()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getstep) identifies the failed lifecycle step, or is `null` for placement failure.



---

### executed
- executed: [String\[\]](TopLevel.String.md) `(read-only)`
  - : 


---

### final
- final: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : 


---

### reason
- reason: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : 


---

### remaining
- remaining: [String\[\]](TopLevel.String.md) `(read-only)`
  - : 


---

### step
- step: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : 


---

## Method Details

### getBasket()
- getBasket(): [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)
  - : The reopened basket for a `FAILED` order, or `null` when the underlying operation did not reopen a
      basket (for example the basket was already removed or the open-basket limit was reached) or no domain failure
      occurred. [BasketMgr.getCurrentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#getcurrentbasket) returns this basket only when it remains the session's current
      basket; otherwise callers should use this return value.


    **Returns:**
    - the reopened basket, or `null` if none


---

### getCompleted()
- getCompleted(): [String\[\]](TopLevel.String.md)
  - : 

    **Returns:**
    - applicable steps already completed, in lifecycle order


---

### getExecuted()
- getExecuted(): [String\[\]](TopLevel.String.md)
  - : 

    **Returns:**
    - applicable steps invoked during this request, in lifecycle order


---

### getReason()
- getReason(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 

    **Returns:**
    - a stable non-error terminal reason, or `null` when not applicable


---

### getRemaining()
- getRemaining(): [String\[\]](TopLevel.String.md)
  - : 

    **Returns:**
    - applicable steps not completed, including the stopped step, in lifecycle order


---

### getStep()
- getStep(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : 

    **Returns:**
    - the pending or failed step, or `null` for terminal success, placement `FAILED`, or no
              applicable pending step



---

### isError()
- isError(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Whether this terminal result represents a domain failure that transitioned the order to `FAILED`.
      Unexpected provider or infrastructure exceptions are not represented as soft results; they propagate. When
      `true`, [getStep()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderTransitionResult.md#getstep) identifies the failed lifecycle step, or is `null` for placement failure.


    **Returns:**
    - `true` if this terminal result is a domain failure that transitioned the order to `FAILED`


---

### isFinal()
- isFinal(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : 

    **Returns:**
    - whether no further processing is required in this invocation


---


