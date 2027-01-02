---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dee04a91fb2ded5f612016f30b91bc84cfbf6821947b4ccaaf012b33af914d8
title: Class SalesforceCardPaymentDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceCardPaymentDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99c783455afef466f466de23b269679df6cfe9cb70b21b7be1d8b36239c845c6
products:
  - B2C Commerce
---

# Class SalesforceCardPaymentDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)
    - [dw.extensions.payments.SalesforceCardPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md)

Details to a payment of type [SalesforcePaymentDetails.TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_card).


## Constant Summary

| Constant                                                                                       | Description                                         |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| [BRAND_AMEX](#brand_amex): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "amex"                               | Card brand constant: American Express.              |
| [BRAND_DINERS](#brand_diners): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "diners"                         | Card brand constant: Diners Club.                   |
| [BRAND_DISCOVER](#brand_discover): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "discover"                   | Card brand constant: Discover.                      |
| [BRAND_JCB](#brand_jcb): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "jcb"                                  | Card brand constant: JCB.                           |
| [BRAND_MASTERCARD](#brand_mastercard): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "mastercard"             | Card brand constant: Mastercard.                    |
| [BRAND_UNIONPAY](#brand_unionpay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "unionpay"                   | Card brand constant: UnionPay.                      |
| [BRAND_UNKNOWN](#brand_unknown): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "unknown"                      | Card brand constant: unknown or unrecognized brand. |
| [BRAND_VISA](#brand_visa): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "visa"                               | Card brand constant: Visa.                          |
| [FUNDING_TYPE_CREDIT](#funding_type_credit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CREDIT"           | Card funding type constant: credit card.            |
| [FUNDING_TYPE_DEBIT](#funding_type_debit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DEBIT"              | Card funding type constant: debit card.             |
| [FUNDING_TYPE_PREPAID](#funding_type_prepaid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PREPAID"        | Card funding type constant: prepaid card.           |
| [TOKEN_TYPE_GATEWAY](#token_type_gateway): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GATEWAY"            | Token type constant: gateway token.                 |
| [TOKEN_TYPE_NETWORK](#token_type_network): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NETWORK"            | Token type constant: network token.                 |
| [WALLET_TYPE_APPLE_PAY](#wallet_type_apple_pay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "apple_pay"    | Wallet type constant: Apple Pay.                    |
| [WALLET_TYPE_GOOGLE_PAY](#wallet_type_google_pay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "google_pay" | Wallet type constant: Google Pay.                   |

## Property Summary

| Property                                                              | Description                                                                                                                  |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [accountHolderName](#accountholdername): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the name of the cardholder, or `null` if not known.                                                                  |
| [bin](#bin): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                             | Returns the Bank Identification Number (BIN), which is the first 6 to 8 digits of the card number, or  `null` if not known.  |
| [brand](#brand): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                         | Returns the card brand, or `null` if not known.                                                                              |
| [dpanLast4](#dpanlast4): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                 | Returns the last 4 digits of the Device PAN (DPAN) for tokenized wallet payments, or `null` if not  applicable or not known. |
| [expirationMonth](#expirationmonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)     | Returns the card expiration month (1-12), or `null` if not known.                                                            |
| [expirationYear](#expirationyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)       | Returns the card expiration year as a 4-digit integer, such as `2028`, or `null` if not  known.                              |
| [fundingType](#fundingtype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)             | Returns the card funding type, or `null` if not known.                                                                       |
| [issuingCountry](#issuingcountry): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)       | Returns the ISO-3166-1 alpha-2 country code of the card issuing bank, or `null` if not known.                                |
| [last4](#last4): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                         | Returns the last 4 digits of the card number, or `null` if not known.                                                        |
| [token](#token): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                         | Returns the reference token, or `null` if not known.                                                                         |
| [tokenType](#tokentype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                 | Returns the type of token backing the reference token, or `null` if not known.                                               |
| [walletType](#wallettype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)               | Returns the type of wallet used to make the card payment, or `null` if no wallet was used.                                   |

## Constructor Summary

| Constructor                                                     | Description                                      |
| --------------------------------------------------------------- | ------------------------------------------------ |
| [SalesforceCardPaymentDetails](#salesforcecardpaymentdetails)() | Constructs an empty card payment details object. |

## Method Summary

| Method                                                                                                                                  | Description                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [getAccountHolderName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getaccountholdername)()                                   | Returns the name of the cardholder, or `null` if not known.                                                                  |
| [getBin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getbin)()                                                               | Returns the Bank Identification Number (BIN), which is the first 6 to 8 digits of the card number, or  `null` if not known.  |
| [getBrand](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getbrand)()                                                           | Returns the card brand, or `null` if not known.                                                                              |
| [getDpanLast4](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getdpanlast4)()                                                   | Returns the last 4 digits of the Device PAN (DPAN) for tokenized wallet payments, or `null` if not  applicable or not known. |
| [getExpirationMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getexpirationmonth)()                                       | Returns the card expiration month (1-12), or `null` if not known.                                                            |
| [getExpirationYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getexpirationyear)()                                         | Returns the card expiration year as a 4-digit integer, such as `2028`, or `null` if not  known.                              |
| [getFundingType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getfundingtype)()                                               | Returns the card funding type, or `null` if not known.                                                                       |
| [getIssuingCountry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getissuingcountry)()                                         | Returns the ISO-3166-1 alpha-2 country code of the card issuing bank, or `null` if not known.                                |
| [getLast4](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getlast4)()                                                           | Returns the last 4 digits of the card number, or `null` if not known.                                                        |
| [getToken](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#gettoken)()                                                           | Returns the reference token, or `null` if not known.                                                                         |
| [getTokenType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#gettokentype)()                                                   | Returns the type of token backing the reference token, or `null` if not known.                                               |
| [getWalletType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#getwallettype)()                                                 | Returns the type of wallet used to make the card payment, or `null` if no wallet was used.                                   |
| [setAccountHolderName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setaccountholdernamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the name of the cardholder.                                                                                             |
| [setBin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setbinstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                             | Sets the Bank Identification Number (BIN), which is the first 6 to 8 digits of the card number.                              |
| [setBrand](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setbrandstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                         | Sets the card brand.                                                                                                         |
| [setDpanLast4](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setdpanlast4string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                 | Sets the last 4 digits of the Device PAN (DPAN) for tokenized wallet payments.                                               |
| [setExpirationMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setexpirationmonthnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))     | Sets the card expiration month (1-12).                                                                                       |
| [setExpirationYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setexpirationyearnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))       | Sets the card expiration year as a 4-digit integer, such as `2028`.                                                          |
| [setFundingType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setfundingtypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))             | Sets the card funding type.                                                                                                  |
| [setIssuingCountry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setissuingcountrystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))       | Sets the ISO-3166-1 alpha-2 country code of the card issuing bank.                                                           |
| [setLast4](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setlast4string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                         | Sets the last 4 digits of the card number.                                                                                   |
| [setToken](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#settokenstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                         | Sets the reference token.                                                                                                    |
| [setTokenType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#settokentypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                 | Sets the type of token backing the reference token.                                                                          |
| [setWalletType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#setwallettypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))               | Sets the type of wallet used to make the card payment.                                                                       |

### Methods inherited from class SalesforcePaymentDetails

[getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#gettype)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### BRAND_AMEX

- BRAND_AMEX: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "amex"
  - : Card brand constant: American Express.


---

### BRAND_DINERS

- BRAND_DINERS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "diners"
  - : Card brand constant: Diners Club.


---

### BRAND_DISCOVER

- BRAND_DISCOVER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "discover"
  - : Card brand constant: Discover.


---

### BRAND_JCB

- BRAND_JCB: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "jcb"
  - : Card brand constant: JCB.


---

### BRAND_MASTERCARD

- BRAND_MASTERCARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "mastercard"
  - : Card brand constant: Mastercard.


---

### BRAND_UNIONPAY

- BRAND_UNIONPAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "unionpay"
  - : Card brand constant: UnionPay.


---

### BRAND_UNKNOWN

- BRAND_UNKNOWN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "unknown"
  - : Card brand constant: unknown or unrecognized brand.


---

### BRAND_VISA

- BRAND_VISA: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "visa"
  - : Card brand constant: Visa.


---

### FUNDING_TYPE_CREDIT

- FUNDING_TYPE_CREDIT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CREDIT"
  - : Card funding type constant: credit card.


---

### FUNDING_TYPE_DEBIT

- FUNDING_TYPE_DEBIT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DEBIT"
  - : Card funding type constant: debit card.


---

### FUNDING_TYPE_PREPAID

- FUNDING_TYPE_PREPAID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PREPAID"
  - : Card funding type constant: prepaid card.


---

### TOKEN_TYPE_GATEWAY

- TOKEN_TYPE_GATEWAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GATEWAY"
  - : Token type constant: gateway token.


---

### TOKEN_TYPE_NETWORK

- TOKEN_TYPE_NETWORK: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NETWORK"
  - : Token type constant: network token.


---

### WALLET_TYPE_APPLE_PAY

- WALLET_TYPE_APPLE_PAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "apple_pay"
  - : Wallet type constant: Apple Pay.


---

### WALLET_TYPE_GOOGLE_PAY

- WALLET_TYPE_GOOGLE_PAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "google_pay"
  - : Wallet type constant: Google Pay.


---

## Property Details

### accountHolderName
- accountHolderName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the cardholder, or `null` if not known.


---

### bin
- bin: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Bank Identification Number (BIN), which is the first 6 to 8 digits of the card number, or
      `null` if not known. This is _not_ the full card number (PAN).



---

### brand
- brand: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the card brand, or `null` if not known.

    **See Also:**
    - [BRAND_AMEX](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_amex)
    - [BRAND_DINERS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_diners)
    - [BRAND_DISCOVER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_discover)
    - [BRAND_JCB](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_jcb)
    - [BRAND_MASTERCARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_mastercard)
    - [BRAND_UNIONPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_unionpay)
    - [BRAND_VISA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_visa)
    - [BRAND_UNKNOWN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_unknown)


---

### dpanLast4
- dpanLast4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the last 4 digits of the Device PAN (DPAN) for tokenized wallet payments, or `null` if not
      applicable or not known. The DPAN is a device-specific token card number used by wallets such as Apple Pay and
      Google Pay. It is distinct from the funding card's actual card number (PAN). The DPAN is a separate number that
      identifies the tokenized representation on the device.



---

### expirationMonth
- expirationMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the card expiration month (1-12), or `null` if not known.


---

### expirationYear
- expirationYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the card expiration year as a 4-digit integer, such as `2028`, or `null` if not
      known.



---

### fundingType
- fundingType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the card funding type, or `null` if not known.

    **See Also:**
    - [FUNDING_TYPE_CREDIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_credit)
    - [FUNDING_TYPE_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_debit)
    - [FUNDING_TYPE_PREPAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_prepaid)


---

### issuingCountry
- issuingCountry: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ISO-3166-1 alpha-2 country code of the card issuing bank, or `null` if not known.


---

### last4
- last4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the last 4 digits of the card number, or `null` if not known.


---

### token
- token: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the reference token, or `null` if not known. This is _not_ the card number (PAN). It is an
      opaque identifier referencing the card.



---

### tokenType
- tokenType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of token backing the reference token, or `null` if not known.

    **See Also:**
    - [TOKEN_TYPE_NETWORK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#token_type_network)
    - [TOKEN_TYPE_GATEWAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#token_type_gateway)


---

### walletType
- walletType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of wallet used to make the card payment, or `null` if no wallet was used.

    **See Also:**
    - [WALLET_TYPE_APPLE_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#wallet_type_apple_pay)
    - [WALLET_TYPE_GOOGLE_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#wallet_type_google_pay)


---

## Constructor Details

### SalesforceCardPaymentDetails()
- SalesforceCardPaymentDetails()
  - : Constructs an empty card payment details object.


---

## Method Details

### getAccountHolderName()
- getAccountHolderName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the cardholder, or `null` if not known.

    **Returns:**
    - cardholder name


---

### getBin()
- getBin(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Bank Identification Number (BIN), which is the first 6 to 8 digits of the card number, or
      `null` if not known. This is _not_ the full card number (PAN).


    **Returns:**
    - BIN (first 6-8 digits of the card number)


---

### getBrand()
- getBrand(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the card brand, or `null` if not known.

    **Returns:**
    - card brand

    **See Also:**
    - [BRAND_AMEX](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_amex)
    - [BRAND_DINERS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_diners)
    - [BRAND_DISCOVER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_discover)
    - [BRAND_JCB](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_jcb)
    - [BRAND_MASTERCARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_mastercard)
    - [BRAND_UNIONPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_unionpay)
    - [BRAND_VISA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_visa)
    - [BRAND_UNKNOWN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_unknown)


---

### getDpanLast4()
- getDpanLast4(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the last 4 digits of the Device PAN (DPAN) for tokenized wallet payments, or `null` if not
      applicable or not known. The DPAN is a device-specific token card number used by wallets such as Apple Pay and
      Google Pay. It is distinct from the funding card's actual card number (PAN). The DPAN is a separate number that
      identifies the tokenized representation on the device.


    **Returns:**
    - last 4 digits of the device PAN for tokenized wallet payments


---

### getExpirationMonth()
- getExpirationMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the card expiration month (1-12), or `null` if not known.

    **Returns:**
    - card expiration month (1-12)


---

### getExpirationYear()
- getExpirationYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the card expiration year as a 4-digit integer, such as `2028`, or `null` if not
      known.


    **Returns:**
    - card expiration year (4-digit)


---

### getFundingType()
- getFundingType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the card funding type, or `null` if not known.

    **Returns:**
    - card funding type

    **See Also:**
    - [FUNDING_TYPE_CREDIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_credit)
    - [FUNDING_TYPE_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_debit)
    - [FUNDING_TYPE_PREPAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_prepaid)


---

### getIssuingCountry()
- getIssuingCountry(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ISO-3166-1 alpha-2 country code of the card issuing bank, or `null` if not known.

    **Returns:**
    - issuing country code, such as `"US"`


---

### getLast4()
- getLast4(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the last 4 digits of the card number, or `null` if not known.

    **Returns:**
    - last 4 digits of the card number


---

### getToken()
- getToken(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the reference token, or `null` if not known. This is _not_ the card number (PAN). It is an
      opaque identifier referencing the card.


    **Returns:**
    - reference token


---

### getTokenType()
- getTokenType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of token backing the reference token, or `null` if not known.

    **Returns:**
    - token type

    **See Also:**
    - [TOKEN_TYPE_NETWORK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#token_type_network)
    - [TOKEN_TYPE_GATEWAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#token_type_gateway)


---

### getWalletType()
- getWalletType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of wallet used to make the card payment, or `null` if no wallet was used.

    **Returns:**
    - wallet type, or `null` if no wallet was used

    **See Also:**
    - [WALLET_TYPE_APPLE_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#wallet_type_apple_pay)
    - [WALLET_TYPE_GOOGLE_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#wallet_type_google_pay)


---

### setAccountHolderName(String)
- setAccountHolderName(accountHolderName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the name of the cardholder.

    **Parameters:**
    - accountHolderName - cardholder name


---

### setBin(String)
- setBin(bin: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Bank Identification Number (BIN), which is the first 6 to 8 digits of the card number. Do not set the
      full card number (PAN).


    **Parameters:**
    - bin - BIN (first 6-8 digits of the card number)


---

### setBrand(String)
- setBrand(brand: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the card brand.

    **Parameters:**
    - brand - card brand

    **See Also:**
    - [BRAND_AMEX](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_amex)
    - [BRAND_DINERS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_diners)
    - [BRAND_DISCOVER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_discover)
    - [BRAND_JCB](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_jcb)
    - [BRAND_MASTERCARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_mastercard)
    - [BRAND_UNIONPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_unionpay)
    - [BRAND_VISA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_visa)
    - [BRAND_UNKNOWN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#brand_unknown)


---

### setDpanLast4(String)
- setDpanLast4(dpanLast4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the last 4 digits of the Device PAN (DPAN) for tokenized wallet payments. Do not set the card number (PAN).
      The DPAN is a separate number that identifies the tokenized representation on the device.


    **Parameters:**
    - dpanLast4 - last 4 digits of the device PAN for tokenized wallet payments


---

### setExpirationMonth(Number)
- setExpirationMonth(expirationMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the card expiration month (1-12).

    **Parameters:**
    - expirationMonth - card expiration month (1-12)


---

### setExpirationYear(Number)
- setExpirationYear(expirationYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the card expiration year as a 4-digit integer, such as `2028`.

    **Parameters:**
    - expirationYear - card expiration year (4-digit)


---

### setFundingType(String)
- setFundingType(fundingType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the card funding type.

    **Parameters:**
    - fundingType - card funding type

    **See Also:**
    - [FUNDING_TYPE_CREDIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_credit)
    - [FUNDING_TYPE_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_debit)
    - [FUNDING_TYPE_PREPAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#funding_type_prepaid)


---

### setIssuingCountry(String)
- setIssuingCountry(issuingCountry: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the ISO-3166-1 alpha-2 country code of the card issuing bank.

    **Parameters:**
    - issuingCountry - issuing country code, such as `"US"`


---

### setLast4(String)
- setLast4(last4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the last 4 digits of the card number.

    **Parameters:**
    - last4 - last 4 digits of the card number


---

### setToken(String)
- setToken(token: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the reference token. Do not set the card number (PAN). This is an opaque identifier referencing the card.

    **Parameters:**
    - token - reference token


---

### setTokenType(String)
- setTokenType(tokenType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the type of token backing the reference token.

    **Parameters:**
    - tokenType - token type

    **See Also:**
    - [TOKEN_TYPE_NETWORK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#token_type_network)
    - [TOKEN_TYPE_GATEWAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#token_type_gateway)


---

### setWalletType(String)
- setWalletType(walletType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the type of wallet used to make the card payment.

    **Parameters:**
    - walletType - wallet type

    **See Also:**
    - [WALLET_TYPE_APPLE_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#wallet_type_apple_pay)
    - [WALLET_TYPE_GOOGLE_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md#wallet_type_google_pay)


---


