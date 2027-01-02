---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd251aa76e0b2e35cfc2149bf8b176755a5b1c927824f13021038493675169ab
title: SObjectAccessDecision Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/sobjectaccessdecision/apex-class-system-sobjectaccessdecision.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-sobjectaccessdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 569e0a5ddd13423c4459d3ea89adf106cf2191ec46318651e9f43eaac0fa9f9a
products:
  - Salesforce Platform
---

# SObjectAccessDecision Class

Contains the results of a call to the [Security.stripInaccessible](https://developer.salesforce.com/docs/platform/apex-ref/references/security/apex-class-system-security.md#stripinaccessibleaccesschecktype-sourcerecords-enforcerootobjectcrud) method and methods to retrieve those results.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

-   **[SObjectAccessDecision Methods](#sobjectaccessdecision-methods)**  


## SObjectAccessDecision Methods

The following are methods for `SObjectAccessDecision`.

-   **[getModifiedIndexes()](#getmodifiedindexes)**  


    Returns the indexes of sObjects that are modified by the [stripInaccessible](https://developer.salesforce.com/docs/platform/apex-ref/references/security/apex-class-system-security.md#stripinaccessibleaccesschecktype-sourcerecords-enforcerootobjectcrud) method.

-   **[getRecords()](#getrecords)**  


    Returns a list of new sObjects that are identical to the source records, except that they are stripped of fields that fail the field-level security check for the current user.

-   **[getRemovedFields()](#getremovedfields)**  


    Returns a map of sObject types to their corresponding inaccessible fields. The map key is a string representation of the sObject type. The map value is a set of strings, which denote the fields names that are inaccessible.


### `getModifiedIndexes()`

Returns the indexes of sObjects that are modified by the [stripInaccessible](https://developer.salesforce.com/docs/platform/apex-ref/references/security/apex-class-system-security.md#stripinaccessibleaccesschecktype-sourcerecords-enforcerootobjectcrud) method.

#### Signature

`public Set<Integer> getModifiedIndexes()`



#### Return Value

Type: [Set\<Integer>](https://developer.salesforce.com/docs/platform/apex-ref/references/set/apex-methods-system-set.md#set-class)

A set of unsigned integers that represent the row indexes of the modified sObjects.

#### Example

In this example, the user doesn’t have permission to update the `AnnualRevenue` field of an Account.


```apex
List<Account> accounts = new List<Account>{
    new Account(Name='Account1', AnnualRevenue=1000),
    new Account(Name='Account2')
};

// Strip fields that are not updatable
SObjectAccessDecision decision = Security.stripInaccessible(
    AccessType.UPDATABLE,
    accounts);

// Print stripped records
for (SObject strippedAccount : decision.getRecords()) {
    System.debug(strippedAccount);
}

// Print modified indexes
System.debug(decision.getModifiedIndexes());
```

### `getRecords()`

Returns a list of new sObjects that are identical to the source records, except that they are stripped of fields that fail the field-level security check for the current user.

#### Usage

The [stripInaccessible](https://developer.salesforce.com/docs/platform/apex-ref/references/security/apex-class-system-security.md#stripinaccessibleaccesschecktype-sourcerecords-enforcerootobjectcrud) method performs field-level access check for the source records in the context of the current user’s operation. The `getRecords()` method returns the new records that contain only the fields that the current user has access to.

#### Signature

`public List<SObject> getRecords()`



#### Return Value

Type: [List\<SObject>](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)

Even if the result list contains only one sObject, the return type is still a list (of size one).

#### Example

In this example, the user doesn’t have permission to update the `AnnualRevenue` field of an Account.


```apex
List<Account> accounts = new List<Account>{
    new Account(Name='Account1', AnnualRevenue=1000),
    new Account(Name='Account2')
};

// Strip fields that are not updatable
SObjectAccessDecision decision = Security.stripInaccessible(
    AccessType.UPDATABLE,
    accounts);

// Print stripped records
for (SObject strippedAccount : decision.getRecords()) {
    System.debug(strippedAccount);
}
```

### getRemovedFields()

Returns a map of sObject types to their corresponding inaccessible fields. The map key is a string representation of the sObject type. The map value is a set of strings, which denote the fields names that are inaccessible.

#### Signature

`public Map<String,Set<String>> getRemovedFields()`



#### Return Value

Type: [Map\<String,Set\<String>>](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)

#### Example

In this example, the user doesn’t have permission to update the `AnnualRevenue` field of an Account.


```apex
List<Account> accounts = new List<Account>{
    new Account(Name='Account1', AnnualRevenue=1000),
    new Account(Name='Account2')
};

// Strip fields that are not updatable
SObjectAccessDecision decision = Security.stripInaccessible(
    AccessType.UPDATABLE,
    accounts);

// Print stripped records
for (SObject strippedAccount : decision.getRecords()) {
    System.debug(strippedAccount);
}
// Print removed fields
System.debug(decision.getRemovedFields());
```

