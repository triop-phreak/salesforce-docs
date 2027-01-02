---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48ee61e8a313fae87314aab2689969d5052765e4f36fb6f4e2d081657028ffcd
title: Class SalesforceScalapayPaymentDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceScalapayPaymentDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cca6f202bb1adcc08aefd96dbc483d67b1e89d758cfe79731683e876c054c793
products:
  - B2C Commerce
---

# Class SalesforceScalapayPaymentDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)
    - [dw.extensions.payments.SalesforceScalapayPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md)

Details to a payment for a payment of type [SalesforcePaymentDetails.TYPE_SCALAPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_scalapay).


## Constant Summary

| Constant                                                                                              | Description                                                                |
| ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [PAYMENT_CATEGORY_PAY_IN_3](#payment_category_pay_in_3): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pay-in-3"    | Payment category constant: pay in 3 installments.                          |
| [PAYMENT_CATEGORY_PAY_IN_4](#payment_category_pay_in_4): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pay-in-4"    | Payment category constant: pay in 4 installments.                          |
| [PAYMENT_CATEGORY_PAY_LATER](#payment_category_pay_later): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pay-later" | Payment category constant: pay later, in a single payment after the order. |

## Property Summary

| Property                                                          | Description                                                        |
| ----------------------------------------------------------------- | ------------------------------------------------------------------ |
| [paymentCategory](#paymentcategory): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the variant of the payment method, or `null` if not known. |

## Constructor Summary

| Constructor                                                             | Description                                          |
| ----------------------------------------------------------------------- | ---------------------------------------------------- |
| [SalesforceScalapayPaymentDetails](#salesforcescalapaypaymentdetails)() | Constructs an empty Scalapay payment details object. |

## Method Summary

| Method                                                                                                                                  | Description                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [getPaymentCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#getpaymentcategory)()                                   | Returns the variant of the payment method, or `null` if not known. |
| [setPaymentCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#setpaymentcategorystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the variant of the payment method.                            |

### Methods inherited from class SalesforcePaymentDetails

[getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#gettype)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### PAYMENT_CATEGORY_PAY_IN_3

- PAYMENT_CATEGORY_PAY_IN_3: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pay-in-3"
  - : Payment category constant: pay in 3 installments.


---

### PAYMENT_CATEGORY_PAY_IN_4

- PAYMENT_CATEGORY_PAY_IN_4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pay-in-4"
  - : Payment category constant: pay in 4 installments.


---

### PAYMENT_CATEGORY_PAY_LATER

- PAYMENT_CATEGORY_PAY_LATER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pay-later"
  - : Payment category constant: pay later, in a single payment after the order.


---

## Property Details

### paymentCategory
- paymentCategory: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the variant of the payment method, or `null` if not known. Typically one of the
      `PAYMENT\_CATEGORY\_\*` constants, but a custom value may also be returned.


    **See Also:**
    - [PAYMENT_CATEGORY_PAY_IN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_in_3)
    - [PAYMENT_CATEGORY_PAY_IN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_in_4)
    - [PAYMENT_CATEGORY_PAY_LATER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_later)


---

## Constructor Details

### SalesforceScalapayPaymentDetails()
- SalesforceScalapayPaymentDetails()
  - : Constructs an empty Scalapay payment details object.


---

## Method Details

### getPaymentCategory()
- getPaymentCategory(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the variant of the payment method, or `null` if not known. Typically one of the
      `PAYMENT\_CATEGORY\_\*` constants, but a custom value may also be returned.


    **Returns:**
    - paymentCategory

    **See Also:**
    - [PAYMENT_CATEGORY_PAY_IN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_in_3)
    - [PAYMENT_CATEGORY_PAY_IN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_in_4)
    - [PAYMENT_CATEGORY_PAY_LATER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_later)


---

### setPaymentCategory(String)
- setPaymentCategory(paymentCategory: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the variant of the payment method. Use one of the `PAYMENT\_CATEGORY\_\*` constants so payment
      apps stay consistent, although a custom value is accepted.


    **Parameters:**
    - paymentCategory - paymentCategory

    **See Also:**
    - [PAYMENT_CATEGORY_PAY_IN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_in_3)
    - [PAYMENT_CATEGORY_PAY_IN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_in_4)
    - [PAYMENT_CATEGORY_PAY_LATER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md#payment_category_pay_later)


---


