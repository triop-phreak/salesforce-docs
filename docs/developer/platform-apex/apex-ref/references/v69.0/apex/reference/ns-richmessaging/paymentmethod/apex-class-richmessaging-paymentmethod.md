---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11757f11088f2fd6ec585a3c15cf6bde6f5d3aad7b95a418180dd28924710c01
title: PaymentMethod Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/paymentmethod/apex-class-richmessaging-paymentmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-paymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 119ab01120c3a4db5173b9814d16570b07be96394d7d71c3d3d4eb719c1758e2
products:
  - Salesforce Platform
---

# PaymentMethod Class

Represents a payment method.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[PaymentMethod Constructors](#paymentmethod-constructors)**  

-   **[PaymentMethod Properties](#paymentmethod-properties)**  


## PaymentMethod Constructors

The following are constructors for `PaymentMethod`.

-   **[PaymentMethod(network, paymentType, displayName)](#paymentmethodnetwork-paymenttype-displayname)**  


    Creates a new instance of the `RichMessaging.PaymentMethod` class.


### `PaymentMethod(network, paymentType, displayName)`

Creates a new instance of the `RichMessaging.PaymentMethod` class.

#### Signature

`public PaymentMethod(String network, String paymentType, String displayName)`



#### Parameters

-   **_network_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The network associated with the payment method.
-   **_paymentType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The payment type of the payment method.
-   **_displayName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The display name of the payment method.

## PaymentMethod Properties

The following are properties for `PaymentMethod`.

-   **[displayName](#displayname)**  


    The display name of the payment method.

-   **[network](#network)**  


    The network associated with the payment method.

-   **[paymentType](#paymenttype)**  


    The payment type of the payment method.


### `displayName`

The display name of the payment method.

#### Signature

`public String displayName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `network`

The network associated with the payment method.

#### Signature

`public String network {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `paymentType`

The payment type of the payment method.

#### Signature

`public String paymentType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

