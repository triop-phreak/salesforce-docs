---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26d1ac1dde4a8105f2a6e22669867e019617384b646766db23ef918007e6b97e
title: Error Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/error/apex-methods-system-database-error.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 440a5d5aa7b001e0218890cd352a7269b164ec2c44e82164a47e2bd1edb9daf4
products:
  - Salesforce Platform
---

# Error Class

Represents information about an error that occurred during a DML operation when using a Database method.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

`Error` class is part of `SaveResult`, which is generated when a user attempts to save a Salesforce record.

**See Also**  


-   [SaveResult Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md)
-   [DuplicateError Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/duplicateerror/apex-class-database-duplicateerror.md)

## Error Methods

The following are methods for `Error`. All are instance methods.

-   **[getFields()](#getfields)**  


    Returns an array of one or more field names. Identifies which fields in the object, if any, affected the error condition.

-   **[getMessage()](#getmessage)**  


    Returns the error message text.

-   **[getStatusCode()](#getstatuscode)**  


    Returns a code that characterizes the error.


### getFields()

Returns an array of one or more field names. Identifies which fields in the object, if any, affected the error condition.

#### Signature

`public String[] getFields()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)[]

### getMessage()

Returns the error message text.

#### Signature

`public String getMessage()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getStatusCode()

Returns a code that characterizes the error.

#### Signature

`public StatusCode getStatusCode()`

#### Return Value

Type: StatusCode

#### Usage

The full list of status codes is available in the WSDL file for your organization (see *Downloading Salesforce WSDLs and Client Authentication Certificates* in the Salesforce online help.)

