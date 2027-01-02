---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc26a553b911415fb7217a7935257d589ca781970d8a34cc890acf63a29ce855
title: Class SalesforceAffirmPaymentDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceAffirmPaymentDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d481a4e506df2226ec37e34e1a8f83cf4ab2bdda1e8d1bc03f443ab57fb1421
products:
  - B2C Commerce
---

# Class SalesforceAffirmPaymentDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)
    - [dw.extensions.payments.SalesforceAffirmPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md)

Details to a payment of type [SalesforcePaymentDetails.TYPE_AFFIRM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_affirm).


## Constant Summary

| Constant                                                                                                                   | Description                                                      |
| -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [PAYMENT_CATEGORY_INTEREST_BEARING](#payment_category_interest_bearing): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INTEREST_BEARING" | Payment category constant: monthly financing with interest.      |
| [PAYMENT_CATEGORY_SPLIT_PAY](#payment_category_split_pay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SPLIT_PAY"                      | Payment category constant: pay in installments without interest. |

## Property Summary

| Property                                                          | Description                                           |
| ----------------------------------------------------------------- | ----------------------------------------------------- |
| [paymentCategory](#paymentcategory): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Affirm loan type, or `null` if not known. |

## Constructor Summary

| Constructor                                                         | Description                                        |
| ------------------------------------------------------------------- | -------------------------------------------------- |
| [SalesforceAffirmPaymentDetails](#salesforceaffirmpaymentdetails)() | Constructs an empty Affirm payment details object. |

## Method Summary

| Method                                                                                                                                | Description                                           |
| ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [getPaymentCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md#getpaymentcategory)()                                   | Returns the Affirm loan type, or `null` if not known. |
| [setPaymentCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md#setpaymentcategorystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Affirm loan type.                            |

### Methods inherited from class SalesforcePaymentDetails

[getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#gettype)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### PAYMENT_CATEGORY_INTEREST_BEARING

- PAYMENT_CATEGORY_INTEREST_BEARING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INTEREST_BEARING"
  - : Payment category constant: monthly financing with interest.


---

### PAYMENT_CATEGORY_SPLIT_PAY

- PAYMENT_CATEGORY_SPLIT_PAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SPLIT_PAY"
  - : Payment category constant: pay in installments without interest.


---

## Property Details

### paymentCategory
- paymentCategory: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Affirm loan type, or `null` if not known. Typically one of the `PAYMENT\_CATEGORY\_\*`
      constants, but a custom value may also be returned.


    **See Also:**
    - [PAYMENT_CATEGORY_SPLIT_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md#payment_category_split_pay)
    - [PAYMENT_CATEGORY_INTEREST_BEARING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md#payment_category_interest_bearing)


---

## Constructor Details

### SalesforceAffirmPaymentDetails()
- SalesforceAffirmPaymentDetails()
  - : Constructs an empty Affirm payment details object.


---

## Method Details

### getPaymentCategory()
- getPaymentCategory(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Affirm loan type, or `null` if not known. Typically one of the `PAYMENT\_CATEGORY\_\*`
      constants, but a custom value may also be returned.


    **Returns:**
    - payment category

    **See Also:**
    - [PAYMENT_CATEGORY_SPLIT_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md#payment_category_split_pay)
    - [PAYMENT_CATEGORY_INTEREST_BEARING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md#payment_category_interest_bearing)


---

### setPaymentCategory(String)
- setPaymentCategory(paymentCategory: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Affirm loan type. Use one of the `PAYMENT\_CATEGORY\_\*` constants so payment apps stay
      consistent, although a custom value is accepted.


    **Parameters:**
    - paymentCategory - payment category

    **See Also:**
    - [PAYMENT_CATEGORY_SPLIT_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md#payment_category_split_pay)
    - [PAYMENT_CATEGORY_INTEREST_BEARING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md#payment_category_interest_bearing)


---


