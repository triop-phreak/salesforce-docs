---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5943d4ed03d1604d1deec008e871448111a44b5ada0ced2ea19dd4c0d9db9d14
title: Class SalesforcePaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforcePaymentMethod.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c9eb2fa02246e376e49d8505cf8fb6343dbcb0532a1f8537b6279eec25020f9
products:
  - B2C Commerce
---

# Class SalesforcePaymentMethod

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md)



Salesforce Payments representation of a payment method object. See Salesforce Payments documentation for how
to gain access and configure it for use on your sites.




A payment method contains information about a credential used by a shopper to attempt payment, such as a payment card
or bank account. The available information differs for each type of payment method. It includes only limited
information that can be safely presented to a shopper to remind them what credential they used, and specifically not
complete card, account, or other numbers that could be used to make future payments.



## Constant Summary

| Constant | Description |
| --- | --- |
| [TYPE_AFTERPAY_CLEARPAY](#type_afterpay_clearpay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "afterpay_clearpay" | Represents the Afterpay Clearpay payment method. |
| [TYPE_BANCONTACT](#type_bancontact): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bancontact" | Represents the Bancontact payment method. |
| [TYPE_CARD](#type_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "card" | Represents a credit card type of payment method. |
| [TYPE_EPS](#type_eps): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "eps" | Represents the EPS (Electronic Payment Standard) payment method. |
| [TYPE_IDEAL](#type_ideal): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ideal" | Represents the iDEAL payment method. |
| [TYPE_KLARNA](#type_klarna): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "klarna" | Represents the Klarna payment method. |
| [TYPE_SEPA_DEBIT](#type_sepa_debit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sepa_debit" | Represents the SEPA Debit payment method. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the identifier of this payment method. |
| [bank](#bank): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the bank of this payment method, or `null` if none is available. |
| [bankCode](#bankcode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the bank code of this payment method, or `null` if none is available. |
| [bankName](#bankname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the bank name of this payment method, or `null` if none is available. |
| [branchCode](#branchcode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the bank branch code of this payment method, or `null` if none is available. |
| [brand](#brand): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the brand of this payment method, or `null` if none is available. |
| [country](#country): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the country of this payment method, or `null` if none is available. |
| [last4](#last4): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the last 4 digits of the credential for this payment method, or `null` if none is available. |
| [paymentMethodCategory](#paymentmethodcategory): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the payment method category of this payment method, or `null` if none is available. |
| [type](#type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the type of this payment method. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getBank](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getbank)() | Returns the bank of this payment method, or `null` if none is available. |
| [getBankCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getbankcode)() | Returns the bank code of this payment method, or `null` if none is available. |
| [getBankName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getbankname)() | Returns the bank name of this payment method, or `null` if none is available. |
| [getBranchCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getbranchcode)() | Returns the bank branch code of this payment method, or `null` if none is available. |
| [getBrand](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getbrand)() | Returns the brand of this payment method, or `null` if none is available. |
| [getCountry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getcountry)() | Returns the country of this payment method, or `null` if none is available. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getid)() | Returns the identifier of this payment method. |
| [getLast4](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getlast4)() | Returns the last 4 digits of the credential for this payment method, or `null` if none is available. |
| [getPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getpaymentdetailsorderpaymentinstrument)([OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)) | Returns the details to the Salesforce Payments payment for this payment method, using the given payment  instrument. |
| [getPaymentMethodCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getpaymentmethodcategory)() | Returns the payment method category of this payment method, or `null` if none is available. |
| [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#gettype)() | Returns the type of this payment method. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### TYPE_AFTERPAY_CLEARPAY

- TYPE_AFTERPAY_CLEARPAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "afterpay_clearpay"
  - : Represents the Afterpay Clearpay payment method.


---

### TYPE_BANCONTACT

- TYPE_BANCONTACT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bancontact"
  - : Represents the Bancontact payment method.


---

### TYPE_CARD

- TYPE_CARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "card"
  - : Represents a credit card type of payment method.


---

### TYPE_EPS

- TYPE_EPS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "eps"
  - : Represents the EPS (Electronic Payment Standard) payment method.


---

### TYPE_IDEAL

- TYPE_IDEAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ideal"
  - : Represents the iDEAL payment method.


---

### TYPE_KLARNA

- TYPE_KLARNA: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "klarna"
  - : Represents the Klarna payment method.


---

### TYPE_SEPA_DEBIT

- TYPE_SEPA_DEBIT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sepa_debit"
  - : Represents the SEPA Debit payment method.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the identifier of this payment method.


---

### bank
- bank: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the bank of this payment method, or `null` if none is available. Available on
      [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_ideal) and [TYPE_EPS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_eps) type methods.



---

### bankCode
- bankCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the bank code of this payment method, or `null` if none is available. Available on
      [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit) and [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_bancontact) type methods.



---

### bankName
- bankName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the bank name of this payment method, or `null` if none is available. Available on
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_bancontact) type methods.



---

### branchCode
- branchCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the bank branch code of this payment method, or `null` if none is available. Available on
      [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit) type methods.



---

### brand
- brand: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the brand of this payment method, or `null` if none is available. Available on
      [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card) type methods.



---

### country
- country: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the country of this payment method, or `null` if none is available. Available on
      [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit) type methods.



---

### last4
- last4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the last 4 digits of the credential for this payment method, or `null` if none is available.
      Available on [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card), [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit), and
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_bancontact) type methods.



---

### paymentMethodCategory
- paymentMethodCategory: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the payment method category of this payment method, or `null` if none is available. Available
      on [TYPE_KLARNA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_klarna) type methods.



---

### type
- type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the type of this payment method.

    **See Also:**
    - [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_bancontact)
    - [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card)
    - [TYPE_EPS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_eps)
    - [TYPE_AFTERPAY_CLEARPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_afterpay_clearpay)
    - [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_ideal)
    - [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit)


---

## Method Details

### getBank()
- getBank(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the bank of this payment method, or `null` if none is available. Available on
      [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_ideal) and [TYPE_EPS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_eps) type methods.


    **Returns:**
    - payment method bank


---

### getBankCode()
- getBankCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the bank code of this payment method, or `null` if none is available. Available on
      [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit) and [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_bancontact) type methods.


    **Returns:**
    - payment method bank code


---

### getBankName()
- getBankName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the bank name of this payment method, or `null` if none is available. Available on
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_bancontact) type methods.


    **Returns:**
    - payment method bank name


---

### getBranchCode()
- getBranchCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the bank branch code of this payment method, or `null` if none is available. Available on
      [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit) type methods.


    **Returns:**
    - payment method bank branch code


---

### getBrand()
- getBrand(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the brand of this payment method, or `null` if none is available. Available on
      [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card) type methods.


    **Returns:**
    - payment method brand


---

### getCountry()
- getCountry(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the country of this payment method, or `null` if none is available. Available on
      [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit) type methods.


    **Returns:**
    - payment method country


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the identifier of this payment method.

    **Returns:**
    - payment method identifier


---

### getLast4()
- getLast4(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the last 4 digits of the credential for this payment method, or `null` if none is available.
      Available on [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card), [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit), and
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_bancontact) type methods.


    **Returns:**
    - payment method credential last 4 digits


---

### getPaymentDetails(OrderPaymentInstrument)
- getPaymentDetails(paymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)): [SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)
  - : Returns the details to the Salesforce Payments payment for this payment method, using the given payment
      instrument.


    **Parameters:**
    - paymentInstrument - payment instrument

    **Returns:**
    - The payment details


---

### getPaymentMethodCategory()
- getPaymentMethodCategory(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the payment method category of this payment method, or `null` if none is available. Available
      on [TYPE_KLARNA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_klarna) type methods.


    **Returns:**
    - payment method category


---

### getType()
- getType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of this payment method.

    **Returns:**
    - payment method type

    **See Also:**
    - [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_bancontact)
    - [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card)
    - [TYPE_EPS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_eps)
    - [TYPE_AFTERPAY_CLEARPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_afterpay_clearpay)
    - [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_ideal)
    - [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_sepa_debit)


---


