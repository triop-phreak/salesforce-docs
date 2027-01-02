---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2ff13cd53365afc5b8ecf0d5ea8c5719f0e85065c8f78d91f14828e78792ba0
title: PaymentInitiationGateway Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/paymentinitiationgateway/apex-class-richmessaging-paymentinitiationgateway.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-paymentinitiationgateway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 241d6341162599744511c4eb3a7885f5cc433e43963c8d7e3e6c73a362a9125d
products:
  - Salesforce Platform
---

# PaymentInitiationGateway Class

Represents gateway-specific payment initiation details.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[PaymentInitiationGateway Properties](#paymentinitiationgateway-properties)**  


## PaymentInitiationGateway Properties

The following are properties for `PaymentInitiationGateway`.

-   **[orderId](#orderid)**  


    The order ID associated with the gateway payment initiation.

-   **[orderIdValue](#orderidvalue)**  


    The order ID variable for the gateway payment initiation.

-   **[currency](#currency)**  


    The currency of the gateway payment.

-   **[currencyValue](#currencyvalue)**  


    The currency variable of the gateway payment.

-   **[amount](#amount)**  


    The amount of the gateway payment.

-   **[amountValue](#amountvalue)**  


    The amount variable of the gateway payment.

-   **[gatewayProperties](#gatewayproperties)**  


    The gateway-specific properties for the payment.

-   **[gatewayPropertiesValue](#gatewaypropertiesvalue)**  


    The gateway properties variable for the payment.

-   **[signature](#signature)**  


    The cryptographic signature of the gateway payment request.

-   **[signatureValue](#signaturevalue)**  


    The signature variable of the gateway payment request.

-   **[metadata](#metadata)**  


    Additional metadata for the gateway payment.

-   **[metadataValue](#metadatavalue)**  


    The metadata variable for the gateway payment.


### `orderId`

The order ID associated with the gateway payment initiation.

#### Signature

`public String orderId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `orderIdValue`

The order ID variable for the gateway payment initiation.

#### Signature

`public String orderIdValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `currency`

The currency of the gateway payment.

#### Signature

`public String currency {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `currencyValue`

The currency variable of the gateway payment.

#### Signature

`public String currencyValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `amount`

The amount of the gateway payment.

#### Signature

`public Double amount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `amountValue`

The amount variable of the gateway payment.

#### Signature

`public Double amountValue {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `gatewayProperties`

The gateway-specific properties for the payment.

#### Signature

`public RichMessaging.PaymentGatewayProperties gatewayProperties {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentGatewayProperties](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentgatewayproperties/apex-class-richmessaging-paymentgatewayproperties.md#paymentgatewayproperties-class)

### `gatewayPropertiesValue`

The gateway properties variable for the payment.

#### Signature

`public RichMessaging.PaymentGatewayProperties gatewayPropertiesValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentGatewayProperties](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentgatewayproperties/apex-class-richmessaging-paymentgatewayproperties.md#paymentgatewayproperties-class)

### `signature`

The cryptographic signature of the gateway payment request.

#### Signature

`public String signature {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `signatureValue`

The signature variable of the gateway payment request.

#### Signature

`public String signatureValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `metadata`

Additional metadata for the gateway payment.

#### Signature

`public Map<String, String> metadata {get; set;}`



#### Property Value

Type: Map\<String, String>

### `metadataValue`

The metadata variable for the gateway payment.

#### Signature

`public Map<String, String> metadataValue {get; set;}`



#### Property Value

Type: Map\<String, String>

