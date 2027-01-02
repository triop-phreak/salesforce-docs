---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50088a069362fdf6f2d359bb536a95eee8ce832ccbeb91d3b4ef2a9dd96bf6cf
title: MergeResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/mergeresult/apex-class-database-mergeresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-mergeresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62dc70600b5e9e8663da8771117d189d981d3ae6cc7a529afe90f34acfb9c25f
products:
  - Salesforce Platform
---

# MergeResult Class

Contains the result of a merge Database method operation.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

The `Database.merge` method returns a `Database.MergeResult` object for each merged record.

## MergeResult Methods

The following are methods for `MergeResult`. All are instance methods.

-   **[getErrors()](#geterrors)**  


    Returns a list of `Database.Error` objects representing the errors encountered, if any, during a merge operation using the `Database.merge` method. If no error occurred, returns null.

-   **[getId()](#getid)**  


    Returns the ID of the master record into which other records were merged.

-   **[getMergedRecordIds()](#getmergedrecordids)**  


    Returns the IDs of the records merged into the master record.

-   **[getUpdatedRelatedIds()](#getupdatedrelatedids)**  


    Returns the IDs of all related records that were reparented as a result of the merge that are viewable by the user sending the merge call.

-   **[isSuccess()](#issuccess)**  


    Indicates whether the merge was successful (`true`) or not (`false`).


### getErrors()

Returns a list of `Database.Error` objects representing the errors encountered, if any, during a merge operation using the `Database.merge` method. If no error occurred, returns null.

#### Signature

`public List<Database.Error> getErrors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/references/error/apex-methods-system-database-error.md#error-class)>

### getId()

Returns the ID of the master record into which other records were merged.

#### Signature

`public Id getId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getMergedRecordIds()

Returns the IDs of the records merged into the master record.

#### Signature

`public List<String> getMergedRecordIds()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### getUpdatedRelatedIds()

Returns the IDs of all related records that were reparented as a result of the merge that are viewable by the user sending the merge call.

#### Signature

`public List<String> getUpdatedRelatedIds()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### isSuccess()

Indicates whether the merge was successful (`true`) or not (`false`).

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

