---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 487f66e033e37590e73694b578685832fc0b399f6cba7f28b747d757ee9b137a
title: GatewayErrorResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/gatewayerrorresponse/apex-class-commercepayments-gatewayerrorresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-gatewayerrorresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76946d2523618a61db35df3e7716017f184ae7460c6c15e0d1faf9ae72bdc2b1
products:
  - Salesforce Platform
---

# GatewayErrorResponse Class

Use to respond with an error indication following errors from the `PaymentGateway` adapter, such as request-forbidden responses, custom validation errors, or expired API tokens.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

Use `GatewayErrorResponse` to create an object that stores information about error responses sent by the payment gateway adapter.

## Example

If `GatewayResponse` receives an exception rather than a valid request, it calls `GatewayErrorResponse` to create an error object with information about the exception.


```apex
global commercepayments.GatewayResponse processRequest(commercepayments.paymentGatewayContext gatewayContext) {
        commercepayments.RequestType requestType = gatewayContext.getPaymentRequestType();
        commercepayments.GatewayResponse response;
        try {
            if (requestType == commercepayments.RequestType.Authorize) {
                response = createAuthResponse((commercepayments.AuthorizationRequest)gatewayContext.getPaymentRequest());
            } else if (requestType == commercepayments.RequestType.Capture) {
                response =  createCaptureResponse((commercepayments.CaptureRequest)gatewayContext.getPaymentRequest()) ;
            } else if (requestType == commercepayments.RequestType.ReferencedRefund) {
                response = createRefundResponse((commercepayments.ReferencedRefundRequest)gatewayContext.getPaymentRequest());
            }
            return response;
        } catch(SalesforceValidationException e) {
             commercepayments.GatewayErrorResponse error = new commercepayments.GatewayErrorResponse('400', e.getMessage());
             return error;
        }
    }
```

-   **[GatewayErrorResponse Constructors](#gatewayerrorresponse-constructors)**  


## GatewayErrorResponse Constructors

The following are constructors for `GatewayErrorResponse`.

-   **[GatewayErrorResponse(errorCode, errorMessage)](#gatewayerrorresponseerrorcode-errormessage)**  


    Constructor to create a GatewayErrorResponse object that accepts `errorCode` and `errorMessage`.


### GatewayErrorResponse(errorCode, errorMessage)

Constructor to create a GatewayErrorResponse object that accepts `errorCode` and `errorMessage`.

#### Signature

`global GatewayErrorResponse(String errorCode, String errorMessage)`



#### Parameters

-   **_errorCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Should match with the HTTP status code to be returned to the user. Here are a few examples.


    -   If the status code is for a bad request, the errorCode should be 400.
    -   If the status code is for a forbidden request, errorCode should be 403.
    -   If errorCode isn’t a valid HTTP status code, a 500 internal server error is returned.
    **note:** _errorCode_ must have a value, otherwise the platform throws an error.

-   **_errorMessage_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The message response to users following an error.

    **note:** _errorMessage_ must have a value, otherwise the platform throws an error.


