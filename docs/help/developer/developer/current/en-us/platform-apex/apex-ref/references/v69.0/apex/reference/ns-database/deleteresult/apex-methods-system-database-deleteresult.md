---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34dce6a7d2eb06dbf695d3876cacb42da21bb6fa251ba35aac971faaa92c332a
title: DeleteResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/deleteresult/apex-methods-system-database-deleteresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-deleteresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbb97b827c4b4beee1dc29e208ce703e6c58baf2881c277753065565b559a650
products:
  - Salesforce Platform
---

# DeleteResult Class

Represents the result of a delete DML operation returned by the `Database.delete` method.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

An array of `Database.DeleteResult` objects is returned with the `delete` database method. Each element in the DeleteResult array corresponds to the sObject array passed as the _sObject[]_ parameter in the `delete` Database method; that is, the first element in the DeleteResult array matches the first element passed in the sObject array, the second element corresponds with the second element, and so on. If only one sObject is passed in, the DeleteResult array contains a single element.

## Example

The following example shows how to obtain and iterate through the returned `Database.DeleteResult` objects. It deletes some queried accounts using `Database.delete` with a false second parameter to allow partial processing of records on failure. Next, it iterates through the results to determine whether the operation was successful or not for each record. It writes the ID of every record that was processed successfully to the debug log, or error messages and fields of the failed records.


```apex
// Query the accounts to delete
Account[] accts = [SELECT Id from Account WHERE Name LIKE 'Acme%' WITH USER_MODE];
// Delete the accounts
Database.DeleteResult[] drList = Database.delete(accts, false, AccessLevel.USER_MODE);

// Iterate through each returned result
for(Database.DeleteResult dr : drList) {
    if (dr.isSuccess()) {
        // Operation was successful, so get the ID of the record that was processed
        System.debug('Successfully deleted account with ID: ' + dr.getId());
    }
    else {
        // Operation failed, so get all errors                
        for(Database.Error err : dr.getErrors()) {
            System.debug('The following error has occurred.');                    
            System.debug(err.getStatusCode() + ': ' + err.getMessage());
            System.debug('Account fields that affected this error: ' + err.getFields());
        }
    }
}
```

## DeleteResult Methods

The following are methods for `DeleteResult`. All are instance methods.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns an array of one or more database error objects providing the error code and description. If no error occurred, returns an empty set.

-   **[getId()](#getid)**  


    Returns the ID of the sObject you were trying to delete.

-   **[isSuccess()](#issuccess)**  


    A Boolean value that is set to `true` if the DML operation was successful for this object, `false` otherwise.


### getErrors()

If an error occurred, returns an array of one or more database error objects providing the error code and description. If no error occurred, returns an empty set.

#### Signature

`public Database.Error[] getErrors()`



#### Return Value

Type: [Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/references/error/apex-methods-system-database-error.md#error-class)[]

### getId()

Returns the ID of the sObject you were trying to delete.

#### Signature

`public ID getId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### isSuccess()

A Boolean value that is set to `true` if the DML operation was successful for this object, `false` otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

