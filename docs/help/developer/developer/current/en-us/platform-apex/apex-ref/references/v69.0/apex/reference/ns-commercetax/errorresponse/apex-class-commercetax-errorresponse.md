---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7385eba36671e7930a16108efc6e6fa387175af07157163323a20982230a7b97
title: ErrorResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/errorresponse/apex-class-commercetax-errorresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-errorresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dbe89f214a940e70a064d7064a29fa549daa030ae003cbb07fe50e92eade98c
products:
  - Salesforce Platform
---

# ErrorResponse Class

Use to respond with an error after receiving errors from the PaymentGatewayAdapter methods of the [CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/ns-commercepayments/apex-namespace-commercepayments.md) namespace, such as request-forbidden responses, custom validation errors, or expired API tokens.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Example

This example snippet of a mock tax adapter shows a hypothetical scenario to demo an error response. The adapter receives request information from `TaxEngineContext` and stores it in an instance of `CalculateTaxRequest`. If the request's `documentCode` property is null or indicates an error, the adapter returns an error response with information about the error.


```apex

global virtual class MockAdapter implements commercetax.TaxEngineAdapter {
 
     global commercetax.TaxEngineResponse processRequest(commercetax.TaxEngineContext taxEngineContext) {
         commercetax.RequestType requestType = taxEngineContext.getRequestType();
         commercetax.CalculateTaxRequest request = (commercetax.CalculateTaxRequest)taxEngineContext.getRequest();

if(request.documentCode == null) {
             return new commercetax.ErrorResponse(commercetax.resultcode.TaxEngineError, '404', 'documentCode  is mandatory');
         }
         if(request.documentCode == 'TaxEngineError') {
             return new commercetax.ErrorResponse(commercetax.resultcode.TaxEngineError, '504', 'documentCode  - not supported');
         }
         if(request.documentCode == 'simulateValidationFailureInAdapter') {
             return new commercetax.ErrorResponse(commercetax.resultcode.TaxEngineError, '400', 'validations for documentCode failed in adapter');
         }
         if(request.documentCode == 'simulateMalformedErrorInAdapter') {
                     return new commercetax.ErrorResponse(commercetax.resultcode.TaxEngineError, null, 'malformed adapter error response');
         }
         if(request.documentCode == 'simulateTaxEngineProcessFailure') {
             return new commercetax.ErrorResponse(commercetax.resultcode.TaxEngineError, '500', 'Tax Engine couldnt process your request');
         }
 
```

-   **[ErrorResponse Constructors](#errorresponse-constructors)**  


    Learn more about the available constructors with the `ErrorResponse` class.


## ErrorResponse Constructors

Learn more about the available constructors with the `ErrorResponse` class.

The `ErrorResponse` class includes these constructors.

-   **[ErrorResponse(resultCode, errorCode, errorMessage)](#errorresponseresultcode-errorcode-errormessage)**  


    Constructor to initialize an `ErrorResponse` object from the result code, error code, and error message sent from the tax engine.


### `ErrorResponse(resultCode, errorCode, errorMessage)`

Constructor to initialize an `ErrorResponse` object from the result code, error code, and error message sent from the tax engine.

#### Signature

`global ErrorResponse(commercetax.ResultCode resultCode, String errorCode, String errorMessage)`



#### Parameters

-   **_resultCode_**:

    Type: [ResultCode](https://developer.salesforce.com/docs/platform/apex-ref/references/resultcode/apex-enum-commercetax-resultcode.md)

    Code for the type of result sent by the tax engine.

-   **_errorCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Code for the type of error sent by the tax engine. Codes must match the HTTP status codes to be returned to the user. Here are a few examples:

    -   If the status code is for a bad request, set `errorCode` to `400`.
    -   If the status code is for a forbidden request, set `errorCode` to `403`.
    -   If `errorCode` isn't a valid HTTP status code, a 500 internal server error is returned.
-   **_errorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The error message sent by the tax engine.


