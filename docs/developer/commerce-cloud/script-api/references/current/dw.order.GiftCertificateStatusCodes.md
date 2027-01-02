---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9cf85ef8bf138b56ec14ee02fa1775d84ca1eedb6b4d28239ec26d952fb391b
title: Class GiftCertificateStatusCodes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.GiftCertificateStatusCodes.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateStatusCodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d4d493cf92dda4d78926f83272e1bab5eae347e84678fcd84c6e2365550ad81
products:
  - B2C Commerce
---

# Class GiftCertificateStatusCodes

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.GiftCertificateStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateStatusCodes.md)

Helper class containing status codes for the various errors that can occur
when redeeming a gift certificate. One of these codes is returned as part of
a Status object when a unsuccessful call to the
`RedeemGiftCertificate` pipelet is made.



## Constant Summary

| Constant | Description |
| --- | --- |
| [GIFTCERTIFICATE_CURRENCY_MISMATCH](#giftcertificate_currency_mismatch): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_CURRENCY_MISMATCH" | Indicates that an error occurred because the Gift Certificate  was in a different currency than the Basket. |
| [GIFTCERTIFICATE_DISABLED](#giftcertificate_disabled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_DISABLED" | Indicates that an error occurred because the Gift Certificate  is currently disabled. |
| [GIFTCERTIFICATE_INSUFFICIENT_BALANCE](#giftcertificate_insufficient_balance): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_INSUFFICIENT_BALANCE" | Indicates that an error occurred because the Gift Certificate  does not have a sufficient balance to perform the requested  operation. |
| [GIFTCERTIFICATE_NOT_FOUND](#giftcertificate_not_found): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_NOT_FOUND" | Indicates that an error occurred because the Gift Certificate  was not found. |
| [GIFTCERTIFICATE_PENDING](#giftcertificate_pending): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_PENDING" | Indicates that an error occurred because the Gift Certificate  is pending and is not available for use. |
| [GIFTCERTIFICATE_REDEEMED](#giftcertificate_redeemed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_REDEEMED" | Indicates that an error occurred because the Gift Certificate  has been fully redeemed. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [GiftCertificateStatusCodes](#giftcertificatestatuscodes)() |  |

## Method Summary

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### GIFTCERTIFICATE_CURRENCY_MISMATCH

- GIFTCERTIFICATE_CURRENCY_MISMATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_CURRENCY_MISMATCH"
  - : Indicates that an error occurred because the Gift Certificate
      was in a different currency than the Basket.



---

### GIFTCERTIFICATE_DISABLED

- GIFTCERTIFICATE_DISABLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_DISABLED"
  - : Indicates that an error occurred because the Gift Certificate
      is currently disabled.



---

### GIFTCERTIFICATE_INSUFFICIENT_BALANCE

- GIFTCERTIFICATE_INSUFFICIENT_BALANCE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_INSUFFICIENT_BALANCE"
  - : Indicates that an error occurred because the Gift Certificate
      does not have a sufficient balance to perform the requested
      operation.



---

### GIFTCERTIFICATE_NOT_FOUND

- GIFTCERTIFICATE_NOT_FOUND: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_NOT_FOUND"
  - : Indicates that an error occurred because the Gift Certificate
      was not found.



---

### GIFTCERTIFICATE_PENDING

- GIFTCERTIFICATE_PENDING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_PENDING"
  - : Indicates that an error occurred because the Gift Certificate
      is pending and is not available for use.



---

### GIFTCERTIFICATE_REDEEMED

- GIFTCERTIFICATE_REDEEMED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE_REDEEMED"
  - : Indicates that an error occurred because the Gift Certificate
      has been fully redeemed.



---

## Constructor Details

### GiftCertificateStatusCodes()
- GiftCertificateStatusCodes()
  - : 


---


