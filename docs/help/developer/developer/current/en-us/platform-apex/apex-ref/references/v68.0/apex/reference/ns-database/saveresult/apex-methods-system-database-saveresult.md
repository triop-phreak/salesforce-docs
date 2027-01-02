---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7d4e0648b2ad4dddeabec090cf052f54f86a659c316f81aa5a5b3cc37d3a2fd
title: SaveResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/saveresult/apex-methods-system-database-saveresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-saveresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c46d1fe3e47fb19fd38d8601b91325211975032fb3143eb64acd6dc2ff2ebda4
products:
  - Salesforce Platform
---

# SaveResult Class

The result of an insert or update DML operation returned by a Database method.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

An array of SaveResult objects is returned with the `insert` and `update` database methods. Each element in the SaveResult array corresponds to the sObject array passed as the _sObject[]_ parameter in the Database method, that is, the first element in the SaveResult array matches the first element passed in the sObject array, the second element corresponds with the second element, and so on. If only one sObject is passed in, the SaveResult array contains a single element.

A SaveResult object is generated when a new or existing Salesforce record is saved.

## Example

The following example shows how to obtain and iterate through the returned `Database.SaveResult` objects. It inserts two accounts using `Database.insert` with a false second parameter to allow partial processing of records on failure. One of the accounts is missing the Name required field, which causes a failure. Next, it iterates through the results to determine whether the operation was successful or not for each record. It writes the ID of every record that was processed successfully to the debug log, or error messages and fields of the failed records. This example generates one successful operation and one failure.


```apex
// Create two accounts, one of which is missing a required field
Account[] accts = new List<Account>{
    new Account(Name='Account1'),
    new Account()};
Database.SaveResult[] srList = Database.insert(accts, false);

// Iterate through each returned result
for (Database.SaveResult sr : srList) {
    if (sr.isSuccess()) {
        // Operation was successful, so get the ID of the record that was processed
        System.debug('Successfully inserted account. Account ID: ' + sr.getId());
    }
    else {
        // Operation failed, so get all errors                
        for(Database.Error err : sr.getErrors()) {
            System.debug('The following error has occurred.');                    
            System.debug(err.getStatusCode() + ': ' + err.getMessage());
            System.debug('Account fields that affected this error: ' + err.getFields());
        }
    }
}
```

**See Also**  


-   [Error Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md)
-   [DuplicateError Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/duplicateerror/apex-class-database-duplicateerror.md)

## SaveResult Methods

The following are methods for `SaveResult`. All are instance methods.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns an array of one or more database error objects providing the error code and description. If no error occurred, returns an empty set.

-   **[getId()](#getid)**  


    Returns the ID of the sObject you were trying to insert or update.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to `true` if the DML operation was successful for this object, `false` otherwise.


### getErrors()

If an error occurred, returns an array of one or more database error objects providing the error code and description. If no error occurred, returns an empty set.

#### Signature

`public Database.Error[] getErrors()`



#### Return Value

Type: [Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/references/error/apex-methods-system-database-error.md#error-class)[]

### getId()

Returns the ID of the sObject you were trying to insert or update.

#### Signature

`public ID getId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Versioned Behavior Changes

In API version 53.0 and later, the method returns the sObject ID. However, if record locking fails during the update operation, the method returns a null value.

In API version 52.0 and earlier, the method returned a null value if the record wasn’t updated successfully.

### isSuccess()

Returns a Boolean that is set to `true` if the DML operation was successful for this object, `false` otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example

This example shows the code used to process duplicate records, which are detected when there is an unsuccessful save due to an error. This code is part of a custom application that implements duplicate management when users add a contact. See [DuplicateResult Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-datacloud/duplicateresult/apex-class-datacloud-duplicateresult.md#duplicateresult-class) to check out the entire sample applicaton.


```apex
if (!saveResult.isSuccess()) { ... }
```

