---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd3c72af4994f73d0334e254d51bdff2a32b25cc7a4d08c48ea208065f25d0e8
title: Class GiftCertificate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.GiftCertificate.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b23d251b1fee06516ac7c371816a8631c79b2bf22cb081d6a9706c65ac410780
products:
  - B2C Commerce
---

# Class GiftCertificate

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.GiftCertificate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md)

Represents a Gift Certificate that can be used to purchase
products.



## Constant Summary

| Constant | Description |
| --- | --- |
| [STATUS_ISSUED](#status_issued): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Represents a status of 'issued', which indicates that the Gift Certificate  has been created and that it can be used to purchase products. |
| [STATUS_PARTIALLY_REDEEMED](#status_partially_redeemed): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | Represents a status of 'partially redeemed', which indicates that the Gift Certificate  has been used to purchase products, but that there is still a balance on  the gift certificate. |
| [STATUS_PENDING](#status_pending): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Represents a status of 'pending', which indicates that the Gift Certificate  has been created but that it cannot be used yet. |
| [STATUS_REDEEMED](#status_redeemed): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3 | Represents a status of 'redeemed', which indicates that the Gift Certificate  has been used and no longer contains a balance. |

## Property Summary

| Property | Description |
| --- | --- |
| ~~[ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)` | Returns the code of the gift certificate. |
| [amount](#amount): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the original amount on the gift certificate. |
| [balance](#balance): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Returns the balance on the gift certificate. |
| [description](#description): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the description string. |
| [enabled](#enabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | Returns true if the Gift Certificate is enabled, false otherwise. |
| [giftCertificateCode](#giftcertificatecode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the code of the gift certificate. |
| [maskedGiftCertificateCode](#maskedgiftcertificatecode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the masked gift certificate code with  all but the last 4 characters replaced with a '\*' character. |
| [merchantID](#merchantid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the merchant ID of the gift certificate. |
| [message](#message): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the message to include in the email of the person receiving  the gift certificate. |
| [orderNo](#orderno): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the order number |
| [recipientEmail](#recipientemail): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the email address of the person receiving  the gift certificate. |
| [recipientName](#recipientname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the name of the person receiving  the gift certificate. |
| [senderName](#sendername): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the name of the person or organization that  sent the gift certificate or null if undefined. |
| [status](#status): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the status where the possible values are  STATUS\_PENDING, STATUS\_ISSUED, STATUS\_PARTIALLY\_REDEEMED  or STATUS\_REDEEMED. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getamount)() | Returns the original amount on the gift certificate. |
| [getBalance](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getbalance)() | Returns the balance on the gift certificate. |
| [getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getdescription)() | Returns the description string. |
| [getGiftCertificateCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getgiftcertificatecode)() | Returns the code of the gift certificate. |
| ~~[getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getid)()~~ | Returns the code of the gift certificate. |
| [getMaskedGiftCertificateCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getmaskedgiftcertificatecode)() | Returns the masked gift certificate code with  all but the last 4 characters replaced with a '\*' character. |
| [getMaskedGiftCertificateCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getmaskedgiftcertificatecodenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the masked gift certificate code with  all but the specified number of characters replaced with a '\*' character. |
| [getMerchantID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getmerchantid)() | Returns the merchant ID of the gift certificate. |
| [getMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getmessage)() | Returns the message to include in the email of the person receiving  the gift certificate. |
| [getOrderNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getorderno)() | Returns the order number |
| [getRecipientEmail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getrecipientemail)() | Returns the email address of the person receiving  the gift certificate. |
| [getRecipientName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getrecipientname)() | Returns the name of the person receiving  the gift certificate. |
| [getSenderName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getsendername)() | Returns the name of the person or organization that  sent the gift certificate or null if undefined. |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getstatus)() | Returns the status where the possible values are  STATUS\_PENDING, STATUS\_ISSUED, STATUS\_PARTIALLY\_REDEEMED  or STATUS\_REDEEMED. |
| [isEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#isenabled)() | Returns true if the Gift Certificate is enabled, false otherwise. |
| [setDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#setdescriptionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | An optional description that you can use to categorize the  gift certificate. |
| [setEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#setenabledboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Controls if the Gift Certificate is enabled. |
| [setMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#setmessagestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the message to include in the email of the person receiving  the gift certificate. |
| [setOrderNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#setordernostring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the order number |
| [setRecipientEmail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#setrecipientemailstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the email address of the person receiving  the gift certificate. |
| [setRecipientName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#setrecipientnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the name of the person receiving  the gift certificate. |
| [setSenderName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#setsendernamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the name of the person or organization that  sent the gift certificate. |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#setstatusnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the status of the gift certificate. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### STATUS_ISSUED

- STATUS_ISSUED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Represents a status of 'issued', which indicates that the Gift Certificate
      has been created and that it can be used to purchase products.



---

### STATUS_PARTIALLY_REDEEMED

- STATUS_PARTIALLY_REDEEMED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Represents a status of 'partially redeemed', which indicates that the Gift Certificate
      has been used to purchase products, but that there is still a balance on
      the gift certificate.



---

### STATUS_PENDING

- STATUS_PENDING: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Represents a status of 'pending', which indicates that the Gift Certificate
      has been created but that it cannot be used yet.



---

### STATUS_REDEEMED

- STATUS_REDEEMED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3
  - : Represents a status of 'redeemed', which indicates that the Gift Certificate
      has been used and no longer contains a balance.



---

## Property Details

### ID
- ~~ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)`
  - : Returns the code of the gift certificate. This redemption code is send to
      gift certificate recipient.


    **Deprecated:**
**warning:** Use [getGiftCertificateCode()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getgiftcertificatecode)

---

### amount
- amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the original amount on the gift certificate.


---

### balance
- balance: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the balance on the gift certificate.


---

### description
- description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the description string.


---

### enabled
- enabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the Gift Certificate is enabled, false otherwise.


---

### giftCertificateCode
- giftCertificateCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the code of the gift certificate. This redemption code is send to
      gift certificate recipient.



---

### maskedGiftCertificateCode
- maskedGiftCertificateCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the masked gift certificate code with
      all but the last 4 characters replaced with a '\*' character.



---

### merchantID
- merchantID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the merchant ID of the gift certificate.


---

### message
- message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the message to include in the email of the person receiving
      the gift certificate.



---

### orderNo
- orderNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the order number


---

### recipientEmail
- recipientEmail: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the email address of the person receiving
      the gift certificate.



---

### recipientName
- recipientName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the person receiving
      the gift certificate.



---

### senderName
- senderName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the person or organization that
      sent the gift certificate or null if undefined.



---

### status
- status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the status where the possible values are
      STATUS\_PENDING, STATUS\_ISSUED, STATUS\_PARTIALLY\_REDEEMED
      or STATUS\_REDEEMED.



---

## Method Details

### getAmount()
- getAmount(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the original amount on the gift certificate.

    **Returns:**
    - the original amount on the gift certificate.


---

### getBalance()
- getBalance(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the balance on the gift certificate.

    **Returns:**
    - the balance on the gift certificate.


---

### getDescription()
- getDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the description string.

    **Returns:**
    - the description.


---

### getGiftCertificateCode()
- getGiftCertificateCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the code of the gift certificate. This redemption code is send to
      gift certificate recipient.


    **Returns:**
    - the code of the gift certificate.


---

### getID()
- ~~getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns the code of the gift certificate. This redemption code is send to
      gift certificate recipient.


    **Returns:**
    - the code of the gift certificate.

    **Deprecated:**
**warning:** Use [getGiftCertificateCode()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#getgiftcertificatecode)

---

### getMaskedGiftCertificateCode()
- getMaskedGiftCertificateCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the masked gift certificate code with
      all but the last 4 characters replaced with a '\*' character.


    **Returns:**
    - the masked gift certificate code.


---

### getMaskedGiftCertificateCode(Number)
- getMaskedGiftCertificateCode(ignore: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the masked gift certificate code with
      all but the specified number of characters replaced with a '\*' character.


    **Parameters:**
    - ignore - the number of characters to leave unmasked.

    **Returns:**
    - the masked gift certificate code.

    **Throws:**
    - IllegalArgumentException - if ignore is negative.


---

### getMerchantID()
- getMerchantID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the merchant ID of the gift certificate.

    **Returns:**
    - the merchant ID of the gift certificate.


---

### getMessage()
- getMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the message to include in the email of the person receiving
      the gift certificate.


    **Returns:**
    - the message to include in the email of the person receiving
      the gift certificate.



---

### getOrderNo()
- getOrderNo(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the order number

    **Returns:**
    - the order number


---

### getRecipientEmail()
- getRecipientEmail(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the email address of the person receiving
      the gift certificate.


    **Returns:**
    - the email address of the person receiving
      the gift certificate.



---

### getRecipientName()
- getRecipientName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the person receiving
      the gift certificate.


    **Returns:**
    - the name of the person receiving
      the gift certificate.



---

### getSenderName()
- getSenderName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the person or organization that
      sent the gift certificate or null if undefined.


    **Returns:**
    - the name of the person or organization that
      sent the gift certificate or null if undefined.



---

### getStatus()
- getStatus(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the status where the possible values are
      STATUS\_PENDING, STATUS\_ISSUED, STATUS\_PARTIALLY\_REDEEMED
      or STATUS\_REDEEMED.


    **Returns:**
    - the status.


---

### isEnabled()
- isEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the Gift Certificate is enabled, false otherwise.

    **Returns:**
    - true if the Gift Certificate is enabled, false otherwise.


---

### setDescription(String)
- setDescription(description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : An optional description that you can use to categorize the
      gift certificate.


    **Parameters:**
    - description - additional description.


---

### setEnabled(Boolean)
- setEnabled(enabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Controls if the Gift Certificate is enabled.

    **Parameters:**
    - enabled - if true, enables the Gift Certificate.


---

### setMessage(String)
- setMessage(message: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the message to include in the email of the person receiving
      the gift certificate.


    **Parameters:**
    - message - the message to include in the email of the person receiving  the gift certificate.


---

### setOrderNo(String)
- setOrderNo(orderNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the order number

    **Parameters:**
    - orderNo - the order number to be set


---

### setRecipientEmail(String)
- setRecipientEmail(recipientEmail: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the email address of the person receiving
      the gift certificate.


    **Parameters:**
    - recipientEmail - the email address of the person receiving  the gift certificate.


---

### setRecipientName(String)
- setRecipientName(recipient: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the name of the person receiving
      the gift certificate.


    **Parameters:**
    - recipient - the name of the person receiving  the gift certificate.


---

### setSenderName(String)
- setSenderName(sender: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the name of the person or organization that
      sent the gift certificate.


    **Parameters:**
    - sender - the name of the person or organization that  sent the gift certificate.


---

### setStatus(Number)
- setStatus(status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the status of the gift certificate. 
      
      Possible values are: [STATUS_ISSUED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#status_issued),
      [STATUS_PENDING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#status_pending), [STATUS_PARTIALLY_REDEEMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#status_partially_redeemed)
      and [STATUS_REDEEMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificate.md#status_redeemed).


    **Parameters:**
    - status - Gift certificate status


---


