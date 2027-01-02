---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7865e26b3ec379fb125e26b735cab1c574893700222157c409860855413bb51a
title: PaymentGatewayContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/paymentgatewaycontext/apex-class-commercepayments-paymentgatewaycontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-paymentgatewaycontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92fa9df2c60a9c608b2e7a56daa9f60792c8412aa0bdc1f431de42d9867e4ec8
products:
  - Salesforce Platform
---

# PaymentGatewayContext Class

Wraps the information related to a payment request.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.PaymentGatewayContext pgc = new CommercePayments.PaymentGatewayContext();`

## Example


```apex
global commercepayments.GatewayResponse processRequest(commercepayments.PaymentGatewayContext gatewayContext) {
    commercepayments.RequestType requestType = gatewayContext.getPaymentRequestType();
    if (requestType == commercepayments.RequestType.Capture) {
        commercepayments.CaptureRequest captureRequest = (commercepayments.CaptureRequest) gatewayContext.getPaymentRequest();
    }
}
```

-   **[PaymentGatewayContext Constructors](#paymentgatewaycontext-constructors)**  

-   **[PaymentGatewayContext Methods](#paymentgatewaycontext-methods)**  


## PaymentGatewayContext Constructors

The following are constructors for `PaymentGatewayContext`.

-   **[PaymentGatewayContext(request, requestType)](#paymentgatewaycontextrequest-requesttype)**  


    Constructor to enable instance creation. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `PaymentGatewayContext(request, requestType)`

Constructor to enable instance creation. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global PaymentGatewayContext(commercepayments.PaymentGatewayRequest request, String requestType)`



#### Parameters

-   **_request_**: Type: commercepayments.PaymentGatewayRequest Raw payload. Sensitive attributes are masked to ensure PCI compliance.
-   **_requestType_**: Type: [commercepayments.RequestType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/requesttype/apex-enum-commercepayments-requesttype.md) Defines the type of request made to the gateway

## PaymentGatewayContext Methods

The following are methods for `PaymentGatewayContext`.

-   **[getPaymentRequest()](#getpaymentrequest)**  


    Returns the payment request object.

-   **[getPaymentRequestType()](#getpaymentrequesttype)**  


    Returns the payment request type.


### getPaymentRequest()

Returns the payment request object.

#### Signature

`global commercepayments.PaymentGatewayRequest getPaymentRequest()`



#### Return Value

Type: PaymentGatewayRequest

### getPaymentRequestType()

Returns the payment request type.

#### Signature

`global String getPaymentRequestType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

