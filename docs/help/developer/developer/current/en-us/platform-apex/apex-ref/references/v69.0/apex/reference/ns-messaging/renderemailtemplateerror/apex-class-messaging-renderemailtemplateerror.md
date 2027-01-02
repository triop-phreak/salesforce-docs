---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e362208185e57bb23414925fa48f81ca685c10fd9cf065d49e591cae88aa844
title: RenderEmailTemplateError Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/renderemailtemplateerror/apex-class-messaging-renderemailtemplateerror.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-renderemailtemplateerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1b7bbd70d443de460c9c94d215c0417332e2b2f6f9e42ffe9b460be131e7602
products:
  - Salesforce Platform
---

# RenderEmailTemplateError Class

Represents an error that the `RenderEmailTemplateBodyResult` object can contain.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

-   **[RenderEmailTemplateError Methods](#renderemailtemplateerror-methods)**  


## RenderEmailTemplateError Methods

The following are methods for `RenderEmailTemplateError`.

-   **[getFieldName()](#getfieldname)**  


    Returns the name of the merge field in the error.

-   **[getMessage()](#getmessage)**  


    Returns a message describing the error.

-   **[getOffset()](#getoffset)**  


    Returns the offset within the supplied body text where the error was discovered. If the offset cannot be determined, -1 is returned.

-   **[getStatusCode()](#getstatuscode)**  


    Returns a Salesforce API status code.


### getFieldName()

Returns the name of the merge field in the error.

#### Signature

`public String getFieldName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getMessage()

Returns a message describing the error.

#### Signature

`public String getMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getOffset()

Returns the offset within the supplied body text where the error was discovered. If the offset cannot be determined, -1 is returned.

#### Signature

`public Integer getOffset()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getStatusCode()

Returns a Salesforce API status code.

#### Signature

`public System.StatusCode getStatusCode()`



#### Return Value

Type: System.StatusCode

