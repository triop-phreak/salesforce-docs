---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 511c3a42ad1ec0235476210abef28cb9d364e80644f6128bbf6c98663a463e74
title: PaymentTransaction Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/paymenttransaction/apex-class-richmessaging-paymenttransaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-paymenttransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f929d3cd06a7e20c47b81d272babc048222349978d1edebf7b59292307f734d
products:
  - Salesforce Platform
---

# PaymentTransaction Class

Represents a payment transaction.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[PaymentTransaction Properties](#paymenttransaction-properties)**  


## PaymentTransaction Properties

The following are properties for `PaymentTransaction`.

-   **[transactionId](#transactionid)**  


    The unique identifier of the transaction.

-   **[transactionType](#transactiontype)**  


    The type of the transaction.

-   **[status](#status)**  


    The status of the transaction.

-   **[amount](#amount)**  


    The amount of the transaction.

-   **[gatewayReference](#gatewayreference)**  


    The reference identifier from the payment gateway.

-   **[timestamp](#timestamp)**  


    The date and time when the transaction occurred.

-   **[refunds](#refunds)**  


    The list of refunds associated with the transaction.


### `transactionId`

The unique identifier of the transaction.

#### Signature

`public String transactionId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `transactionType`

The type of the transaction.

#### Signature

`public RichMessaging.PaymentTransactionType transactionType {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentTransactionType](https://developer.salesforce.com/docs/platform/apex-ref/references/paymenttransactiontype/apex-enum-richmessaging-paymenttransactiontype.md)

### `status`

The status of the transaction.

#### Signature

`public RichMessaging.PaymentTransactionStatus status {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentTransactionStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/paymenttransactionstatus/apex-enum-richmessaging-paymenttransactionstatus.md)

### `amount`

The amount of the transaction.

#### Signature

`public RichMessaging.CurrencyAmount amount {get; set;}`



#### Property Value

Type: [RichMessaging.CurrencyAmount](https://developer.salesforce.com/docs/platform/apex-ref/references/currencyamount/apex-class-richmessaging-currencyamount.md#currencyamount-class)

### `gatewayReference`

The reference identifier from the payment gateway.

#### Signature

`public String gatewayReference {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `timestamp`

The date and time when the transaction occurred.

#### Signature

`public Datetime timestamp {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `refunds`

The list of refunds associated with the transaction.

#### Signature

`public List<RichMessaging.Refund> refunds {get; set;}`



#### Property Value

Type: List\<[RichMessaging.Refund](https://developer.salesforce.com/docs/platform/apex-ref/references/refund/apex-class-richmessaging-refund.md#refund-class)>

