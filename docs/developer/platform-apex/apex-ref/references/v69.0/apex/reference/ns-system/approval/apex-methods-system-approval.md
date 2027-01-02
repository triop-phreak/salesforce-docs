---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5596d2d37f0a0d88800417d888a142c9e3ee24ed9c2d2f914ee13f672a9a372a
title: Approval Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/approval/apex-methods-system-approval.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-approval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 188d4f59af6225565703f800fbf8895e6f42297f5f01c6e5a4c8ce5b6c1316c3
products:
  - Salesforce Platform
---

# Approval Class

Contains methods for processing approval requests and setting approval-process locks and unlocks on records.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Salesforce admins can edit locked records. Depending on your approval process configuration settings, an assigned approver can also edit locked records. Locks and unlocks that are set programmatically use the same record editability settings as other approval-process locks and unlocks.

Record locks and unlocks are treated as DML. They’re blocked before a callout, they count toward your DML limits, and if a failure occurs, they’re rolled back along with the rest of your transaction. To change this rollback behavior, use an `allOrNone` parameter.

Approval is also used as a namespace for the `ProcessRequest` and `ProcessResult` classes.

**See Also**  


-   [Approval Process Considerations](https://help.salesforce.com/HTViewHelpDoc?id=approvals_considerations.htm)

## Approval Methods

The following are methods for `Approval`. All methods are static.

-   **[isLocked(id)](#islockedid)**  


    Returns `true` if the record with the ID `id` is locked, or `false` if it’s not.

-   **[isLocked(ids)](#islockedids)**  


    Returns a map of record IDs and their lock statuses. If the record is locked the status is `true`. If the record is not locked the status is `false`.

-   **[isLocked(sobject)](#islockedsobject)**  


    Returns `true` if the `sobject` record is locked, or `false` if it’s not.

-   **[isLocked(sobjects)](#islockedsobjects)**  


    Returns a map of record IDs to lock statuses. If the record is locked the status is `true`. If the record is not locked the status is `false`.

-   **[lock(recordId)](#lockrecordid)**  


    Locks an object, and returns the lock results.

-   **[lock(recordIds)](#lockrecordids)**  


    Locks a set of objects, and returns the lock results, including failures.

-   **[lock(recordToLock)](#lockrecordtolock)**  


    Locks an object, and returns the lock results.

-   **[lock(recordsToLock)](#lockrecordstolock)**  


    Locks a set of objects, and returns the lock results, including failures.

-   **[lock(recordId, allOrNothing)](#lockrecordid-allornothing)**  


    Locks an object, with the option for partial success, and returns the lock result.

-   **[lock(recordIds, allOrNothing)](#lockrecordids-allornothing)**  


    Locks a set of objects, with the option for partial success. It returns the lock results, including failures.

-   **[lock(recordToLock, allOrNothing)](#lockrecordtolock-allornothing)**  


    Locks an object, with the option for partial success, and returns the lock result.

-   **[lock(recordsToLock, allOrNothing)](#lockrecordstolock-allornothing)**  


    Locks a set of objects, with the option for partial success. It returns the lock results, including failures.

-   **[process(approvalRequest)](#processapprovalrequest)**  


    Submits a new approval request and approves or rejects existing approval requests.

-   **[process(approvalRequest, allOrNone)](#processapprovalrequest-allornone)**  


    Submits a new approval request and approves or rejects existing approval requests.

-   **[process(approvalRequests)](#processapprovalrequests)**  


    Submits a list of new approval requests, and approves or rejects existing approval requests.

-   **[process(approvalRequests, allOrNone)](#processapprovalrequests-allornone)**  


    Submits a list of new approval requests, and approves or rejects existing approval requests.

-   **[unlock(recordId)](#unlockrecordid)**  


    Unlocks an object, and returns the unlock results.

-   **[unlock(recordIds)](#unlockrecordids)**  


    Unlocks a set of objects, and returns the unlock results, including failures.

-   **[unlock(recordToUnlock)](#unlockrecordtounlock)**  


    Unlocks an object, and returns the unlock results.

-   **[unlock(recordsToUnlock)](#unlockrecordstounlock)**  


    Unlocks a set of objects, and returns the unlock results, including failures.

-   **[unlock(recordId, allOrNothing)](#unlockrecordid-allornothing)**  


    Unlocks an object, with the option for partial success, and returns the unlock result.

-   **[unlock(recordIds, allOrNothing)](#unlockrecordids-allornothing)**  


    Unlocks a set of objects, with the option for partial success. It returns the unlock results, including failures.

-   **[unlock(recordToUnlock, allOrNothing)](#unlockrecordtounlock-allornothing)**  


    Unlocks an object, with the option for partial success, and returns the unlock result.

-   **[unlock(recordsToUnlock, allOrNothing)](#unlockrecordstounlock-allornothing)**  


    Unlocks a set of objects, with the option for partial success. It returns the unlock results, including failures.


### isLocked(id)

Returns `true` if the record with the ID `id` is locked, or `false` if it’s not.

#### Signature

`public static Boolean isLocked(Id id)`



#### Parameters

-   **_id_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) The ID of the record whose lock or unlock status is in question.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### isLocked(ids)

Returns a map of record IDs and their lock statuses. If the record is locked the status is `true`. If the record is not locked the status is `false`.

#### Signature

`public static Map<Id,Boolean> isLocked(List<Id> ids)`



#### Parameters

-   **_ids_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\> The IDs of the records whose lock or unlock statuses are in question.

#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class),[Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)>

### isLocked(sobject)

Returns `true` if the `sobject` record is locked, or `false` if it’s not.

#### Signature

`public static Boolean isLocked(SObject sobject)`



#### Parameters

-   **_sobject_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) The record whose lock or unlock status is in question.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### isLocked(sobjects)

Returns a map of record IDs to lock statuses. If the record is locked the status is `true`. If the record is not locked the status is `false`.

#### Signature

`public static Map<Id,Boolean> isLocked(List<SObject> sobjects)`



#### Parameters

-   **_sobjects_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\> The records whose lock or unlock statuses are in question.

#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class),[Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)>

### lock(recordId)

Locks an object, and returns the lock results.

#### Signature

`public static Approval.LockResult lock(Id recordId)`



#### Parameters

-   **_recordId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) ID of the object to lock.

#### Return Value

Type: [Approval.LockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)

### lock(recordIds)

Locks a set of objects, and returns the lock results, including failures.

#### Signature

`public static List<Approval.LockResult> lock(List<Id> ids)`



#### Parameters

-   **_ids_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\> IDs of the objects to lock.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Approval.LockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)>

### lock(recordToLock)

Locks an object, and returns the lock results.

#### Signature

`public static Approval.LockResult lock(SObject recordToLock)`



#### Parameters

-   **_recordToLock_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

#### Return Value

Type: [Approval.LockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)

### lock(recordsToLock)

Locks a set of objects, and returns the lock results, including failures.

#### Signature

`public static List<Approval.LockResult> lock(List<SObject> recordsToLock)`



#### Parameters

-   **_recordsToLock_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Approval.LockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)>

### lock(recordId, allOrNothing)

Locks an object, with the option for partial success, and returns the lock result.

#### Signature

`public static Approval.LockResult lock(Id recordId, Boolean allOrNothing)`



#### Parameters

-   **_recordId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) ID of the object to lock.
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that you can use to verify which records succeeded, which failed, and why.

#### Return Value

Type: [Approval.LockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)

### lock(recordIds, allOrNothing)

Locks a set of objects, with the option for partial success. It returns the lock results, including failures.

#### Signature

`public static List<Approval.LockResult> lock(List<Id> recordIds, Boolean allOrNothing)`



#### Parameters

-   **_recordIds_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\> IDs of the objects to lock.
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that you can use to verify which records succeeded, which failed, and why.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Approval.LockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)>

### lock(recordToLock, allOrNothing)

Locks an object, with the option for partial success, and returns the lock result.

#### Signature

`public static Approval.LockResult lock(SObject recordToLock, Boolean allOrNothing)`



#### Parameters

-   **_recordToLock_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that you can use to verify which records succeeded, which failed, and why.

#### Return Value

Type: [Approval.LockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)

### lock(recordsToLock, allOrNothing)

Locks a set of objects, with the option for partial success. It returns the lock results, including failures.

#### Signature

`public static List<Approval.LockResult> lock(List<SObject> recordsToLock, Boolean allOrNothing)`



#### Parameters

-   **_recordsToLock_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that you can use to verify which records succeeded, which failed, and why.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Approval.LockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/lockresult/apex-class-approval-lockresult.md#lockresult-class)>

### process(approvalRequest)

Submits a new approval request and approves or rejects existing approval requests.

#### Signature

`public static Approval.ProcessResult process(Approval.ProcessRequest approvalRequest)`



#### Parameters

-   **_approvalRequest_**: Type: [Approval.ProcessRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/processrequest/apex-processrequest.md#processrequest-class)

#### Return Value

Type: [Approval.ProcessResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/processresult/apex-processresult.md#processresult-class)

#### Example


```apex
// Insert an account

Account a = new Account(Name='Test',
                     annualRevenue=100.0);

insert as user a;

// Create an approval request for the account
Approval.ProcessSubmitRequest req1 = 
      new Approval.ProcessSubmitRequest();
req1.setObjectId(a.id);

// Submit the approval request for the account
Approval.ProcessResult result = 
                   Approval.process(req1);

```

### process(approvalRequest, allOrNone)

Submits a new approval request and approves or rejects existing approval requests.

#### Signature

`public static Approval.ProcessResult process(Approval.ProcessRequest approvalRequest, Boolean allOrNone)`



#### Parameters

-   **_approvalRequest_**: [Approval.ProcessRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/processrequest/apex-processrequest.md#processrequest-class)
-   **_allOrNone_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) The optional _allOrNone_ parameter specifies whether the operation allows for partial success. If you specify `false` for this parameter and an approval fails, the remainder of the approval processes can still succeed.

#### Return Value

[Approval.ProcessResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/processresult/apex-processresult.md#processresult-class)

### process(approvalRequests)

Submits a list of new approval requests, and approves or rejects existing approval requests.

#### Signature

`public static Approval.ProcessResult [] process(Approval.ProcessRequest[] approvalRequests)`



#### Parameters

-   **_approvalRequests_**: [Approval.ProcessRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/processrequest/apex-processrequest.md#processrequest-class) []

#### Return Value

[Approval.ProcessResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/processresult/apex-processresult.md#processresult-class) []

### process(approvalRequests, allOrNone)

Submits a list of new approval requests, and approves or rejects existing approval requests.

#### Signature

`public static Approval.ProcessResult [] process(Approval.ProcessRequest[] approvalRequests, Boolean allOrNone)`



#### Parameters

-   **_approvalRequests_**: [Approval.ProcessRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/processrequest/apex-processrequest.md#processrequest-class) []
-   **_allOrNone_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) The optional _allOrNone_ parameter specifies whether the operation allows for partial success. If you specify `false` for this parameter and an approval fails, the remainder of the approval processes can still succeed.

#### Return Value

[Approval.ProcessResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/processresult/apex-processresult.md#processresult-class) []

### unlock(recordId)

Unlocks an object, and returns the unlock results.

#### Signature

`public static Approval.UnlockResult unlock(Id recordId)`



#### Parameters

-   **_recordId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) ID of the object to unlock.

#### Return Value

Type: [Approval.UnlockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)

### unlock(recordIds)

Unlocks a set of objects, and returns the unlock results, including failures.

#### Signature

`public static List<Approval.UnlockResult> unlock(List<Id> recordIds)`



#### Parameters

-   **_recordIds_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\> IDs of the objects to unlock.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Approval.UnlockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)>

### unlock(recordToUnlock)

Unlocks an object, and returns the unlock results.

#### Signature

`public static Approval.UnlockResult unlock(SObject recordToUnlock)`



#### Parameters

-   **_recordToUnlock_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

#### Return Value

Type: [Approval.UnlockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)

### unlock(recordsToUnlock)

Unlocks a set of objects, and returns the unlock results, including failures.

#### Signature

`public static List<Approval.UnlockResult> unlock(List<SObject> recordsToUnlock)`



#### Parameters

-   **_recordsToUnlock_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Approval.UnlockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)>

### unlock(recordId, allOrNothing)

Unlocks an object, with the option for partial success, and returns the unlock result.

#### Signature

`public static Approval.UnlockResult unlock(Id recordId, Boolean allOrNothing)`



#### Parameters

-   **_recordId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) ID of the object to lock.
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that you can use to verify which records succeeded, which failed, and why.

#### Return Value

Type: [Approval.UnlockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)

### unlock(recordIds, allOrNothing)

Unlocks a set of objects, with the option for partial success. It returns the unlock results, including failures.

#### Signature

`public static List<Approval.UnlockResult> unlock(List<Id> recordIds, Boolean allOrNothing)`



#### Parameters

-   **_recordIds_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\> IDs of the objects to unlock.
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that you can use to verify which records succeeded, which failed, and why.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Approval.UnlockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)>

### unlock(recordToUnlock, allOrNothing)

Unlocks an object, with the option for partial success, and returns the unlock result.

#### Signature

`public static Approval.UnlockResult unlock(SObject recordToUnlock, Boolean allOrNothing)`



#### Parameters

-   **_recordToUnlock_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that you can use to verify which records succeeded, which failed, and why.

#### Return Value

Type: [Approval.UnlockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)

### unlock(recordsToUnlock, allOrNothing)

Unlocks a set of objects, with the option for partial success. It returns the unlock results, including failures.

#### Signature

`public static List<Approval.UnlockResult> unlock(List<SObject> recordsToUnlock, Boolean allOrNothing)`



#### Parameters

-   **_recordsToUnlock_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\>
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that you can use to verify which records succeeded, which failed, and why.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Approval.UnlockResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-approval/unlockresult/apex-class-approval-unlockresult.md#unlockresult-class)>

