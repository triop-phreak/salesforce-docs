---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e11b1ce7341f818ef20a7e647c6ab2c8c2d5161ddb61a81285e1c0d0c453b8e
title: UnlockResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-approval/unlockresult/apex-class-approval-unlockresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-approval-unlockresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6de2f21065624104804c8f7da2a7888fe6825289f8e2c4d34c981fefed9cdc42
products:
  - Salesforce Platform
---

# UnlockResult Class

The result of a record unlock, returned by a `System.Approval.unlock()` method.

## Namespace

[Approval](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-approval.md)

## Usage

The `System.Approval.unlock()` methods return Approval.UnlockResult objects. Each element in an UnlockResult array corresponds to an element in the ID or sObject array passed as a parameter to an `unlock` method. The first element in the UnlockResult array corresponds to the first element in the ID or sObject array, the second element corresponds to the second element, and so on. If only one ID or sObject is passed in, the UnlockResult array contains a single element.

## Example

The following example shows how to obtain and iterate through the returned Approval.UnlockResult objects. It locks some queried accounts using `Approval.unlock` with a `false` second parameter to allow partial processing of records on failure. Next, it iterates through the results to determine whether the operation was successful for each record. It writes the ID of every record that was processed successfully to the debug log, or writes error messages and failed fields of the failed records.


```apex
// Query the accounts to unlock
Account[] accts = [SELECT Id from Account WHERE Name LIKE 'Acme%' WITH USER_MODE];

for(Account acct:accts) {
   // Create an approval request for the account
   Approval.ProcessSubmitRequest req1 =
           new Approval.ProcessSubmitRequest();
   req1.setComments('Submitting request for approval.');
   req1.setObjectId(acct.id);

   // Submit the record to specific process and skip the criteria evaluation
   req1.setProcessDefinitionNameOrId('PTO_Request_Process');
   req1.setSkipEntryCriteria(true);

   // Submit the approval request for the account
   Approval.ProcessResult result = Approval.process(req1);

   // Verify the result
   Assert.isTrue(result.isSuccess());
}

// Unlock the accounts
Approval.UnlockResult[] urList = Approval.unlock(accts, false);

// Iterate through each returned result
for(Approval.UnlockResult ur : urList) {
    if (ur.isSuccess()) {
        // Operation was successful, so get the ID of the record that was processed
        System.debug('Successfully unlocked account with ID: ' + ur.getId());
    }
    else {
        // Operation failed, so get all errors                
        for(Database.Error err : ur.getErrors()) {
            System.debug('The following error has occurred.');                    
            System.debug(err.getStatusCode() + ': ' + err.getMessage());
            System.debug('Account fields that affected this error: ' + err.getFields());
        }
    }
}
```

-   **[UnlockResult Methods](#unlockresult-methods)**  


**See Also**  


-   [Approval Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/approval/apex-methods-system-approval.md)

## UnlockResult Methods

The following are methods for `UnlockResult`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns an array of one or more database error objects, providing the error code and description.

-   **[getId()](#getid)**  


    Returns the ID of the sObject you are trying to unlock.

-   **[isSuccess()](#issuccess)**  


    A Boolean value that is set to `true` if the unlock operation is successful for this object, or `false` otherwise.


### getErrors()

If an error occurred, returns an array of one or more database error objects, providing the error code and description.

#### Signature

`public List<Database.Error> getErrors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md#error-methods)>

### getId()

Returns the ID of the sObject you are trying to unlock.

#### Signature

`public Id getId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Usage

If the field contains a value, the object was unlocked. If the field is empty, the operation was not successfult.

### isSuccess()

A Boolean value that is set to `true` if the unlock operation is successful for this object, or `false` otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

