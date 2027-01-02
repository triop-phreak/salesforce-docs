---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33b3ec183b22660c974023917eeb63f5d390f2a2e244814077a3a1a9d3ed68a7
title: GetDeletedResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/getdeletedresult/apex-class-database-getdeletedresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-getdeletedresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12500f7f54c99287258a70fae1c99af82c6928bbdccc963c95d5af5cfd73d834
products:
  - Salesforce Platform
---

# GetDeletedResult Class

Contains the deleted records retrieved for a specific sObject type and time window.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

The `Database.getDeleted` method returns the deleted record information as a `Database.GetDeletedResult` object.

## GetDeletedResult Methods

The following are methods for `GetDeletedResult`. All are instance methods.

-   **[getDeletedRecords()](#getdeletedrecords)**  


    Returns a list of deleted records for the time window specified in the `Database.getDeleted` method call.

-   **[getEarliestDateAvailable()](#getearliestdateavailable)**  


    Returns the date in Coordinated Universal Time (UTC) of the earliest physically deleted object for the sObject type specified in `Database.getDeleted`.

-   **[getLatestDateCovered()](#getlatestdatecovered)**  


    Returns the date in Coordinated Universal Time (UTC) of the last date covered in the `Database.getDeleted` call.


### getDeletedRecords()

Returns a list of deleted records for the time window specified in the `Database.getDeleted` method call.

#### Signature

`public List<Database.DeletedRecord> getDeletedRecords()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Database.DeletedRecord](https://developer.salesforce.com/docs/platform/apex-ref/references/deletedrecord/apex-class-database-deletedrecord.md#deletedrecord-class)>

### getEarliestDateAvailable()

Returns the date in Coordinated Universal Time (UTC) of the earliest physically deleted object for the sObject type specified in `Database.getDeleted`.

#### Signature

`public Date getEarliestDateAvailable()`



#### Return Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

### getLatestDateCovered()

Returns the date in Coordinated Universal Time (UTC) of the last date covered in the `Database.getDeleted` call.

#### Signature

`public Date getLatestDateCovered()`



#### Return Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

#### Usage

If there is a value, it is less than or equal to the _endDate_ argument of `Database.getDeleted`. A value here indicates that, for safety, you should use this value for the _startDate_ of your next call to capture the changes that started after this date but didn’t complete before _endDate_ and were, therefore, not returned in the previous call.

