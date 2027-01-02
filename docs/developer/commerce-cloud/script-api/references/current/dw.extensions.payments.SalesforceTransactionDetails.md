---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f84d231a3e533f40a2801d8cd96230c2c5d00dfafe0992fad6f28c17ebe1b02
title: Class SalesforceTransactionDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceTransactionDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0adfde6d299b3af49fc502aa6dec8886089a60318252057f302343115ab206e6
products:
  - B2C Commerce
---

# Class SalesforceTransactionDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md)

Base class transaction details to a payment transaction.


Some payment types have additional details available. Details to those payment transactions will be of a specific
subclass of this class like [SalesforceCardTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md) or [GiftCardTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md).



## All Known Subclasses
[GiftCardTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md), [SalesforceAffirmTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmTransactionDetails.md), [SalesforceAlipayTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlipayTransactionDetails.md), [SalesforceAlmaTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlmaTransactionDetails.md), [SalesforceAtomeTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAtomeTransactionDetails.md), [SalesforceCardTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md), [SalesforceKakaoPayTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceKakaoPayTransactionDetails.md), [SalesforceMobilePayTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayTransactionDetails.md), [SalesforceNaverPayTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceNaverPayTransactionDetails.md), [SalesforceScalapayTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayTransactionDetails.md)
## Constructor Summary

| Constructor                                                     | Description                                          |
| --------------------------------------------------------------- | ---------------------------------------------------- |
| [SalesforceTransactionDetails](#salesforcetransactiondetails)() | Constructs a new empty transaction details instance. |

## Method Summary

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### SalesforceTransactionDetails()
- SalesforceTransactionDetails()
  - : Constructs a new empty transaction details instance.


---


