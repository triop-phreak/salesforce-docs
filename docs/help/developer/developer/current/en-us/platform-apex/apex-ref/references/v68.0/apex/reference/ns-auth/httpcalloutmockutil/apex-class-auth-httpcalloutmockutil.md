---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d6123caf09a8cb7d2da93fe4cf5d50584797a530ac7268fc08aa8de503179f2
title: HttpCalloutMockUtil Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/httpcalloutmockutil/apex-class-auth-httpcalloutmockutil.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-httpcalloutmockutil.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad1cdc3843088444b0b81690b012f16ac269a2f4c48de52743163f5e9705129d
products:
  - Salesforce Platform
---

# HttpCalloutMockUtil Class

Contains a method to send fake HTTP callouts for classes in the `Auth` namespace.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

Use the `setHttpMock` method in this class to test HTTP callouts when implementing the `Auth.JWTBearerTokenExchange` and `Auth.JWTUtil` classes.

For the `Auth.JWTBearerTokenExchange` class, mock callouts to the OAuth token endpoint when using the `JWTBearerTokenExchange` method.

For the `Auth.JWTUtil` class, mock callouts to the identity provider’s JSON Web Key Set (JWKS) endpoint when using the `validateJWTWithKeysEndpoint` method.

For more information on mocking HTTP callouts, see [Testing HTTP Callouts by Implementing the HttpCalloutMock Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.html).

-   **[HttpCalloutMockUtil Methods](#httpcalloutmockutil-methods)**  


## HttpCalloutMockUtil Methods

The following are methods for `HttpCalloutMockUtil`.

-   **[setHttpMock(mock)](#sethttpmockmock)**  


    Mocks an HTTP callout using an implementation of the `System.HttpCalloutMock` interface.


### `setHttpMock(mock)`

Mocks an HTTP callout using an implementation of the `System.HttpCalloutMock` interface.

#### Signature

`public static void setHttpMock(System.HttpCalloutMock mock)`



#### Parameters

-   **_mock_**:

    Type: [System.HttpCalloutMock](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/httpcalloutmock/apex-interface-httpcalloutmock.md)

    A class that implements the [System.HttpCalloutMock](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/httpcalloutmock/apex-interface-httpcalloutmock.md) interface to return a fake HTTP response for a given request to the OAuth token endpoint or a JWKS endpoint on an external identity provider, depending on your use case.


#### Return Value

Type: void

