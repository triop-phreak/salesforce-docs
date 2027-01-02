---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98e6e629784d52e96081341366685641ab92314f5ddaa7f900d3bc178ad41ef1
title: ProcessPaymentStatusRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/processpaymentstatusrequest/apex-class-richmessaging-processpaymentstatusrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-processpaymentstatusrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf748c190f3bce5dc4203711f04819cb064475b4ddea35043691e0eda25e90d8
products:
  - Salesforce Platform
---

# ProcessPaymentStatusRequest Class

Represents a request to process a payment status update.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[ProcessPaymentStatusRequest Properties](#processpaymentstatusrequest-properties)**  


## ProcessPaymentStatusRequest Properties

The following are properties for `ProcessPaymentStatusRequest`.

-   **[paymentMethod](#paymentmethod)**  


    The payment method used in the transaction.

-   **[orderId](#orderid)**  


    The order ID associated with the payment.

-   **[amount](#amount)**  


    The amount of the payment transaction.

-   **[transactionType](#transactiontype)**  


    The type of payment transaction.

-   **[transactionStatus](#transactionstatus)**  


    The status of the payment transaction.

-   **[transactionId](#transactionid)**  


    The unique identifier of the payment transaction.

-   **[paymentTransaction](#paymenttransaction)**  


    The payment transaction details.

-   **[error](#error)**  


    The error information for a failed payment transaction.


### `paymentMethod`

The payment method used in the transaction.

#### Signature

`public RichMessaging.PaymentMethod paymentMethod {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentMethod](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethod/apex-class-richmessaging-paymentmethod.md#paymentmethod-class)

### `orderId`

The order ID associated with the payment.

#### Signature

`public String orderId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `amount`

The amount of the payment transaction.

#### Signature

`public RichMessaging.CurrencyAmount amount {get; set;}`



#### Property Value

Type: [RichMessaging.CurrencyAmount](https://developer.salesforce.com/docs/platform/apex-ref/references/currencyamount/apex-class-richmessaging-currencyamount.md#currencyamount-class)

### `transactionType`

The type of payment transaction.

#### Signature

`public RichMessaging.PaymentTransactionType transactionType {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentTransactionType](https://developer.salesforce.com/docs/platform/apex-ref/references/paymenttransactiontype/apex-enum-richmessaging-paymenttransactiontype.md)

### `transactionStatus`

The status of the payment transaction.

#### Signature

`public RichMessaging.PaymentTransactionStatus transactionStatus {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentTransactionStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/paymenttransactionstatus/apex-enum-richmessaging-paymenttransactionstatus.md)

### `transactionId`

The unique identifier of the payment transaction.

#### Signature

`public String transactionId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `paymentTransaction`

The payment transaction details.

#### Signature

`public RichMessaging.PaymentTransaction paymentTransaction {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentTransaction](https://developer.salesforce.com/docs/platform/apex-ref/references/paymenttransaction/apex-class-richmessaging-paymenttransaction.md#paymenttransaction-class)

### `error`

The error information for a failed payment transaction.

#### Signature

`public RichMessaging.PaymentError error {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentError](https://developer.salesforce.com/docs/platform/apex-ref/references/paymenterror/apex-class-richmessaging-paymenterror.md#paymenterror-class)

