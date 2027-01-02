---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03389ca729ce6a1fc921983a8a525943f8c296f3383ff22841ce8e811b4990e0
title: EmptyRecycleBinResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/emptyrecyclebinresult/apex-methods-system-database-emptyrecyclebinresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-emptyrecyclebinresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bf5896793cb6b28f6c866826bae78d996be9956de6625e48f71443f4b44b2be
products:
  - Salesforce Platform
---

# EmptyRecycleBinResult Class

The result of the emptyRecycleBin DML operation returned by the `Database.emptyRecycleBin` method.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

A list of `Database.EmptyRecycleBinResult` objects is returned by the `Database.emptyRecycleBin` method. Each object in the list corresponds to either a record ID or an sObject passed as the parameter in the `Database.emptyRecycleBin` method. The first index in the EmptyRecycleBinResult list matches the first record or sObject specified in the list, the second with the second, and so on.

## EmptyRecycleBinResult Methods

The following are methods for `EmptyRecycleBinResult`. All are instance methods.

-   **[getErrors()](#geterrors)**  


    If an error occurred during the delete for this record or sObject, returns a list of one or more Database.Error objects. If no errors occurred, the returned list is empty.

-   **[getId()](#getid)**  


    Returns the ID of the record or sObject you attempted to delete.

-   **[isSuccess()](#issuccess)**  


    Returns `true` if the record or sObject was successfully removed from the Recycle Bin; otherwise `false`.


### getErrors()

If an error occurred during the delete for this record or sObject, returns a list of one or more Database.Error objects. If no errors occurred, the returned list is empty.

#### Signature

`public Database.Errors[] getErrors()`



#### Return Value

Type: Database.Errors []

### getId()

Returns the ID of the record or sObject you attempted to delete.

#### Signature

`public ID getId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### isSuccess()

Returns `true` if the record or sObject was successfully removed from the Recycle Bin; otherwise `false`.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

