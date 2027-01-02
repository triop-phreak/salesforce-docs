---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 068551b5b3fee1bcc2a1ab457c36cb9427c640de6c8670a5c88f1c9a9f4a8712
title: UndeleteResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/undeleteresult/apex-methods-system-database-undeleteresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-undeleteresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b744aa3b916caaf3ce275b577555f6f37893a3654352e651662ba5e19d7e6067
products:
  - Salesforce Platform
---

# UndeleteResult Class

The result of an undelete DML operation returned by the `Database.undelete` method.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

An array of Database.UndeleteResult objects is returned with the `undelete` database method. Each element in the UndeleteResult array corresponds to the sObject array passed as the _sObject[]_ parameter in the `undelete` Database method; that is, the first element in the UndeleteResult array matches the first element passed in the sObject array, the second element corresponds with the second element, and so on. If only one sObject is passed in, the UndeleteResults array contains a single element.

## UndeleteResult Methods

The following are methods for `UndeleteResult`. All are instance methods.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns an array of one or more database error objects providing the error code and description. If no error occurred, returns null.

-   **[getId()](#getid)**  


    Returns the ID of the sObject you were trying to undelete.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean value that is set to `true` if the DML operation was successful for this object, `false` otherwise.


### getErrors()

If an error occurred, returns an array of one or more database error objects providing the error code and description. If no error occurred, returns null.

#### Signature

`public Database.Error[] getErrors()`



#### Return Value

Type: [Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/references/error/apex-methods-system-database-error.md#error-class)[]

### getId()

Returns the ID of the sObject you were trying to undelete.

#### Signature

`public ID getId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Usage

If this field contains a value, the object was successfully undeleted. If this field is empty, the operation was not successful for that object.

### isSuccess()

Returns a Boolean value that is set to `true` if the DML operation was successful for this object, `false` otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

