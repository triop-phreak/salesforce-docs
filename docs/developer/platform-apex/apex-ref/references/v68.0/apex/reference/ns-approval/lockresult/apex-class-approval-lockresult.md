---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ae88d5154457c8f5e6786cd7b168f29b27da05d7cb7bd2aedeba9457823b2e6
title: LockResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-approval/lockresult/apex-class-approval-lockresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-approval-lockresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 682d43bfbe5c7eaed5831f228bbb980d78d04fd4f13950290930613815849fdb
products:
  - Salesforce Platform
---

# LockResult Class

The result of a record lock returned by a `System.Approval.lock()` method.

## Namespace

[Approval](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-approval.md)

## Usage

The `System.Approval.lock()` methods return Approval.LockResult objects. Each element in a LockResult array corresponds to an element in the ID or sObject array passed as a parameter to a `lock` method. The first element in the LockResult array corresponds to the first element in the ID or sObject array, the second element corresponds to the second element, and so on. If only one ID or sObject is passed in, the LockResult array contains a single element.

## Example

The following example obtains and iterates through the returned Approval.LockResult objects. It locks some queried accounts using `Approval.lock` with a `false` second parameter to allow partial processing of records on failure. Next, it iterates through the results to determine whether the operation was successful for each record. It writes the ID of every record that was processed successfully to the debug log, or writes error messages and failed fields of the failed records.


```apex
// Query the accounts to lock
Account[] accts = [SELECT Id from Account WHERE Name LIKE 'Acme%' WITH USER_MODE];
// Lock the accounts
Approval.LockResult[] lrList = Approval.lock(accts, false);

// Iterate through each returned result
for(Approval.LockResult lr : lrList) {
    if (lr.isSuccess()) {
        // Operation was successful, so get the ID of the record that was processed
        System.debug('Successfully locked account with ID: ' + lr.getId());
    }
    else {
        // Operation failed, so get all errors                
        for(Database.Error err : lr.getErrors()) {
            System.debug('The following error has occurred.');                    
            System.debug(err.getStatusCode() + ': ' + err.getMessage());
            System.debug('Account fields that affected this error: ' + err.getFields());
        }
    }
}
```

-   **[LockResult Methods](#lockresult-methods)**  


**See Also**  


-   [Approval Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/approval/apex-methods-system-approval.md)

## LockResult Methods

The following are methods for `LockResult`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns an array of one or more database error objects, providing the error code and description.

-   **[getId()](#getid)**  


    Returns the ID of the sObject you are trying to lock.

-   **[isSuccess()](#issuccess)**  


    A Boolean value that is set to `true` if the lock operation is successful for this object, or `false` otherwise.


### getErrors()

If an error occurred, returns an array of one or more database error objects, providing the error code and description.

#### Signature

`public List<Database.Error> getErrors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md#error-methods)>

### getId()

Returns the ID of the sObject you are trying to lock.

#### Signature

`public Id getId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Usage

If the field contains a value, the object was locked. If the field is empty, the operation was not successful.

### isSuccess()

A Boolean value that is set to `true` if the lock operation is successful for this object, or `false` otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

