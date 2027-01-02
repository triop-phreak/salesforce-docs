---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f29cfcf888b04131fe948fbfbbb81a7aa65cac2842d042513cd18e63c55c593
title: ProcessPaymentRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/processpaymentrequest/apex-class-richmessaging-processpaymentrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-processpaymentrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 531442aaac459682f431f18a559ba507a325a46824e9475b7deac20acde9a2fc
products:
  - Salesforce Platform
---

# ProcessPaymentRequest Class

Represents a request to process a payment.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[ProcessPaymentRequest Constructors](#processpaymentrequest-constructors)**  

-   **[ProcessPaymentRequest Properties](#processpaymentrequest-properties)**  


## ProcessPaymentRequest Constructors

The following are constructors for `ProcessPaymentRequest`.

-   **[ProcessPaymentRequest(transactionIdentifier, paymentData, billingContact, shippingContact, paymentMethod, shippingMethod, contextRecordId)](#processpaymentrequesttransactionidentifier-paymentdata-billingcontact-shippingcontact-paymentmethod-shippingmethod-contextrecordid)**  


    Creates a new instance of the `RichMessaging.ProcessPaymentRequest` class.


### `ProcessPaymentRequest(transactionIdentifier, paymentData, billingContact, shippingContact, paymentMethod, shippingMethod, contextRecordId)`

Creates a new instance of the `RichMessaging.ProcessPaymentRequest` class.

#### Signature

`public ProcessPaymentRequest(String transactionIdentifier, String paymentData, RichMessaging.AddressableContact billingContact, RichMessaging.AddressableContact shippingContact, RichMessaging.PaymentMethod paymentMethod, RichMessaging.ShippingMethod shippingMethod, String contextRecordId)`



#### Parameters

-   **_transactionIdentifier_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The transaction identifier associated with the payment request.
-   **_paymentData_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The encrypted payment data for the payment request.
-   **_billingContact_**: Type: [RichMessaging.AddressableContact](https://developer.salesforce.com/docs/platform/apex-ref/references/addressablecontact/apex-class-richmessaging-addressablecontact.md#addressablecontact-class) The billing contact information for the payment request.
-   **_shippingContact_**: Type: [RichMessaging.AddressableContact](https://developer.salesforce.com/docs/platform/apex-ref/references/addressablecontact/apex-class-richmessaging-addressablecontact.md#addressablecontact-class) The shipping contact information for the payment request.
-   **_paymentMethod_**: Type: [RichMessaging.PaymentMethod](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethod/apex-class-richmessaging-paymentmethod.md#paymentmethod-class) The payment method for the payment request.
-   **_shippingMethod_**: Type: [RichMessaging.ShippingMethod](https://developer.salesforce.com/docs/platform/apex-ref/references/shippingmethod/apex-class-richmessaging-shippingmethod.md#shippingmethod-class) The shipping method for the payment request.
-   **_contextRecordId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The context record ID associated with the payment request.

## ProcessPaymentRequest Properties

The following are properties for `ProcessPaymentRequest`.

-   **[billingContact](#billingcontact)**  


    The billing contact information for the payment request.

-   **[contextRecordId](#contextrecordid)**  


    The context record ID associated with the payment request.

-   **[paymentData](#paymentdata)**  


    The encrypted payment data for the payment request.

-   **[paymentMethod](#paymentmethod)**  


    The payment method for the payment request.

-   **[shippingContact](#shippingcontact)**  


    The shipping contact information for the payment request.

-   **[shippingMethod](#shippingmethod)**  


    The shipping method for the payment request.

-   **[transactionIdentifier](#transactionidentifier)**  


    The transaction identifier associated with the payment request.


### `billingContact`

The billing contact information for the payment request.

#### Signature

`public RichMessaging.AddressableContact billingContact {get; set;}`



#### Property Value

Type: [RichMessaging.AddressableContact](https://developer.salesforce.com/docs/platform/apex-ref/references/addressablecontact/apex-class-richmessaging-addressablecontact.md#addressablecontact-class)

### `contextRecordId`

The context record ID associated with the payment request.

#### Signature

`public String contextRecordId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `paymentData`

The encrypted payment data for the payment request.

#### Signature

`public String paymentData {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `paymentMethod`

The payment method for the payment request.

#### Signature

`public RichMessaging.PaymentMethod paymentMethod {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentMethod](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethod/apex-class-richmessaging-paymentmethod.md#paymentmethod-class)

### `shippingContact`

The shipping contact information for the payment request.

#### Signature

`public RichMessaging.AddressableContact shippingContact {get; set;}`



#### Property Value

Type: [RichMessaging.AddressableContact](https://developer.salesforce.com/docs/platform/apex-ref/references/addressablecontact/apex-class-richmessaging-addressablecontact.md#addressablecontact-class)

### `shippingMethod`

The shipping method for the payment request.

#### Signature

`public RichMessaging.ShippingMethod shippingMethod {get; set;}`



#### Property Value

Type: [RichMessaging.ShippingMethod](https://developer.salesforce.com/docs/platform/apex-ref/references/shippingmethod/apex-class-richmessaging-shippingmethod.md#shippingmethod-class)

### `transactionIdentifier`

The transaction identifier associated with the payment request.

#### Signature

`public String transactionIdentifier {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

