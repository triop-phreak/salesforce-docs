---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6607e580b5ba9f05600473264dd2908d09a1fd1d59ee93a8dcd14d122c3330f7
title: Class SalesforceAlmaTransactionDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceAlmaTransactionDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b3e55a7429514bbb809b539e9c1bbd7c6e906f4acb9d21d7e2b92c4f231c67c
products:
  - B2C Commerce
---

# Class SalesforceAlmaTransactionDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md)
    - [dw.extensions.payments.SalesforceAlmaTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.md)

Transaction details for a payment of type [SalesforcePaymentDetails.TYPE_ALMA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_alma).


## Property Summary

| Property                                                                  | Description                                                                                   |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [deferredDays](#deferreddays): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)               | Returns the number of days before the first installment is collected, or `null` if not known. |
| [installmentCount](#installmentcount): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)       | Returns the number of installments the payment is split into, or `null` if not known.         |
| [schemeTransactionId](#schemetransactionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Alma transaction id, or `null` if not known.                                      |

## Constructor Summary

| Constructor                                                             | Description                                          |
| ----------------------------------------------------------------------- | ---------------------------------------------------- |
| [SalesforceAlmaTransactionDetails](#salesforcealmatransactiondetails)() | Constructs an empty Alma transaction details object. |

## Method Summary

| Method                                                                                                                                          | Description                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [getDeferredDays](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.md#getdeferreddays)()                                                 | Returns the number of days before the first installment is collected, or `null` if not known. |
| [getInstallmentCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.md#getinstallmentcount)()                                         | Returns the number of installments the payment is split into, or `null` if not known.         |
| [getSchemeTransactionId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.md#getschemetransactionid)()                                   | Returns the Alma transaction id, or `null` if not known.                                      |
| [setDeferredDays](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.md#setdeferreddaysnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))               | Sets the number of days before the first installment is collected.                            |
| [setInstallmentCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.md#setinstallmentcountnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))       | Sets the number of installments the payment is split into.                                    |
| [setSchemeTransactionId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.md#setschemetransactionidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Alma transaction id.                                                                 |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### deferredDays
- deferredDays: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of days before the first installment is collected, or `null` if not known.


---

### installmentCount
- installmentCount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of installments the payment is split into, or `null` if not known.


---

### schemeTransactionId
- schemeTransactionId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Alma transaction id, or `null` if not known.


---

## Constructor Details

### SalesforceAlmaTransactionDetails()
- SalesforceAlmaTransactionDetails()
  - : Constructs an empty Alma transaction details object.


---

## Method Details

### getDeferredDays()
- getDeferredDays(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of days before the first installment is collected, or `null` if not known.

    **Returns:**
    - deferredDays


---

### getInstallmentCount()
- getInstallmentCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of installments the payment is split into, or `null` if not known.

    **Returns:**
    - installmentCount


---

### getSchemeTransactionId()
- getSchemeTransactionId(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Alma transaction id, or `null` if not known.

    **Returns:**
    - Alma transaction id


---

### setDeferredDays(Number)
- setDeferredDays(deferredDays: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the number of days before the first installment is collected. The value must not be negative, or
      `null` to clear it.


    **Parameters:**
    - deferredDays - deferredDays

    **Throws:**
    - IllegalArgumentException - if the value is negative


---

### setInstallmentCount(Number)
- setInstallmentCount(installmentCount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the number of installments the payment is split into. The value must be greater than zero, or
      `null` to clear it.


    **Parameters:**
    - installmentCount - installmentCount

    **Throws:**
    - IllegalArgumentException - if the value is zero or negative


---

### setSchemeTransactionId(String)
- setSchemeTransactionId(schemeTransactionId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Alma transaction id.

    **Parameters:**
    - schemeTransactionId - Alma transaction id


---


