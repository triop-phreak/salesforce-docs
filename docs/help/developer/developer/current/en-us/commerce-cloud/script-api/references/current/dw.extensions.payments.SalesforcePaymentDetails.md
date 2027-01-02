---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75abd0ba61164365ff93aa109eae65cb4d274c6e28f569debd51e4e92d8bbc83
title: Class SalesforcePaymentDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforcePaymentDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7251c03301712fb497aa1368a90331698e2761af5946b94799a4eff7b959349a
products:
  - B2C Commerce
---

# Class SalesforcePaymentDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)



Base class details to a payment.




Payment details are differentiated by their type. Some payment types like [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_card)
contain additional details like the card brand, or the last 4 digits of the card number. Details for those payment
types are represented by a type-specific subclass of this class. Other payment types have no additional information
so their details are represented by an object of this base type.




Payment details contain information about the method and credentials for a payment before any attempt to authorize or
capture a payment amount. Some of that information may be relevant to the payer and is appropriate to present on an
order confirmation or order history page, as well as in an order confirmation email. Other information may only be
important for auditing or fraud check purposes and need not be presented to the payer.



## All Known Subclasses
[GiftCardPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.GiftCardPaymentDetails.md), [SalesforceAffirmPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAffirmPaymentDetails.md), [SalesforceAlipayPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAlipayPaymentDetails.md), [SalesforceAtomePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAtomePaymentDetails.md), [SalesforceBancontactPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceBancontactPaymentDetails.md), [SalesforceCardPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardPaymentDetails.md), [SalesforceEpsPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceEpsPaymentDetails.md), [SalesforceIdealPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceIdealPaymentDetails.md), [SalesforceKakaoPayPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceKakaoPayPaymentDetails.md), [SalesforceKlarnaPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceKlarnaPaymentDetails.md), [SalesforceMobilePayPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceMobilePayPaymentDetails.md), [SalesforceNaverPayPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceNaverPayPaymentDetails.md), [SalesforcePayPalPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalPaymentDetails.md), [SalesforceScalapayPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceScalapayPaymentDetails.md), [SalesforceSepaDebitPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceSepaDebitPaymentDetails.md), [SalesforceVenmoPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceVenmoPaymentDetails.md)
## Constant Summary

| Constant                                                                                              | Description                                                      |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [TYPE_AFFIRM](#type_affirm): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "affirm"                                  | Represents the Affirm payment method.                            |
| [TYPE_AFTERPAY_CLEARPAY](#type_afterpay_clearpay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "afterpay_clearpay" | Represents the Afterpay Clearpay payment method.                 |
| [TYPE_ALIPAY](#type_alipay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "alipay"                                  | Represents the Alipay payment method.                            |
| [TYPE_ALMA](#type_alma): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "alma"                                        | Represents the Alma payment method.                              |
| [TYPE_AMAZON_PAY](#type_amazon_pay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "amazon_pay"                      | Represents the Amazon Pay payment method.                        |
| [TYPE_ATOME](#type_atome): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "atome"                                     | Represents the Atome payment method.                             |
| [TYPE_BANCONTACT](#type_bancontact): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bancontact"                      | Represents the Bancontact payment method.                        |
| [TYPE_CARD](#type_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "card"                                        | Represents a credit card type of payment method.                 |
| [TYPE_EPS](#type_eps): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "eps"                                           | Represents the EPS (Electronic Payment Standard) payment method. |
| [TYPE_GIFT_CARD](#type_gift_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "gift_card"                         | Represents a gift card type of payment method.                   |
| [TYPE_IDEAL](#type_ideal): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ideal"                                     | Represents the iDEAL payment method.                             |
| [TYPE_KAKAO_PAY](#type_kakao_pay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "kakaopay"                          | Represents the KakaoPay payment method.                          |
| [TYPE_KLARNA](#type_klarna): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "klarna"                                  | Represents the Klarna payment method.                            |
| [TYPE_MOBILEPAY](#type_mobilepay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "mobilepay"                         | Represents the MobilePay payment method.                         |
| [TYPE_NAVER_PAY](#type_naver_pay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "naverpay"                          | Represents the NaverPay payment method.                          |
| [TYPE_PAYPAL](#type_paypal): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "paypal"                                  | Represents the PayPal payment method.                            |
| [TYPE_SCALAPAY](#type_scalapay): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "scalapay"                            | Represents the Scalapay payment method.                          |
| [TYPE_SEPA_DEBIT](#type_sepa_debit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sepa_debit"                      | Represents the SEPA Debit payment method.                        |
| [TYPE_TWINT](#type_twint): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "twint"                                     | Represents the TWINT payment method.                             |
| [TYPE_VENMO](#type_venmo): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "venmo"                                     | Represents the Venmo payment method.                             |

## Property Summary

| Property                                                  | Description               |
| --------------------------------------------------------- | ------------------------- |
| [type](#type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the payment type. |

## Constructor Summary

| Constructor                                                                               | Description                                                           |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| [SalesforcePaymentDetails](#salesforcepaymentdetailsstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a new payment details instance for the given payment type. |

## Method Summary

| Method                                                                  | Description               |
| ----------------------------------------------------------------------- | ------------------------- |
| [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#gettype)() | Returns the payment type. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### TYPE_AFFIRM

- TYPE_AFFIRM: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "affirm"
  - : Represents the Affirm payment method.


---

### TYPE_AFTERPAY_CLEARPAY

- TYPE_AFTERPAY_CLEARPAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "afterpay_clearpay"
  - : Represents the Afterpay Clearpay payment method.


---

### TYPE_ALIPAY

- TYPE_ALIPAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "alipay"
  - : Represents the Alipay payment method.


---

### TYPE_ALMA

- TYPE_ALMA: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "alma"
  - : Represents the Alma payment method.


---

### TYPE_AMAZON_PAY

- TYPE_AMAZON_PAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "amazon_pay"
  - : Represents the Amazon Pay payment method.


---

### TYPE_ATOME

- TYPE_ATOME: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "atome"
  - : Represents the Atome payment method.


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

### TYPE_GIFT_CARD

- TYPE_GIFT_CARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "gift_card"
  - : Represents a gift card type of payment method.


---

### TYPE_IDEAL

- TYPE_IDEAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ideal"
  - : Represents the iDEAL payment method.


---

### TYPE_KAKAO_PAY

- TYPE_KAKAO_PAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "kakaopay"
  - : Represents the KakaoPay payment method.


---

### TYPE_KLARNA

- TYPE_KLARNA: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "klarna"
  - : Represents the Klarna payment method.


---

### TYPE_MOBILEPAY

- TYPE_MOBILEPAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "mobilepay"
  - : Represents the MobilePay payment method.


---

### TYPE_NAVER_PAY

- TYPE_NAVER_PAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "naverpay"
  - : Represents the NaverPay payment method.


---

### TYPE_PAYPAL

- TYPE_PAYPAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "paypal"
  - : Represents the PayPal payment method.


---

### TYPE_SCALAPAY

- TYPE_SCALAPAY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "scalapay"
  - : Represents the Scalapay payment method.


---

### TYPE_SEPA_DEBIT

- TYPE_SEPA_DEBIT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sepa_debit"
  - : Represents the SEPA Debit payment method.


---

### TYPE_TWINT

- TYPE_TWINT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "twint"
  - : Represents the TWINT payment method.


---

### TYPE_VENMO

- TYPE_VENMO: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "venmo"
  - : Represents the Venmo payment method.


---

## Property Details

### type
- type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the payment type.

    **See Also:**
    - [TYPE_AFFIRM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_affirm)
    - [TYPE_ATOME](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_atome)
    - [TYPE_SCALAPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_scalapay)
    - [TYPE_ALMA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_alma)
    - [TYPE_NAVER_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_naver_pay)
    - [TYPE_KAKAO_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_kakao_pay)
    - [TYPE_MOBILEPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_mobilepay)
    - [TYPE_AFTERPAY_CLEARPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_afterpay_clearpay)
    - [TYPE_ALIPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_alipay)
    - [TYPE_AMAZON_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_amazon_pay)
    - [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_bancontact)
    - [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_card)
    - [TYPE_GIFT_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_gift_card)
    - [TYPE_EPS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_eps)
    - [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_ideal)
    - [TYPE_KLARNA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_klarna)
    - [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_sepa_debit)
    - [TYPE_TWINT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_twint)
    - [TYPE_PAYPAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_paypal)
    - [TYPE_VENMO](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_venmo)


---

## Constructor Details

### SalesforcePaymentDetails(String)
- SalesforcePaymentDetails(type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs a new payment details instance for the given payment type.

    **Parameters:**
    - type - the payment type, must not be null


---

## Method Details

### getType()
- getType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the payment type.

    **Returns:**
    - payment type

    **See Also:**
    - [TYPE_AFFIRM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_affirm)
    - [TYPE_ATOME](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_atome)
    - [TYPE_SCALAPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_scalapay)
    - [TYPE_ALMA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_alma)
    - [TYPE_NAVER_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_naver_pay)
    - [TYPE_KAKAO_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_kakao_pay)
    - [TYPE_MOBILEPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_mobilepay)
    - [TYPE_AFTERPAY_CLEARPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_afterpay_clearpay)
    - [TYPE_ALIPAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_alipay)
    - [TYPE_AMAZON_PAY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_amazon_pay)
    - [TYPE_BANCONTACT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_bancontact)
    - [TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_card)
    - [TYPE_GIFT_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_gift_card)
    - [TYPE_EPS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_eps)
    - [TYPE_IDEAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_ideal)
    - [TYPE_KLARNA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_klarna)
    - [TYPE_SEPA_DEBIT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_sepa_debit)
    - [TYPE_TWINT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_twint)
    - [TYPE_PAYPAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_paypal)
    - [TYPE_VENMO](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md#type_venmo)


---


