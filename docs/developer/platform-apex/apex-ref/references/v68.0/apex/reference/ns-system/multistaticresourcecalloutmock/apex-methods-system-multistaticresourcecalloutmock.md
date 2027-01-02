---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d730146be51f7112fde3a22a4b479cc2367217e35b8821ff15c93e3030f037a
title: MultiStaticResourceCalloutMock Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/multistaticresourcecalloutmock/apex-methods-system-multistaticresourcecalloutmock.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-multistaticresourcecalloutmock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed927e10bbda61334447d9c434bbf88a45a79c84078ea2a28a2d8d7683ca8902
products:
  - Salesforce Platform
---

# MultiStaticResourceCalloutMock Class

Utility class used to specify a fake response using multiple resources for testing HTTP callouts.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the methods in this class to set the response properties for testing HTTP callouts. You can specify a resource for each endpoint.

-   **[MultiStaticResourceCalloutMock Constructors](#multistaticresourcecalloutmock-constructors)**  

-   **[MultiStaticResourceCalloutMock Methods](#multistaticresourcecalloutmock-methods)**  


## MultiStaticResourceCalloutMock Constructors

The following are constructors for `MultiStaticResourceCalloutMock`.

-   **[MultiStaticResourceCalloutMock()](#multistaticresourcecalloutmock)**  


    Creates a new instance of the `System.MultiStaticResourceCalloutMock` class.


### MultiStaticResourceCalloutMock()

Creates a new instance of the `System.MultiStaticResourceCalloutMock` class.

#### Signature

`public MultiStaticResourceCalloutMock()`



## MultiStaticResourceCalloutMock Methods

The following are methods for `MultiStaticResourceCalloutMock`. All are instance methods.

-   **[setHeader(headerName, headerValue)](#setheaderheadername-headervalue)**  


    Sets the specified header name and value for the fake response.

-   **[setStaticResource(endpoint, resourceName)](#setstaticresourceendpoint-resourcename)**  


    Sets the specified static resource corresponding to the endpoint. The static resource contains the response body.

-   **[setStatus(httpStatus)](#setstatushttpstatus)**  


    Sets the specified HTTP status for the response.

-   **[setStatusCode(httpStatusCode)](#setstatuscodehttpstatuscode)**  


    Sets the specified HTTP status code for the response.


### setHeader(headerName, headerValue)

Sets the specified header name and value for the fake response.

#### Signature

`public Void setHeader(String headerName, String headerValue)`



#### Parameters

-   **_headerName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_headerValue_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setStaticResource(endpoint, resourceName)

Sets the specified static resource corresponding to the endpoint. The static resource contains the response body.

#### Signature

`public Void setStaticResource(String endpoint, String resourceName)`



#### Parameters

-   **_endpoint_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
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

Sets the specified HTTP status code for the response.

#### Signature

`public Void setStatusCode(Integer httpStatusCode)`



#### Parameters

-   **_httpStatusCode_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: Void

