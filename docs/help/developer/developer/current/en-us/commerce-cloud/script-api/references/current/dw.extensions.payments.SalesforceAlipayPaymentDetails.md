---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33f9fcf0f114a530b1d613dbadf14f3fd1d61053fdf9a8e36a0fc60ff9c0d6a6
title: Class SalesforceAlipayPaymentDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceAlipayPaymentDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlipayPaymentDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08c989db7de785789aacaeca54b7155f8add2083cdcbdcbf87ada6b415cfecf6
products:
  - B2C Commerce
---

# Class SalesforceAlipayPaymentDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)
    - [dw.extensions.payments.SalesforceAlipayPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlipayPaymentDetails.md)

Details to a payment of type [SalesforcePaymentDetails.TYPE_ALIPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_alipay).


## Property Summary

| Property                                                        | Description                                                                                 |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [payerAccountId](#payeraccountid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the id that uniquely identifies the payer's Alipay account, or `null` if not known. |

## Constructor Summary

| Constructor                                                         | Description                                        |
| ------------------------------------------------------------------- | -------------------------------------------------- |
| [SalesforceAlipayPaymentDetails](#salesforcealipaypaymentdetails)() | Constructs an empty Alipay payment details object. |

## Method Summary

| Method                                                                                                                              | Description                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [getPayerAccountId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlipayPaymentDetails.md#getpayeraccountid)()                                   | Returns the id that uniquely identifies the payer's Alipay account, or `null` if not known. |
| [setPayerAccountId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlipayPaymentDetails.md#setpayeraccountidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the id that uniquely identifies the payer's Alipay account.                            |

### Methods inherited from class SalesforcePaymentDetails

[getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#gettype)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### payerAccountId
- payerAccountId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the id that uniquely identifies the payer's Alipay account, or `null` if not known.


---

## Constructor Details

### SalesforceAlipayPaymentDetails()
- SalesforceAlipayPaymentDetails()
  - : Constructs an empty Alipay payment details object.


---

## Method Details

### getPayerAccountId()
- getPayerAccountId(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the id that uniquely identifies the payer's Alipay account, or `null` if not known.

    **Returns:**
    - payer account id


---

### setPayerAccountId(String)
- setPayerAccountId(payerAccountId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the id that uniquely identifies the payer's Alipay account.

    **Parameters:**
    - payerAccountId - payer account id


---


