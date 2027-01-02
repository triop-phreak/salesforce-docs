---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 333e9bd032f321bb59be69203effc92e4172425d672f13f347665fc9a64fd799
title: Class SalesforceAdyenSavedPaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a9b9c5e1b2bcaa864c1ad92049137840838d6192b6574e11e8d6693e6c1bcc3
products:
  - B2C Commerce
---

# Class SalesforceAdyenSavedPaymentMethod

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforceAdyenSavedPaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md)



Salesforce Payments representation of an Adyen saved payment method object. See Salesforce Payments documentation for
how to gain access and configure it for use on your sites.




An Adyen saved payment method contains information about a credential used by a shopper to attempt payment, such as a
payment card or bank account. The available information differs for each type of payment method. It includes only
limited information that can be safely presented to a shopper to remind them what credential they used, and
specifically not complete card, account, or other numbers that could be used to make future payments.



## Constant Summary

| Constant | Description |
| --- | --- |
| [TYPE_BANCONTACT](#type_bancontact): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bancontact" | Represents the Bancontact payment method. |
| [TYPE_CARD](#type_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "card" | Represents a credit card type of payment method. |
| [TYPE_IDEAL](#type_ideal): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ideal" | Represents the iDEAL payment method. |
| [TYPE_SEPA_DEBIT](#type_sepa_debit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sepa_debit" | Represents the SEPA Debit payment method. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the identifier of this payment method. |
| [brand](#brand): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the brand of this payment method, or `null` if none is available. |
| [expiryMonth](#expirymonth): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the expiry month of the card for this payment method, or `null` if none is available. |
| [expiryYear](#expiryyear): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the expiry year of the card for this payment method, or `null` if none is available. |
| [holderName](#holdername): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the cardholder name for this payment method, or `null` if none is available. |
| [last4](#last4): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the last 4 digits of the credential for this payment method, or `null` if none is available. |
| [ownerName](#ownername): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the back account owner name for this payment method, or `null` if none is available. |
| [type](#type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the type of this payment method. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getBrand](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#getbrand)() | Returns the brand of this payment method, or `null` if none is available. |
| [getExpiryMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#getexpirymonth)() | Returns the expiry month of the card for this payment method, or `null` if none is available. |
| [getExpiryYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#getexpiryyear)() | Returns the expiry year of the card for this payment method, or `null` if none is available. |
| [getHolderName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#getholdername)() | Returns the cardholder name for this payment method, or `null` if none is available. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#getid)() | Returns the identifier of this payment method. |
| [getLast4](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#getlast4)() | Returns the last 4 digits of the credential for this payment method, or `null` if none is available. |
| [getOwnerName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#getownername)() | Returns the back account owner name for this payment method, or `null` if none is available. |
| [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#gettype)() | Returns the type of this payment method. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### TYPE_BANCONTACT

- TYPE_BANCONTACT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bancontact"
  - : Represents the Bancontact payment method.


---

### TYPE_CARD

- TYPE_CARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "card"
  - : Represents a credit card type of payment method.


---

### TYPE_IDEAL

- TYPE_IDEAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ideal"
  - : Represents the iDEAL payment method.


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

### brand
- brand: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the brand of this payment method, or `null` if none is available. Available on
      [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) type methods.



---

### expiryMonth
- expiryMonth: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the expiry month of the card for this payment method, or `null` if none is available.
      Available on [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) and
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact) type methods.



---

### expiryYear
- expiryYear: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the expiry year of the card for this payment method, or `null` if none is available. Available
      on [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) and
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact) type methods.



---

### holderName
- holderName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the cardholder name for this payment method, or `null` if none is available. Available on
      [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) and [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact)
      type methods.



---

### last4
- last4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the last 4 digits of the credential for this payment method, or `null` if none is available.
      Available on [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) and
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact) type methods.



---

### ownerName
- ownerName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the back account owner name for this payment method, or `null` if none is available. Available
      on [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_sepa_debit) and
      [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_ideal) type method.



---

### type
- type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the type of this payment method.

    **See Also:**
    - [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact)
    - [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card)
    - [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_ideal)
    - [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_sepa_debit)


---

## Method Details

### getBrand()
- getBrand(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the brand of this payment method, or `null` if none is available. Available on
      [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) type methods.


    **Returns:**
    - payment method brand


---

### getExpiryMonth()
- getExpiryMonth(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the expiry month of the card for this payment method, or `null` if none is available.
      Available on [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) and
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact) type methods.


    **Returns:**
    - payment method credential expiry month


---

### getExpiryYear()
- getExpiryYear(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the expiry year of the card for this payment method, or `null` if none is available. Available
      on [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) and
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact) type methods.


    **Returns:**
    - payment method credential expiry year


---

### getHolderName()
- getHolderName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the cardholder name for this payment method, or `null` if none is available. Available on
      [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) and [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact)
      type methods.


    **Returns:**
    - payment method credential cardholder name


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
      Available on [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card) and
      [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact) type methods.


    **Returns:**
    - payment method credential last 4 digits


---

### getOwnerName()
- getOwnerName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the back account owner name for this payment method, or `null` if none is available. Available
      on [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_sepa_debit) and
      [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_ideal) type method.


    **Returns:**
    - payment method credential back account owner name


---

### getType()
- getType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of this payment method.

    **Returns:**
    - payment method type

    **See Also:**
    - [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_bancontact)
    - [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_card)
    - [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_ideal)
    - [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md#type_sepa_debit)


---


