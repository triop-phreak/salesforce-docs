---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8690370280843c0c212ae4794cf09ec20d9063d3dbab3dda690a09799ff12154
title: TaxEngineContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/taxenginecontext/apex-class-commercetax-taxenginecontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxenginecontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c325e65738f1721b4cc25f92d1a90b78ce73b2f502504c4550e22d995acb8385
products:
  - Salesforce Platform
---

# TaxEngineContext Class

Wrapper class that stores details about the type of a tax calculation request.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Example

At the beginning of a tax adapter, use `TaxEngineContext` class to pass the value of a request type to an instance of `RequestType`.


```apex
global virtual class MockAdapter implements commercetax.TaxEngineAdapter {
 
     global commercetax.TaxEngineResponse processRequest(commercetax.TaxEngineContext taxEngineContext) {
         commercetax.RequestType requestType = taxEngineContext.getRequestType();
         commercetax.CalculateTaxRequest request = (commercetax.CalculateTaxRequest)taxEngineContext.getRequest();
```

Build the rest of your adapter based on the type of request that you got from `TaxEngineContext` class.


```apex
if(requestType == commercetax.RequestType.CalculateTax){
             commercetax.calculatetaxtype type = request.taxtype;
             String docCode='';
             if(request.DocumentCode == 'simulateEmptyDocumentCode')
                 docCode = '';
             else if(request.DocumentCode != null)
                 docCode =request.DocumentCode;
             else if(request.ReferenceEntityId != null) docCode = request.ReferenceEntityId;
             else docCode =  String.valueOf(getRandomInteger(0,2147483647));
             commercetax.CalculateTaxResponse response = new commercetax.CalculateTaxResponse();
             if(request.isCommit == true) {
                 response.setStatus(commercetax.TaxTransactionStatus.Committed);
             } else {
                 response.setStatus(commercetax.TaxTransactionStatus.Uncommitted);
             }
}
```

-   **[TaxEngineContext Constructors](#taxenginecontext-constructors)**  


    Learn more about the available constructors with the `TaxEngineContext` class.

-   **[TaxEngineContext Methods](#taxenginecontext-methods)**  


    Learn more about the available methods with the `TaxEngineContext` class.


## TaxEngineContext Constructors

Learn more about the available constructors with the `TaxEngineContext` class.

The `TaxEngineContext` class includes these constructors.

-   **[TaxEngineContext(request, requestType, namedUri)](#taxenginecontextrequest-requesttype-nameduri)**  


    Initializes the `TaxEngineContext` object. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `TaxEngineContext(request, requestType, namedUri)`

Initializes the `TaxEngineContext` object. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`TaxEngineContext(commercetax.TaxEngineRequest request, commercetax.RequestType requestType, String namedUri)`



#### Parameters

-   **_request_**:

    Type: TaxEngineRequest Information about

    the request.

-   **_requestType_**:

    Type: [RequestType](https://developer.salesforce.com/docs/platform/apex-ref/references/requesttype/apex-enum-commercetax-requesttype.md)

    Whether the tax request is to calculate or estimate tax.

-   **_namedUri_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    URI that was called as part of the tax calculation request.


## TaxEngineContext Methods

Learn more about the available methods with the `TaxEngineContext` class.

The `TaxEngineContext` class includes these methods.

-   **[getNamedUri()](#getnameduri)**  


    Retrieves the value of the NamedUri field of the `TaxEngineContext` class.

-   **[getRequest()](#getrequest)**  


    Gets the value of the `TaxEngineContext`'s Request field.

-   **[getRequestType()](#getrequesttype)**  


    Gets the value of the RequestType field of the `TaxEngineContext` class.


### `getNamedUri()`

Retrieves the value of the NamedUri field of the `TaxEngineContext` class.

#### Signature

`global String getNamedUri()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getRequest()`

Gets the value of the `TaxEngineContext`'s Request field.

#### Signature

`global commercetax.TaxEngineRequest getRequest()`



#### Return Value

Type: TaxEngineRequest

An implemented instance of an external tax engine's interface for processing requests. We've provided the `TaxEngineRequest` interface for you to test within mock adapters with classes that implement it, such as [CalculateTaxRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxrequest/apex-class-commercetax-calculatetaxrequest.md#calculatetaxrequest-class). However, don’t use it outside of a testing context.

### `getRequestType()`

Gets the value of the RequestType field of the `TaxEngineContext` class.

#### Signature

`global commercetax.RequestType getRequestType()`



#### Return Value

Type: [RequestType](https://developer.salesforce.com/docs/platform/apex-ref/references/requesttype/apex-enum-commercetax-requesttype.md)

Indicates whether the calculation request was for actual or calculated tax.

