---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98b5b3458361d6eb45b9a12f6fe6d0e8501eafb7ce1f705d9fe5d20bbeaf5bdb
title: Class GiftCertificateMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.GiftCertificateMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d2adb2801b518ad4556dd5aaa2688c7e9e25eb783ef90db60b74a1cee82cf8c
products:
  - B2C Commerce
---

# Class GiftCertificateMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.GiftCertificateMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.md)

The GiftCertificateMgr class contains a set of static methods for
interacting with GiftCertificates.



## Constant Summary

| Constant | Description |
| --- | --- |
| ~~[GC_ERROR_DISABLED](#gc_error_disabled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-100"~~ | Indicates that an error occurred because the Gift Certificate  is currently disabled. |
| ~~[GC_ERROR_INSUFFICIENT_BALANCE](#gc_error_insufficient_balance): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-110"~~ | Indicates that an error occurred because the Gift Certificate  does not have a sufficient balance to perform the requested  operation. |
| ~~[GC_ERROR_INVALID_AMOUNT](#gc_error_invalid_amount): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-140"~~ | Indicates that an error occurred because the Gift Certificate  Amount was not valid. |
| ~~[GC_ERROR_INVALID_CODE](#gc_error_invalid_code): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-150"~~ | Indicates that an error occurred because the Gift Certificate  ID was not valid. |
| ~~[GC_ERROR_PENDING](#gc_error_pending): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-130"~~ | Indicates that an error occurred because the Gift Certificate  has been fully redeemed. |
| ~~[GC_ERROR_REDEEMED](#gc_error_redeemed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-120"~~ | Indicates that an error occurred because the Gift Certificate  has been fully redeemed. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [createGiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.md#creategiftcertificatenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Creates a Gift Certificate. |
| static [createGiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.md#creategiftcertificatenumber-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a Gift Certificate. |
| ~~static [getGiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.md#getgiftcertificatestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns the Gift Certificate identified by the specified  gift certificate code. |
| static [getGiftCertificateByCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.md#getgiftcertificatebycodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the Gift Certificate identified by the specified  gift certificate code. |
| static [getGiftCertificateByMerchantID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.md#getgiftcertificatebymerchantidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the Gift Certificate identified by the specified merchant ID. |
| static [redeemGiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.md#redeemgiftcertificateorderpaymentinstrument)([OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)) | Redeems an amount from a Gift Certificate. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### GC_ERROR_DISABLED

- ~~GC_ERROR_DISABLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-100"~~
  - : Indicates that an error occurred because the Gift Certificate
      is currently disabled.


    **Deprecated:**
**warning:** Use [GiftCertificateStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateStatusCodes.md) instead.

---

### GC_ERROR_INSUFFICIENT_BALANCE

- ~~GC_ERROR_INSUFFICIENT_BALANCE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-110"~~
  - : Indicates that an error occurred because the Gift Certificate
      does not have a sufficient balance to perform the requested
      operation.


    **Deprecated:**
**warning:** Use [GiftCertificateStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateStatusCodes.md) instead.

---

### GC_ERROR_INVALID_AMOUNT

- ~~GC_ERROR_INVALID_AMOUNT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-140"~~
  - : Indicates that an error occurred because the Gift Certificate
      Amount was not valid.


    **Deprecated:**
**warning:** Use [GiftCertificateStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateStatusCodes.md) instead.

---

### GC_ERROR_INVALID_CODE

- ~~GC_ERROR_INVALID_CODE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-150"~~
  - : Indicates that an error occurred because the Gift Certificate
      ID was not valid.


    **Deprecated:**
**warning:** Use [GiftCertificateStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateStatusCodes.md) instead.

---

### GC_ERROR_PENDING

- ~~GC_ERROR_PENDING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-130"~~
  - : Indicates that an error occurred because the Gift Certificate
      has been fully redeemed.


    **Deprecated:**
**warning:** Use [GiftCertificateStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateStatusCodes.md) instead.

---

### GC_ERROR_REDEEMED

- ~~GC_ERROR_REDEEMED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GIFTCERTIFICATE-120"~~
  - : Indicates that an error occurred because the Gift Certificate
      has been fully redeemed.


    **Deprecated:**
**warning:** Use   [GiftCertificateStatusCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateStatusCodes.md) instead.

---

## Method Details

### createGiftCertificate(Number)
- static createGiftCertificate(amount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [GiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md)
  - : Creates a Gift Certificate. The system will assign a code to the new Gift Certificate.

    **Parameters:**
    - amount - the amount of the gift certificate. Must not be negative or zero.

    **Returns:**
    - the newly created Gift Certificate.


---

### createGiftCertificate(Number, String)
- static createGiftCertificate(amount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), code: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [GiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md)
  - : Creates a Gift Certificate. If a non-empty Gift Certificate code is specified, the code will be used to create
      the Gift Certificate. Be aware that this code must be unique for the current site. If it is not unique, the Gift
      Certificate will not be created.


    **Parameters:**
    - amount - the amount of the gift certificate. Must not be negative or zero.
    - code - the code for the new gift certificate. If parameter is null or empty , the system will assign a code             to the new gift certificate.

    **Returns:**
    - the newly created Gift Certificate.


---

### getGiftCertificate(String)
- ~~static getGiftCertificate(giftCertificateCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [GiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md)~~
  - : Returns the Gift Certificate identified by the specified
      gift certificate code.


    **Parameters:**
    - giftCertificateCode - to identify the Gift Certificate.

    **Returns:**
    - the Gift Certificate identified by the specified code or null.

    **Deprecated:**
**warning:** Use [getGiftCertificateByCode(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateMgr.md#getgiftcertificatebycodestring)

---

### getGiftCertificateByCode(String)
- static getGiftCertificateByCode(giftCertificateCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [GiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md)
  - : Returns the Gift Certificate identified by the specified
      gift certificate code.


    **Parameters:**
    - giftCertificateCode - to identify the Gift Certificate.

    **Returns:**
    - the Gift Certificate identified by the specified code or null.


---

### getGiftCertificateByMerchantID(String)
- static getGiftCertificateByMerchantID(merchantID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [GiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md)
  - : Returns the Gift Certificate identified by the specified merchant ID.

    **Parameters:**
    - merchantID - to identify the Gift Certificate.

    **Returns:**
    - the Gift Certificate identified by the specified merchant ID or
      null.



---

### redeemGiftCertificate(OrderPaymentInstrument)
- static redeemGiftCertificate(paymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Redeems an amount from a Gift Certificate. The Gift Certificate ID
      is specified in the OrderPaymentInstrument and the amount
      specified in the PaymentTransaction associated with the
      OrderPaymentInstrument. If the PaymentTransaction.getTransactionID()
      is not null, the value returned by this method is used as the
      'Order Number' for the redemption transaction. The 'Order Number' is
      visible via the Business Manager.


    **Parameters:**
    - paymentInstrument - the OrderPaymentInstrument containing the ID of  the Gift Certificate to redeem, and the amount of the redemption.

    **Returns:**
    - the status of the redemption operation.


---


