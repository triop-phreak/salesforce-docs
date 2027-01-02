---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d51140c3235696896e6ac69b78607947c1fd7ff797e115fd4433023a3373ccb0
title: UpsertResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/upsertresult/apex-methods-system-database-upsertresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-upsertresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5984bb864107f1a09e420b8415ad6f074cde229d55a9903c2a3bfde927a11e81
products:
  - Salesforce Platform
---

# UpsertResult Class

The result of an upsert DML operation returned by the `Database.upsert` method.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

An array of Database.UpsertResult objects is returned with the `upsert` database method. Each element in the UpsertResult array corresponds to the sObject array passed as the _sObject[]_ parameter in the `upsert` Database method; that is, the first element in the UpsertResult array matches the first element passed in the sObject array, the second element corresponds with the second element, and so on. If only one sObject is passed in, the UpsertResults array contains a single element.

## UpsertResult Methods

The following are methods for `UpsertResult`. All are instance methods.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns an array of one or more database error objects providing the error code and description. If no error occurred, returns an empty set.

-   **[getId()](#getid)**  


    Returns the ID of the sObject you were trying to update or insert.

-   **[isCreated()](#iscreated)**  


    A Boolean value that is set to `true` if the record was created, `false` if the record was updated.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean value that is set to `true` if the DML operation was successful for this object, `false` otherwise.


### getErrors()

If an error occurred, returns an array of one or more database error objects providing the error code and description. If no error occurred, returns an empty set.

#### Signature

`public Database.Error[] getErrors()`



#### Return Value

Type: [Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/references/error/apex-methods-system-database-error.md#error-class) []

### getId()

Returns the ID of the sObject you were trying to update or insert.

#### Signature

`public ID getId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Versioned Behavior Changes

In API version 53.0 and later, the method returns the sObject ID. However, if record locking fails during the update operation, the method returns a null value.

In API version 52.0 and earlier, the method returned a null value if the record wasn’t updated successfully.

### isCreated()

A Boolean value that is set to `true` if the record was created, `false` if the record was updated.

#### Signature

`public Boolean isCreated()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isSuccess()

Returns a Boolean value that is set to `true` if the DML operation was successful for this object, `false` otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

