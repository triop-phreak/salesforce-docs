---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb89fa7db80f1da45c285fa4e72d9470bc5977cc3614e699e78685b5de00d940
title: Locking Statements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/langcon-apex-locking-statements.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-locking-statements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8766839b779224268779bc7cc14b1c1edff0ffd39400714f737d66d8ee0a2c18
products:
  - Salesforce Platform
---

# Locking Statements

In Apex, you can use `FOR UPDATE` to lock sObject records while they’re being updated in order to prevent race conditions and other thread safety problems.

While an sObject record is locked, no other client or user is allowed to make updates either through code or the Salesforce user interface. The client locking the records can perform logic on the records and make updates with the guarantee that the locked records won’t be changed by another client during the lock period. The lock gets released when the transaction completes.

To lock a set of sObject records in Apex, embed the keywords `FOR UPDATE` after any inline SOQL statement. For example, the following statement, in addition to querying for two accounts, also locks the accounts that are returned:



```apex
Account [] accts = [SELECT Id FROM Account WITH USER_MODE LIMIT 2 FOR UPDATE];
```

**note:** You can’t use the `ORDER BY` keywords in any SOQL query that uses locking.

## Locking Considerations

- While the records are locked by a client, the locking client can modify their field values in the database in the same transaction. Other clients have to wait until the transaction completes and the records are no longer locked before being able to update the same records. Other clients can still query the same records while they’re locked.
- If you attempt to lock a record currently locked by another client, your process waits a maximum of 10 seconds for the lock to be released before acquiring a new lock. If the wait time exceeds 10 seconds, a `QueryException` is thrown. Similarly, if you attempt to update a record currently locked by another client and the lock isn’t released within a maximum of 10 seconds, a `DmlException` is thrown.
- If a client attempts to modify a locked record, the update operation can succeed if the lock gets released within a short amount of time after the update call was made. In this case, it’s possible that the updates overwrite changes made by the locking client if the second client obtained an old copy of the record. To prevent the overwrite from happening, the second client must lock the record first. The locking process returns a fresh copy of the record from the database through the `SELECT` statement. The second client can use this copy to make new updates.
- The record locks that are obtained in Apex via `FOR UPDATE` clause are automatically released when making callouts. The information is logged in the debug log and the logged message includes the most recently locked entity type. For example: `FOR_UPDATE_LOCKS_RELEASE FOR UPDATE locks released due to a callout. The most recent lock was Account.` Use caution while making callouts in contexts where `FOR UPDATE` queries could have been previously executed.
- When you perform a DML operation on one record, related records are locked in addition to the record in question.

**warning:** Use care when setting locks in your Apex code. See [Avoiding Deadlocks](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-deadlocks.md#avoiding-deadlocks).
