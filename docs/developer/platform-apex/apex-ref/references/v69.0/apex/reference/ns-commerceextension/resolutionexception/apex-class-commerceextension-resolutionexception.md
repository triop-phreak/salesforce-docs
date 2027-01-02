---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ab4af7f8c11afb1e38b44356d21ac711487aea0e7c3a23264a37a9d29be5875
title: ResolutionException Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commerceextension/resolutionexception/apex-class-commerceextension-resolutionexception.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commerceextension-resolutionexception.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e16b6f1072681da46c3cb33d33d7b863f40e1aac8353197b1a29dd88bb708ee
products:
  - Salesforce Platform
---

# ResolutionException Class

Exception indicating a problem with the execution of a resolution strategy.

## Namespace

[CommerceExtension](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commerceextension.md)

-   **[ResolutionException Constructors](#resolutionexception-constructors)**  

-   **[ResolutionException Methods](#resolutionexception-methods)**  


## ResolutionException Constructors

The following are constructors for `ResolutionException`.

-   **[ResolutionException(errorMessage, exception)](#resolutionexceptionerrormessage-exception)**  


    Constructor that takes two arguments: an error message and an exception.

-   **[ResolutionException(exception)](#resolutionexceptionexception)**  


    Constructor that takes an exception as an argument,

-   **[ResolutionException(errorMessage)](#resolutionexceptionerrormessage)**  


    Constructor that takes an error message as an argument.

-   **[ResolutionException()](#resolutionexception)**  


    Default constructor for the ResolutionException class.


### `ResolutionException(errorMessage, exception)`

Constructor that takes two arguments: an error message and an exception.

#### Signature

`public ResolutionException(String errorMessage, Exception exception)`

#### Parameters

-   **_errorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Error message.

-   **_exception_**:

    Type: [Exception](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/exception/apex-classes-exception-methods.md)

    Exception.


### `ResolutionException(exception)`

Constructor that takes an exception as an argument,

#### Signature

`public ResolutionException(Exception exception)`

#### Parameters

-   **_exception_**:

    Type: [Exception](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/exception/apex-classes-exception-methods.md)

    Exception.


### `ResolutionException(errorMessage)`

Constructor that takes an error message as an argument.

#### Signature

`public ResolutionException(String errorMessage)`

#### Parameters

-   **_errorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Error message.


### `ResolutionException()`

Default constructor for the ResolutionException class.

#### Signature

`public ResolutionException()`

## ResolutionException Methods

The following are methods for the `ResolutionException` class.

-   **[getTypeName()](#gettypename)**  


    Returns the type of the exception.


### `getTypeName()`

Returns the type of the exception.

#### Signature

`public String getTypeName()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The type of the Exception.

