---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c212ec03fc5af4dc6b8c4e0dc662567bacfb873963b20b5e66ab1cd706cab83
title: FindDuplicatesResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datacloud/findduplicatesresult/apex-class-datacloud-findduplicatesresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datacloud-findduplicatesresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 526983ed26a168e22508f7f6604b3a53e7ebd1d1c51e4a21cf850e201a317816
products:
  - Salesforce Platform
---

# FindDuplicatesResult Class

Output for rule-based searches for duplicate records. `FindDuplicatesResult` contains results of detecting duplicates using instances of `FindDuplicates` or `FindDuplicatesByIds` classes.

## Namespace

[Datacloud](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datacloud.md)

-   **[FindDuplicatesResult Properties](#findduplicatesresult-properties)**  

-   **[FindDuplicatesResult Methods](#findduplicatesresult-methods)**  


## FindDuplicatesResult Properties

The following are properties for `FindDuplicatesResult`.

-   **[duplicateresults](#duplicateresults)**  


    A list of `DuplicateResult` objects representing the results of calling `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)`. Elements in the list correspond to sObjects or IDs in the input list.

-   **[errors](#errors)**  


    A list of `Database.Error` objects holding errors resulting from calling `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)`.

-   **[success](#success)**  


    Boolean signifying whether the call to `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)` was successful.


### duplicateresults

A list of `DuplicateResult` objects representing the results of calling `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)`. Elements in the list correspond to sObjects or IDs in the input list.

#### Signature

`public List<Datacloud.DuplicateResult> duplicateresults`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[DuplicateResult](https://developer.salesforce.com/docs/platform/apex-ref/references/duplicateresult/apex-class-datacloud-duplicateresult.md#duplicateresult-class)>

### errors

A list of `Database.Error` objects holding errors resulting from calling `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)`.

#### Signature

`public List<Database.Error> errors {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md#error-class)>

### success

Boolean signifying whether the call to `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)` was successful.

#### Signature

`public Boolean success {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

## FindDuplicatesResult Methods

The following are methods for `FindDuplicatesResult`.

-   **[getDuplicateResults()](#getduplicateresults)**  


    Returns a list of `DuplicateResult` objects representing the results of calling `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)`. Elements in the list correspond to sObjects or IDs in the input list.

-   **[getErrors()](#geterrors)**  


    Returns a list of `DatabaseError` objects containing errors resulting from calling `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)`, if errors were encountered.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean signifying whether the call to `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)` was successful.


### getDuplicateResults()

Returns a list of `DuplicateResult` objects representing the results of calling `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)`. Elements in the list correspond to sObjects or IDs in the input list.

#### Example


```apex
Account acct = new Account(name='Salesforce');
List<Account> acctList = new List<Account>();
acctList.add(acct);

Datacloud.FindDuplicatesResult[] results = Datacloud.FindDuplicates.findDuplicates(acctList);
for (Datacloud.FindDuplicatesResult findDupeResult : results) {
  for (Datacloud.DuplicateResult dupeResult : findDupeResult.getDuplicateResults()) {
    for (Datacloud.MatchResult matchResult : dupeResult.getMatchResults()) {
      for (Datacloud.MatchRecord matchRecord : matchResult.getMatchRecords()) {
          System.debug('Duplicate Record: ' + matchRecord.getRecord());
      }
    }
  }
}
```

#### Signature

`public List<Datacloud.DuplicateResult> getDuplicateResults()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[DuplicateResult](https://developer.salesforce.com/docs/platform/apex-ref/references/duplicateresult/apex-class-datacloud-duplicateresult.md#duplicateresult-class)>

### getErrors()

Returns a list of `DatabaseError` objects containing errors resulting from calling `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)`, if errors were encountered.

#### Signature

`public List<Database.Error> getErrors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md#error-class)>

### isSuccess()

Returns a Boolean signifying whether the call to `FindDuplicates.findDuplicates(sObjects)` or `FindDuplicatesByIds.findDuplicatesByIds(ids)` was successful.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

