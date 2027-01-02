---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 688fcd97852c027ef3c9409967630dbe5118cc07780e698287384228abb2b5a4
title: GetUpdatedResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/getupdatedresult/apex-class-database-getupdatedresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-getupdatedresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a7fa8664042a2b600d5137adbd6d003b66c74a185d5a7dde0ef64944e58439a
products:
  - Salesforce Platform
---

# GetUpdatedResult Class

Contains the result for the `Database.getUpdated` method call.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

Use the methods in this class to obtain detailed information about the updated records returned by `Database.getUpdated` for a specific time window.

## GetUpdatedResult Methods

The following are methods for `GetUpdatedResult`. All are instance methods.

-   **[getIds()](#getids)**  


    Returns the IDs of records updated within the time window specified in the `Database.getUpdated` method.

-   **[getLatestDateCovered()](#getlatestdatecovered)**  


    Returns the date in Coordinated Universal Time (UTC) of the last date covered in the `Database.getUpdated` call.


### getIds()

Returns the IDs of records updated within the time window specified in the `Database.getUpdated` method.

#### Signature

`public List<Id> getIds()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)>

### getLatestDateCovered()

Returns the date in Coordinated Universal Time (UTC) of the last date covered in the `Database.getUpdated` call.

#### Signature

`public Date getLatestDateCovered()`



#### Return Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

