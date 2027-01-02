---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b66a2e7ff7155a28a9e4c5f40c37fc465e3e2d3417522a94d9584b83ee80e63
title: Message Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-apexpages/message/apex-pages-message.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7fc5ef5aa43a830cf25c37d5a295305730ee3165af8b5b0aff8e6a910d40e78
products:
  - Salesforce Platform
---

# Message Class

Contains validation errors that occur when the user saves the page that uses a standard controller.

## Namespace

[ApexPages](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-apexpages.md)

## Usage

When using a standard controller, all validation errors, both custom and standard, that occur when the user saves the page are automatically added to the page error collections. If an `inputField` component is bound to the field with an error, the message is added to the component’s error collection. All messages are added to the page’s error collection. For more information, see [Validation Rules and Standard Controllers](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_std.htm#validation_rules_and_standard_controllers) in the *Visualforce Developer's Guide*.

If your application uses a custom controller or extension, you must use the `message` class for collecting errors.

## Instantiation

In a custom controller or controller extension, you can instantiate a Message in one of these ways:

-   
    
    ```apex
    ApexPages.Message myMsg = new ApexPages.Message(ApexPages.severity, summary);
    ```

    where `ApexPages.`_severity_ is the enum that determines how severe a message is, and _summary_ is the String used to summarize the message. For example:

    
    ```apex
    ApexPages.Message myMsg = new ApexPages.Message(ApexPages.Severity.FATAL, 'my error msg');
    ```

-   
    
    ```apex
    ApexPages.Message myMsg = new ApexPages.Message(ApexPages.severity, summary, detail);
    ```

    where `ApexPages.` _severity_ is the enum that determines how severe a message is, _summary_ is the String used to summarize the message, and _detail_ is the String used to provide more detailed information about the error.


## ApexPages.Severity Enum

To specify the severity of the message, use the `ApexPages.Severity` enum values. The following are the valid values:



-   `CONFIRM`


    {% future %}

    ```apex
    apexpages.severity, confirm
    ```

    {% endfuture %}

-   `ERROR`


    {% future %}

    ```apex
    apexpages.severity, error
    ```

    {% endfuture %}

-   `FATAL`


    {% future %}

    ```apex
    apexpages.severity, fatal
    ```

    {% endfuture %}

-   `INFO`


    {% future %}

    ```apex
    apexpages.severity, info
    ```

    {% endfuture %}

-   `WARNING`


    {% future %}

    ```apex
    apexpages.severity, warning
    ```

    {% endfuture %}


All enums have access to standard methods, such as `name` and `value`.

-   **[Message Constructors](#message-constructors)**  

-   **[Message Methods](#message-methods)**  


## Message Constructors

The following are constructors for `Message`.

-   **[Message(severity, summary)](#messageseverity-summary)**  


    Creates a new instance of the `ApexPages.Message` class using the specified message severity and summary.

-   **[Message(severity, summary, detail)](#messageseverity-summary-detail)**  


    Creates a new instance of the `ApexPages.Message` class using the specified message severity, summary, and message detail.

-   **[Message(severity, summary, detail, id)](#messageseverity-summary-detail-id)**  


    Creates a new instance of the `ApexPages.Message` class using the specified severity, summary, detail, and component ID.


### Message(severity, summary)

Creates a new instance of the `ApexPages.Message` class using the specified message severity and summary.

#### Signature

`public Message(ApexPages.Severity severity, String summary)`



#### Parameters

-   **_severity_**: Type: [ApexPages.Severity](#apexpagesseverity-enum) The severity of a Visualforce message.
-   **_summary_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The summary Visualforce message.

### Message(severity, summary, detail)

Creates a new instance of the `ApexPages.Message` class using the specified message severity, summary, and message detail.

#### Signature

`public Message(ApexPages.Severity severity, String summary, String detail)`



#### Parameters

-   **_severity_**: Type: [ApexPages.Severity](#apexpagesseverity-enum) The severity of a Visualforce message.
-   **_summary_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The summary Visualforce message.
-   **_detail_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The detailed Visualforce message.

### Message(severity, summary, detail, id)

Creates a new instance of the `ApexPages.Message` class using the specified severity, summary, detail, and component ID.

#### Signature

`public Message(ApexPages.Severity severity, String summary, String detail, String id)`



#### Parameters

-   **_severity_**: Type: [ApexPages.Severity](#apexpagesseverity-enum) The severity of a Visualforce message.
-   **_summary_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The summary Visualforce message.
-   **_detail_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The detailed Visualforce message.
-   **_id_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID of the Visualforce component to associate with the message, for example, a form field with an error.

## Message Methods

The following are methods for `Message`. All are instance methods.

-   **[getComponentLabel()](#getcomponentlabel)**  


    Returns the label of the associated `inputField` component. If no label is defined, this method returns `null`.

-   **[getDetail()](#getdetail)**  


    Returns the value of the detail parameter used to create the message. If no detail String was specified, this method returns `null`.

-   **[getSeverity()](#getseverity)**  


    Returns the severity enum used to create the message.

-   **[getSummary()](#getsummary)**  


    Returns the summary String used to create the message.


### getComponentLabel()

Returns the label of the associated `inputField` component. If no label is defined, this method returns `null`.

#### Signature

`public String getComponentLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDetail()

Returns the value of the detail parameter used to create the message. If no detail String was specified, this method returns `null`.

#### Signature

`public String getDetail()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSeverity()

Returns the severity enum used to create the message.

#### Signature

`public ApexPages.Severity getSeverity()`



#### Return Value

Type: [ApexPages.Severity](#apexpagesseverity-enum)

### getSummary()

Returns the summary String used to create the message.

#### Signature

`public String getSummary()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

