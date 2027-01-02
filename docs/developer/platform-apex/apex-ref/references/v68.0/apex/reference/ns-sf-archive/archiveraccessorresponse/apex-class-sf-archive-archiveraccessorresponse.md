---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cf27b90e393ad20477faac87aa4af40c84dd54e6fc3eec9e03892954dcf5f19
title: ArchiverAccessorResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sf-archive/archiveraccessorresponse/apex-class-sf-archive-archiveraccessorresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sf-archive-archiveraccessorresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0dfdad4f955fa0f132e32eb1aa3f83106872a47e12afb0e3773752b02d45424
products:
  - Salesforce Platform
---

# ArchiverAccessorResponse Class

Represents the response returned by Archive Apex methods. In tests, use the setter methods to build a simulated response for your mock to return.

## Namespace

[SF_Archive](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sf-archive.md)

## Usage

In an Apex test, use `setBody()`, `setStatusCode()`, and `setErrorMessage()` to build a simulated response that your mock returns.

-   **[ArchiverAccessorResponse Methods](#archiveraccessorresponse-methods)**  


## ArchiverAccessorResponse Methods

The following are methods for `ArchiverAccessorResponse`.

-   **[setBody(jsonBody)](#setbodyjsonbody)**  


    Sets the body of the mock response as a JSON string.

-   **[setStatusCode(statusCode)](#setstatuscodestatuscode)**  


    Sets the HTTP status code of the mock response.

-   **[setErrorMessage(errorMessage)](#seterrormessageerrormessage)**  


    Sets the error message of the mock response, so you can test how your Apex handles a failed Archive Apex callout.


### `setBody(jsonBody)`

Sets the body of the mock response as a JSON string.

#### Signature

`public void setBody(String jsonBody)`



#### Parameters

- _jsonBody_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      The response body as JSON.

#### Return Value

Type: Void

### `setStatusCode(statusCode)`

Sets the HTTP status code of the mock response.

#### Signature

`public void setStatusCode(Integer statusCode)`



#### Parameters

- _statusCode_

    - : Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

      The HTTP status code to simulate.

#### Return Value

Type: Void

### `setErrorMessage(errorMessage)`

Sets the error message of the mock response, so you can test how your Apex handles a failed Archive Apex callout.

#### Signature

`public void setErrorMessage(String errorMessage)`



#### Parameters

- _errorMessage_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      The error message to simulate.

#### Return Value

Type: Void

