---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f18a08b5fb81992256e4bf684f1cbc7314fecf6d6d9e764bc6128feb013ee83
title: ApexPages Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/apexpages/apex-methods-system-apexpages.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-apexpages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dad87f3c62871c9108f7b51fac9364619e73faa4cc9bb52677b9b5ab88abf74c
products:
  - Salesforce Platform
---

# ApexPages Class

Use `ApexPages` to add and check for messages associated with the current page, as well as to reference the current page.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

In addition, `ApexPages` is used as a namespace for the [PageReference Class](https://developer.salesforce.com/docs/platform/apex-ref/references/pagereference/apex-system-pagereference.md) and the [Message Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/message/apex-pages-message.md#message-class).

## ApexPages Methods

The following are methods for `ApexPages`. All are instance methods.

-   **[addMessage(message)](#addmessagemessage)**  


    Add a message to the current page context.

-   **[addMessages(exceptionThrown)](#addmessagesexceptionthrown)**  


    Adds a list of messages to the current page context based on a thrown exception.

-   **[currentPage()](#currentpage)**  


    Returns the current page's PageReference.

-   **[getMessages()](#getmessages)**  


    Returns a list of the messages associated with the current context.

-   **[hasMessages()](#hasmessages)**  


    Returns `true` if there are messages associated with the current context, `false` otherwise.

-   **[hasMessages(severity)](#hasmessagesseverity)**  


    Returns `true` if messages of the specified severity exist, `false` otherwise.


### addMessage(message)

Add a message to the current page context.

#### Signature

`public Void addMessage(ApexPages.Message message)`



#### Parameters

-   **message**: Type: [ApexPages.Message](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/message/apex-pages-message.md#message-class)

#### Return Value

Type: Void

### addMessages(exceptionThrown)

Adds a list of messages to the current page context based on a thrown exception.

#### Signature

`public Void addMessages(Exception exceptionThrown)`



#### Parameters

-   **_exceptionThrown_**:

    Type: [Exception](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md)


#### Return Value

Type: Void

### currentPage()

Returns the current page's PageReference.

#### Signature

`public System.PageReference currentPage()`



#### Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/references/pagereference/apex-system-pagereference.md)

#### Example

This code segment returns the id parameter of the current page.


```apex
public MyController() {
    account = [
        SELECT Id, Name, Site 
        FROM Account 
        WHERE Id =
            :ApexPages.currentPage().
             getParameters().
             get('id')
        WITH USER_MODE];
}
```

### getMessages()

Returns a list of the messages associated with the current context.

#### Signature

`public ApexPages.Message[] getMessages()`



#### Return Value

Type: [ApexPages.Message](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/message/apex-pages-message.md#message-class)[]

### hasMessages()

Returns `true` if there are messages associated with the current context, `false` otherwise.

#### Signature

`public Boolean hasMessages()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### hasMessages(severity)

Returns `true` if messages of the specified severity exist, `false` otherwise.

#### Signature

`public Boolean hasMessages(ApexPages.Severity severity)`



#### Parameters

-   **_sev_**:

    Type: [ApexPages.Severity](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/message/apex-pages-message.md#apexpagesseverity-enum)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

