---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b75e7c42207a0630ab369608b622607afb3d2a355bb50e00b037feccfd2765fe
title: Class SalesforceMobilePayPaymentDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86455b17354ee03c9005b995c64949a7b42ef2aecd05a8d3617d80a9dfe2662d
products:
  - B2C Commerce
---

# Class SalesforceMobilePayPaymentDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)
    - [dw.extensions.payments.SalesforceMobilePayPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md)

Details to a payment for a payment of type [SalesforcePaymentDetails.TYPE_MOBILEPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_mobilepay).


## Property Summary

| Property                                                              | Description                                                                                |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [accountHolderName](#accountholdername): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the name of the holder of the shopper's MobilePay account, or `null` if not known. |
| [payerAccountId](#payeraccountid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)       | Returns the identifier of the shopper's MobilePay account, or `null` if not known.         |
| [payerEmail](#payeremail): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)               | Returns the email of the shopper's MobilePay account, or `null` if not known.              |
| [payerPhone](#payerphone): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)               | Returns the phone number of the shopper's MobilePay account, or `null` if not known.       |

## Constructor Summary

| Constructor                                                               | Description                                           |
| ------------------------------------------------------------------------- | ----------------------------------------------------- |
| [SalesforceMobilePayPaymentDetails](#salesforcemobilepaypaymentdetails)() | Constructs an empty MobilePay payment details object. |

## Method Summary

| Method                                                                                                                                       | Description                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [getAccountHolderName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md#getaccountholdername)()                                   | Returns the name of the holder of the shopper's MobilePay account, or `null` if not known. |
| [getPayerAccountId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md#getpayeraccountid)()                                         | Returns the identifier of the shopper's MobilePay account, or `null` if not known.         |
| [getPayerEmail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md#getpayeremail)()                                                 | Returns the email of the shopper's MobilePay account, or `null` if not known.              |
| [getPayerPhone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md#getpayerphone)()                                                 | Returns the phone number of the shopper's MobilePay account, or `null` if not known.       |
| [setAccountHolderName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md#setaccountholdernamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the name of the holder of the shopper's MobilePay account.                            |
| [setPayerAccountId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md#setpayeraccountidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))       | Sets the identifier of the shopper's MobilePay account.                                    |
| [setPayerEmail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md#setpayeremailstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))               | Sets the email of the shopper's MobilePay account.                                         |
| [setPayerPhone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md#setpayerphonestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))               | Sets the phone number of the shopper's MobilePay account.                                  |

### Methods inherited from class SalesforcePaymentDetails

[getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#gettype)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### accountHolderName
- accountHolderName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the holder of the shopper's MobilePay account, or `null` if not known.


---

### payerAccountId
- payerAccountId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the identifier of the shopper's MobilePay account, or `null` if not known.


---

### payerEmail
- payerEmail: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the email of the shopper's MobilePay account, or `null` if not known.


---

### payerPhone
- payerPhone: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the phone number of the shopper's MobilePay account, or `null` if not known. The number is in
      international format, with a leading `"+"` and the country code, such as `"+4522105837"`.



---

## Constructor Details

### SalesforceMobilePayPaymentDetails()
- SalesforceMobilePayPaymentDetails()
  - : Constructs an empty MobilePay payment details object.


---

## Method Details

### getAccountHolderName()
- getAccountHolderName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the holder of the shopper's MobilePay account, or `null` if not known.

    **Returns:**
    - accountHolderName


---

### getPayerAccountId()
- getPayerAccountId(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the identifier of the shopper's MobilePay account, or `null` if not known.

    **Returns:**
    - payerAccountId


---

### getPayerEmail()
- getPayerEmail(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the email of the shopper's MobilePay account, or `null` if not known.

    **Returns:**
    - payerEmail


---

### getPayerPhone()
- getPayerPhone(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the phone number of the shopper's MobilePay account, or `null` if not known. The number is in
      international format, with a leading `"+"` and the country code, such as `"+4522105837"`.


    **Returns:**
    - payerPhone


---

### setAccountHolderName(String)
- setAccountHolderName(accountHolderName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the name of the holder of the shopper's MobilePay account.

    **Parameters:**
    - accountHolderName - accountHolderName


---

### setPayerAccountId(String)
- setPayerAccountId(payerAccountId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the identifier of the shopper's MobilePay account.

    **Parameters:**
    - payerAccountId - payerAccountId


---

### setPayerEmail(String)
- setPayerEmail(payerEmail: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the email of the shopper's MobilePay account.

    **Parameters:**
    - payerEmail - payerEmail


---

### setPayerPhone(String)
- setPayerPhone(payerPhone: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the phone number of the shopper's MobilePay account. Use international format, with a leading
      `"+"` and the country code, such as `"+4522105837"`.


    **Parameters:**
    - payerPhone - payerPhone


---


