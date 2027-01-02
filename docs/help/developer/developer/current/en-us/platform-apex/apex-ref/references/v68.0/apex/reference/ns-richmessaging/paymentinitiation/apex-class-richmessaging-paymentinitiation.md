---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 042875261af3d27a227742f59f9a89d5a8ba88a08f1723b98b9e1b883b6f6fa6
title: PaymentInitiation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/paymentinitiation/apex-class-richmessaging-paymentinitiation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-paymentinitiation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f66e14e5242e78c79202edac08670a6e4be0ec0e60b963035d11b71897f7e7d
products:
  - Salesforce Platform
---

# PaymentInitiation Class

Represents the payment initiation information for an order.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[PaymentInitiation Properties](#paymentinitiation-properties)**  


## PaymentInitiation Properties

The following are properties for `PaymentInitiation`.

-   **[initiationMode](#initiationmode)**  


    The mode used to initiate the payment.

-   **[initiationModeValue](#initiationmodevalue)**  


    The initiation mode variable for the payment.

-   **[pix](#pix)**  


    The PIX payment initiation details.

-   **[pixValue](#pixvalue)**  


    The PIX payment initiation variable.

-   **[boleto](#boleto)**  


    The Boleto payment initiation details.

-   **[boletoValue](#boletovalue)**  


    The Boleto payment initiation variable.

-   **[gateway](#gateway)**  


    The gateway-based payment initiation details.

-   **[gatewayValue](#gatewayvalue)**  


    The gateway payment initiation variable.


### `initiationMode`

The mode used to initiate the payment.

#### Signature

`public String initiationMode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `initiationModeValue`

The initiation mode variable for the payment.

#### Signature

`public RichMessaging.PaymentInitiationMode initiationModeValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiationMode](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiationmode/apex-enum-richmessaging-paymentinitiationmode.md)

### `pix`

The PIX payment initiation details.

#### Signature

`public RichMessaging.PaymentInitiationPix pix {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiationPix](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiationpix/apex-class-richmessaging-paymentinitiationpix.md#paymentinitiationpix-class)

### `pixValue`

The PIX payment initiation variable.

#### Signature

`public RichMessaging.PaymentInitiationPix pixValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiationPix](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiationpix/apex-class-richmessaging-paymentinitiationpix.md#paymentinitiationpix-class)

### `boleto`

The Boleto payment initiation details.

#### Signature

`public RichMessaging.PaymentInitiationBoleto boleto {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiationBoleto](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiationboleto/apex-class-richmessaging-paymentinitiationboleto.md#paymentinitiationboleto-class)

### `boletoValue`

The Boleto payment initiation variable.

#### Signature

`public RichMessaging.PaymentInitiationBoleto boletoValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiationBoleto](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiationboleto/apex-class-richmessaging-paymentinitiationboleto.md#paymentinitiationboleto-class)

### `gateway`

The gateway-based payment initiation details.

#### Signature

`public RichMessaging.PaymentInitiationGateway gateway {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiationGateway](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiationgateway/apex-class-richmessaging-paymentinitiationgateway.md#paymentinitiationgateway-class)

### `gatewayValue`

The gateway payment initiation variable.

#### Signature

`public RichMessaging.PaymentInitiationGateway gatewayValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiationGateway](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiationgateway/apex-class-richmessaging-paymentinitiationgateway.md#paymentinitiationgateway-class)

