---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc7fb51baf7277245ec1fc2fc1b8b474588c805f02546b211171366d3186ce3e
title: Class FraudAppHooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.apps.checkout.hooks.FraudAppHooks.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73118bbd6433fb9f66514566b0ffaa185dbe29d67efe3c0ed98ff60811c40044
products:
  - B2C Commerce
---

# Class FraudAppHooks

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.apps.checkout.hooks.FraudAppHooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md)

This interface defines Commerce App hook extension points for the fraud domain.


These hooks provide integration points for external fraud detection services installed via the Commerce App
framework. They enable ISV fraud providers to perform risk assessments at key points in the payment lifecycle.




**IMPORTANT:** These hooks should **only** be implemented and registered by Commerce Apps
(applications installed via the Commerce App framework with a CAP file). They are not intended for custom merchant
cartridges or storefront implementations.


Hook Registration


A function must be defined inside a JavaScript source and must be exported. The script with the exported hook
function must be located inside a site cartridge. Inside the site cartridge a `package.json` file with a
'hooks' entry must exist:




```
"hooks": "./hooks.json"
```



The hooks entry links to a JSON file, relative to the `package.json` file. This file lists all registered hooks
inside the hooks property:




```
"hooks": [
     {"name": "sfcc.app.fraud.beforePayment", "script": "./beforePayment.js"},
     {"name": "sfcc.app.fraud.afterPayment", "script": "./afterPayment.js"},
     {"name": "sfcc.app.fraud.afterOrderFailed", "script": "./afterOrderFailed.js"}
]
```



A hook entry has a `name` and a `script` property:



- The `name`contains the extension point name (the hook name).
- The `script`contains the script path relative to the hooks file, with the exported hook function.



**Function Naming Convention:** The exported JavaScript function name must match the last segment of the
extension point name: `beforePayment`.


Lifecycle Context


The `beforePayment` hook fires as a pre-authorization fraud check. It is invoked during basket-to-order
conversion when fraud assessment conditions are met. The hook fires on each attempt to create an order from the
basket, after all Basket Payment Instruments have been created and payment details are available, but before order
creation and before payment authorization/capture is attempted.




The `afterPayment` hook fires as a post-authorization fraud check. It is invoked by the platform when ALL
payment instruments on the Order have reached `AUTHORIZED` or `CAPTURED` status. The hook fires after
payment authorization/capture succeeds but before the order is placed.




The `afterOrderFailed` hook is a notification that an order has been failed. It is invoked after the order has
reached `FAILED` status, whatever the cause: a declined payment or fraud decision, a call to
[OrderMgr.failOrder(Order, Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder-boolean), or automatic failing of orders that were not completed in time.


Decision Values and Storefront Behavior
beforePayment Decisions (Pre-Authorization)
| Decision    | Meaning                                   | Storefront Behavior                                                    |
| ----------- | ----------------------------------------- | ---------------------------------------------------------------------- |
| `APPROVED`  | Transaction is deemed safe                | Proceed with basket-to-order conversion                                |
| `DECLINED`  | Transaction is deemed unsafe              | Block checkout - do NOT create order                                   |
| `CHALLENGE` | Transaction requires further verification | Proceed with additional authentication challenges during authorization |

afterPayment Decisions (Post-Authorization)
| Decision   | Meaning                                                         | Storefront Behavior                                      |
| ---------- | --------------------------------------------------------------- | -------------------------------------------------------- |
| `APPROVED` | The fraud ISV approved the order                                | Proceed with order placement                             |
| `DECLINED` | The fraud ISV declined the order                                | Block checkout - fail order and trigger payment reversal |
| `PENDING`  | ISV decision is pending; will arrive asynchronously via webhook | Hold order in `CREATED` status                           |

Hook Precedence

- When `sfcc.app.fraud.beforePayment`is registered by a Commerce App, the platform invokes it during the  basket-to-order conversion.
- When `sfcc.app.fraud.afterPayment`is registered by a Commerce App, the platform invokes it after all  payment instruments are authorized/captured.
- When `sfcc.app.fraud.afterOrderFailed`is registered by a Commerce App, the platform invokes it after an  order has been failed.
- If the Commerce App hook is not registered (no fraud app installed), the platform skips the fraud check and  records the pre-auth and post-auth fraud results as `NOT\_REVIEWED`by default.

Error Handling
beforePayment

- **Approve:**Set [PaymentTransaction.PRE_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_approved)on the  approved payment transaction(s) and return `Status.OK`with code `PRE\_AUTH\_FRAUD\_DECISION\_APPROVED`. The  platform continues the basket-to-order transition.
- **Challenge:**Set [PaymentTransaction.PRE_AUTH_FRAUD_DECISION_CHALLENGE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_challenge)on the  payment transaction(s) to challenge, and return `Status.OK`with code  `PRE\_AUTH\_FRAUD\_DECISION\_CHALLENGE`. The platform continues the basket-to-order transition. The payment ISV  will perform additional authentication challenges during authorization
- **Decline (blocking):**Set [PaymentTransaction.PRE_AUTH_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_declined)on  the declined payment transaction(s) and return `Status.ERROR`with code  `PRE\_AUTH\_FRAUD\_DECISION\_DECLINED`. The platform rolls back the basket-to-order transition and returns an error  to the caller.
- **Exception:**If the hook throws an exception (including timeout), the platform treats the  transaction as for **Decline**above

afterPayment

- **Approve:**Set [PaymentTransaction.POST_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_approved)on the  approved payment transaction(s) and return `Status.OK`with code `POST\_AUTH\_FRAUD\_DECISION\_APPROVED`. The  platform proceeds with order placement.
- **Review:**Set [PaymentTransaction.POST_AUTH_FRAUD_DECISION_REVIEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_review)on the payment  transaction(s) flagged for manual review and return `Status.OK`with code  `POST\_AUTH\_FRAUD\_DECISION\_REVIEW`. Like **Approve**, the platform proceeds with order  placement.
- **Decline (blocking):**Set [PaymentTransaction.POST_AUTH_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_declined)on  the payment transaction(s) and return `Status.ERROR`with code `POST\_AUTH\_FRAUD\_DECISION\_DECLINED`. The  platform triggers fail order and payment reversal.
- **Pending (asynchronous):**Set [PaymentTransaction.POST_AUTH_FRAUD_DECISION_PENDING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_pending)on the payment transaction(s) and return `Status.OK`with code `POST\_AUTH\_FRAUD\_DECISION\_PENDING`. The  platform holds the order in `CREATED`status. Implement the fraud app webhook to set the  **Approve**, **Review**, or **Decline**result later. When approved or flagged  for review call [OrderMgr.attemptOrderTransition(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#attemptordertransitionorder), and when declined call  [OrderMgr.failOrder(Order, Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder-boolean).



## Constant Summary

| Constant                                                                                                                            | Description                                               |
| ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| [extensionPointAfterOrderFailed](#extensionpointafterorderfailed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.fraud.afterOrderFailed" | The extension point name sfcc.app.fraud.afterOrderFailed. |
| [extensionPointAfterPayment](#extensionpointafterpayment): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.fraud.afterPayment"             | The extension point name sfcc.app.fraud.afterPayment.     |
| [extensionPointBeforePayment](#extensionpointbeforepayment): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.fraud.beforePayment"          | The extension point name sfcc.app.fraud.beforePayment.    |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                        | Description                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| [afterOrderFailed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#afterorderfailedorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)) | The function is called by extension point [extensionPointAfterOrderFailed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#extensionpointafterorderfailed). |
| [afterPayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#afterpaymentorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))         | The function is called by extension point [extensionPointAfterPayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#extensionpointafterpayment).         |
| [beforePayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#beforepaymentbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md))    | The function is called by extension point [extensionPointBeforePayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#extensionpointbeforepayment).       |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### extensionPointAfterOrderFailed

- extensionPointAfterOrderFailed: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.fraud.afterOrderFailed"
  - : The extension point name sfcc.app.fraud.afterOrderFailed.


---

### extensionPointAfterPayment

- extensionPointAfterPayment: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.fraud.afterPayment"
  - : The extension point name sfcc.app.fraud.afterPayment.


---

### extensionPointBeforePayment

- extensionPointBeforePayment: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.fraud.beforePayment"
  - : The extension point name sfcc.app.fraud.beforePayment.


---

## Method Details

### afterOrderFailed(Order)
- afterOrderFailed(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : The function is called by extension point [extensionPointAfterOrderFailed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#extensionpointafterorderfailed). It notifies the fraud app
      that an order has been failed, so that the app can update its own records, for example to report the outcome to
      the fraud service.
      
      
      The order is in `FAILED` status when the hook is called. Read the status and transaction details of the
      order's payment instruments from the order, for example
      [PaymentTransaction.getPostAuthFraudDecision()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getpostauthfrauddecision).
      
      
      
      
      The hook is a notification only. The platform ignores the return value, and the hook cannot change the outcome of
      the order. Call no [OrderMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md) methods that change the order status in the hook implementation.
      
      
      
      
      The hook is called asynchronously, after the order has been failed and the transaction has been committed, and
      not as part of failing the order. The call is best effort: it is not retried, and it can be lost, for example
      when the server stops before the call is made.
      
      
      
      
      **Timeout:**
      
      
      
      
      ISVs must configure HTTP timeouts via `LocalServiceRegistry`. The platform allows the hook a maximum of 2
      seconds of wall-clock time. Set service timeouts below this maximum: the limit is only checked between script
      instructions, so the service timeout is the only bound on a call that waits for a response.
      
      
      
      
      **Error Handling:**
      
      
      
      - If the hook implementation throws an error, or exceeds the timeout, the platform logs the failure. The order  remains in `FAILED`status.


    **Parameters:**
    - order - the order that has been failed

    **Returns:**
    - `Status.OK`. The platform ignores the returned value.


---

### afterPayment(Order)
- afterPayment(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : The function is called by extension point [extensionPointAfterPayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#extensionpointafterpayment). It performs a post-authorization
      fraud assessment after all payment instruments on the Order have been authorized or captured.
      
      
      This hook supports two integration patterns:
      
      
      Synchronous Pattern
      
      
      Call the fraud service during hook execution and return a decision immediately. If the order is approved, set
      `POST\_AUTH\_FRAUD\_DECISION\_APPROVED` and return `Status.OK` with code
      `POST\_AUTH\_FRAUD\_DECISION\_APPROVED` to proceed with order placement. If the order needs manual review, set
      `POST\_AUTH\_FRAUD\_DECISION\_REVIEW` and return `Status.OK` with code
      `POST\_AUTH\_FRAUD\_DECISION\_REVIEW`; the order is placed as for an approval. If the order is declined, set
      `POST\_AUTH\_FRAUD\_DECISION\_DECLINED` and return `Status.ERROR` with code
      `POST\_AUTH\_FRAUD\_DECISION\_DECLINED` to fail the order. If there is an error calling the fraud service,
      return `Status.ERROR`.
      
      
      Asynchronous Pattern
      
      
      Submit the order to the fraud service but do not wait for a decision. Set the post auth fraud decision in the
      payment transaction details to `POST\_AUTH\_FRAUD\_DECISION\_PENDING` and return `Status.OK`. If there is
      an error submitting the order, return `Status.ERROR`.
      
      
      
      
      Later when the fraud service webhook arrives with a decision for the order, set the post auth fraud decision to
      the corresponding value. Call [OrderMgr.attemptOrderTransition(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#attemptordertransitionorder) to proceed with order
      placement (for an approved or review decision), or call [OrderMgr.failOrder(Order, Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#failorderorder-boolean) to
      fail the order.
      
      
      
      
      Do not call [OrderMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md) methods directly in a hook implementation. The platform will use the
      decision to determine the next course of action. Only call those methods in an asynchronous webhook handler.
      
      
      
      
      **Note:** to omit a post-authorization fraud check, set code
      `POST\_AUTH\_FRAUD\_DECISION\_NOT\_REVIEWED` and return `Status.OK`.
      
      
      
      
      **Timeout:**
      
      
      
      
      ISVs must configure HTTP timeouts via `LocalServiceRegistry`. The platform allows the hook a maximum of 2
      seconds of wall-clock time. Set service timeouts below this maximum. If the hook exceeds it, the platform will
      behave as for `Status.ERROR`.
      
      
      
      
      **Error Handling:**
      
      
      
      - If the hook implementation returns `null`or throws an error, the platform will behave as for  `Status.ERROR`


    **Parameters:**
    - order - the order for which to perform a post-authorization fraud assessment

    **Returns:**
    - `Status.OK` or `Status.ERROR`


---

### beforePayment(Basket)
- beforePayment(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : The function is called by extension point [extensionPointBeforePayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.apps.checkout.hooks.FraudAppHooks.md#extensionpointbeforepayment). It performs a pre-authorization
      fraud assessment after a Basket Payment Instrument has been created and payment details are available, but before
      order creation and before payment authorization/capture is attempted.
      
      
      **Error Handling:**
      
      
      
      - `Status.OK`with code `PRE\_AUTH\_FRAUD\_DECISION\_APPROVED`— Proceed with payment  authorization.
      - `Status.OK`with code `PRE\_AUTH\_FRAUD\_DECISION\_CHALLENGE`— Proceed with additional  authentication challenges.
      - `Status.ERROR`with code `PRE\_AUTH\_FRAUD\_DECISION\_DECLINED`— Block order creation.
      - Exception (including timeout) — Platform treats as `Status.ERROR`.
      
      
      
      The ISV can persist shopper-specific pre-auth fraud signals as custom attributes on the Basket. ISV-specific
      outputs such as a risk score or a reason code also can be persisted as custom attributes on the Basket within
      hook execution, if needed.
      
      
      
      
      **Note:** to omit a pre-authorization fraud check, set code
      `PRE\_AUTH\_FRAUD\_DECISION\_NOT\_REVIEWED` and return `Status.OK`.
      
      
      
      
      **Timeout:**
      
      
      
      
      ISVs must configure HTTP timeouts via `LocalServiceRegistry`. The platform allows the hook a maximum of 2
      seconds of wall-clock time. Set service timeouts below this maximum. If the hook exceeds it, the platform will
      behave as for `Status.ERROR`.


    **Parameters:**
    - basket - the fully calculated basket being checked out

    **Returns:**
    - `Status.OK` to proceed or `Status.ERROR` to block.


---


