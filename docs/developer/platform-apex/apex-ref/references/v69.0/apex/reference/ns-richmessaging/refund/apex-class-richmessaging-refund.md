---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b9d1a405d6032327ac99cbb6fe9a45eaea3fc5f46daebb3219889f7b53fb73a
title: Refund Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/refund/apex-class-richmessaging-refund.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-refund.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ad33ef6029a6bb8f31bc29b3d5f697d7d48cd1590069fa1a0af616407bc193d
products:
  - Salesforce Platform
---

# Refund Class

Represents a refund for a payment transaction.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[Refund Properties](#refund-properties)**  


## Refund Properties

The following are properties for `Refund`.

-   **[refundId](#refundid)**  


    The unique identifier of the refund.

-   **[amount](#amount)**  


    The amount of the refund.

-   **[status](#status)**  


    The status of the refund.

-   **[reason](#reason)**  


    The reason for the refund.

-   **[timestamp](#timestamp)**  


    The date and time when the refund was processed.

-   **[gatewayReference](#gatewayreference)**  


    The reference identifier from the payment gateway for the refund.


### `refundId`

The unique identifier of the refund.

#### Signature

`public String refundId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `amount`

The amount of the refund.

#### Signature

`public RichMessaging.CurrencyAmount amount {get; set;}`



#### Property Value

Type: [RichMessaging.CurrencyAmount](https://developer.salesforce.com/docs/platform/apex-ref/references/currencyamount/apex-class-richmessaging-currencyamount.md#currencyamount-class)

### `status`

The status of the refund.

#### Signature

`public RichMessaging.PaymentTransactionStatus status {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentTransactionStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/paymenttransactionstatus/apex-enum-richmessaging-paymenttransactionstatus.md)

### `reason`

The reason for the refund.

#### Signature

`public String reason {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `timestamp`

The date and time when the refund was processed.

#### Signature

`public Datetime timestamp {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `gatewayReference`

The reference identifier from the payment gateway for the refund.

#### Signature

`public String gatewayReference {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

