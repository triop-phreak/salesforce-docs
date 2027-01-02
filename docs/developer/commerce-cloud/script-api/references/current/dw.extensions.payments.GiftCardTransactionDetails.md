---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 802b5b677d533039d2c0713e30ba3d007d682f9abcf642456978784b9e2f923d
title: Class GiftCardTransactionDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.GiftCardTransactionDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceb693a272e33627ecab23038d952d1aef2e51d10867267b3001c201ed5cf42f
products:
  - B2C Commerce
---

# Class GiftCardTransactionDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md)
    - [dw.extensions.payments.GiftCardTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md)

Payment transaction details for gift card payments. Used for Salesforce Payments and third-party gift card providers.
Capture and refund forensic fields only: not a copy of card CVC/AVS/3DS.


Each payment transaction holds at most one `GiftCardTransactionDetails` instance. These fields describe
the outcome of the latest capture or refund for that instrument; a later refund replaces any prior capture values.
`approvalCode` is for a successful outcome; `reasonCode` is for errors only.



## Constant Summary

| Constant                                                                                                               | Description                                                    |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| [REASON_CODE_DECLINED](#reason_code_declined): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"                               | Provider-normalized reason code indicating a declined request. |
| [REASON_CODE_INSUFFICIENT_FUNDS](#reason_code_insufficient_funds): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INSUFFICIENT_FUNDS" | Provider-normalized reason code indicating insufficient funds. |

## Property Summary

| Property                                                                      | Description                                                                                                                 |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [approvalCode](#approvalcode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                   | Returns the approval code from the latest successful capture or refund for this payment transaction, or  `null` if not set. |
| [processorResponseText](#processorresponsetext): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the human-readable processor response text, or `null` if not set.                                                   |
| [reasonCode](#reasoncode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                       | Returns the platform-normalized reason code for an error, or `null` if not set.                                             |

## Constructor Summary

| Constructor                                                 | Description                                               |
| ----------------------------------------------------------- | --------------------------------------------------------- |
| [GiftCardTransactionDetails](#giftcardtransactiondetails)() | Constructs an empty gift card transaction details object. |

## Method Summary

| Method                                                                                                                                        | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [getApprovalCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#getapprovalcode)()                                                     | Returns the approval code from the latest successful capture or refund for this payment transaction, or  `null` if not set. |
| [getProcessorResponseText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#getprocessorresponsetext)()                                   | Returns the human-readable processor response text, or `null` if not set.                                                   |
| [getReasonCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#getreasoncode)()                                                         | Returns the platform-normalized reason code for an error, or `null` if not set.                                             |
| [setApprovalCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#setapprovalcodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                   | Sets the approval code for the latest successful capture or refund.                                                         |
| [setProcessorResponseText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#setprocessorresponsetextstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the human-readable processor response text.                                                                            |
| [setReasonCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#setreasoncodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                       | Sets the platform-normalized reason code for an error.                                                                      |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### REASON_CODE_DECLINED

- REASON_CODE_DECLINED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"
  - : Provider-normalized reason code indicating a declined request.


---

### REASON_CODE_INSUFFICIENT_FUNDS

- REASON_CODE_INSUFFICIENT_FUNDS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INSUFFICIENT_FUNDS"
  - : Provider-normalized reason code indicating insufficient funds.


---

## Property Details

### approvalCode
- approvalCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the approval code from the latest successful capture or refund for this payment transaction, or
      `null` if not set. A refund that writes new details replaces any prior capture approval code.



---

### processorResponseText
- processorResponseText: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the human-readable processor response text, or `null` if not set. The language and localization of
      this text are provider-defined and may vary by provider integration.



---

### reasonCode
- reasonCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the platform-normalized reason code for an error, or `null` if not set. Leave unset on a
      successful capture or refund.


    **See Also:**
    - [REASON_CODE_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#reason_code_declined)
    - [REASON_CODE_INSUFFICIENT_FUNDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#reason_code_insufficient_funds)


---

## Constructor Details

### GiftCardTransactionDetails()
- GiftCardTransactionDetails()
  - : Constructs an empty gift card transaction details object.


---

## Method Details

### getApprovalCode()
- getApprovalCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the approval code from the latest successful capture or refund for this payment transaction, or
      `null` if not set. A refund that writes new details replaces any prior capture approval code.


    **Returns:**
    - approval code


---

### getProcessorResponseText()
- getProcessorResponseText(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the human-readable processor response text, or `null` if not set. The language and localization of
      this text are provider-defined and may vary by provider integration.


    **Returns:**
    - processor response text


---

### getReasonCode()
- getReasonCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the platform-normalized reason code for an error, or `null` if not set. Leave unset on a
      successful capture or refund.


    **Returns:**
    - reason code

    **See Also:**
    - [REASON_CODE_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#reason_code_declined)
    - [REASON_CODE_INSUFFICIENT_FUNDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#reason_code_insufficient_funds)


---

### setApprovalCode(String)
- setApprovalCode(approvalCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the approval code for the latest successful capture or refund. A refund that writes new details replaces any
      prior capture approval code.


    **Parameters:**
    - approvalCode - approval code


---

### setProcessorResponseText(String)
- setProcessorResponseText(processorResponseText: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the human-readable processor response text.

    **Parameters:**
    - processorResponseText - processor response text


---

### setReasonCode(String)
- setReasonCode(reasonCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the platform-normalized reason code for an error. Do not set this on a successful capture or refund.

    **Parameters:**
    - reasonCode - reason code

    **See Also:**
    - [REASON_CODE_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#reason_code_declined)
    - [REASON_CODE_INSUFFICIENT_FUNDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardTransactionDetails.md#reason_code_insufficient_funds)


---


