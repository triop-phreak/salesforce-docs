---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19a7f02718f1d27c940e2232389bfaf96d13c66f0b8a19d4e5e11047336f5b6e
title: StaticResourceCalloutMock Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/staticresourcecalloutmock/apex-methods-system-staticresourcecalloutmock.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-staticresourcecalloutmock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d5fdfb737b476e18d524b45c0cdd2de915272b6f79d696600f1b177e4dbd3de
products:
  - Salesforce Platform
---

# StaticResourceCalloutMock Class

Utility class used to specify a fake response for testing HTTP callouts.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the methods in this class to set the response properties for testing HTTP callouts.

-   **[StaticResourceCalloutMock Constructors](#staticresourcecalloutmock-constructors)**  

-   **[StaticResourceCalloutMock Methods](#staticresourcecalloutmock-methods)**  


## StaticResourceCalloutMock Constructors

The following are constructors for `StaticResourceCalloutMock`.

-   **[StaticResourceCalloutMock()](#staticresourcecalloutmock)**  


    Creates a new instance of the `StaticResourceCalloutMock` class.


### StaticResourceCalloutMock()

Creates a new instance of the `StaticResourceCalloutMock` class.

#### Signature

`public StaticResourceCalloutMock()`



## StaticResourceCalloutMock Methods

The following are methods for `StaticResourceCalloutMock`. All are instance methods.

-   **[setHeader(headerName, headerValue)](#setheaderheadername-headervalue)**  


    Sets the specified header name and value for the fake response.

-   **[setStaticResource(resourceName)](#setstaticresourceresourcename)**  


    Sets the specified static resource, which contains the response body.

-   **[setStatus(httpStatus)](#setstatushttpstatus)**  


    Sets the specified HTTP status for the response.

-   **[setStatusCode(httpStatusCode)](#setstatuscodehttpstatuscode)**  


    Sets the specified HTTP status for the response.


### setHeader(headerName, headerValue)

Sets the specified header name and value for the fake response.

#### Signature

`public Void setHeader(String headerName, String headerValue)`



#### Parameters

-   **_headerName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_headerValue_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setStaticResource(resourceName)

Sets the specified static resource, which contains the response body.

#### Signature

`public Void setStaticResource(String resourceName)`



#### Parameters

-   **_resourceName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setStatus(httpStatus)

Sets the specified HTTP status for the response.

#### Signature

`public Void setStatus(String httpStatus)`



#### Parameters

-   **_httpStatus_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setStatusCode(httpStatusCode)

Sets the specified HTTP status for the response.

#### Signature

`public Void setStatusCode(Integer httpStatusCode)`



#### Parameters

-   **_httpStatusCode_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: Void

