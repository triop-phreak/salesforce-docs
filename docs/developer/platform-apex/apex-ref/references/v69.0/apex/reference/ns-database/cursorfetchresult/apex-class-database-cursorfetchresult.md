---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5916e0144154e635a842ef3fa7aa24d83fec20d3d779b936c1a3635cabb5aa8
title: CursorFetchResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/cursorfetchresult/apex-class-database-cursorfetchresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-cursorfetchresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e8d403d4472f40ff3111e60da99546826386025c24eaec22457478e064cc8cd
products:
  - Salesforce Platform
---

# CursorFetchResult Class

This class encapsulates the result of a `PaginationCursor.fetchPage()` call. It contains methods that get the rows for the current page, the start index of the next page, and the number of deleted rows skipped during the fetch operation. It also contains a method that indicates whether the pagination cursor has fetched all available rows in the result set.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

-   **[CursorFetchResult Methods](#cursorfetchresult-methods)**  


## CursorFetchResult Methods

The following are methods for `CursorFetchResult`.

-   **[getNextIndex()](#getnextindex)**  


    Gets the start index required to fetch the next page of results. Use this value as the _start_ parameter in the call to `PaginationCursor.fetchPage(start, pageSize)` to fetch the next page of results.

-   **[getNumDeletedRecords()](#getnumdeletedrecords)**  


    Gets the number of deleted rows that were skipped during the fetch operation.

-   **[getRecords()](#getrecords)**  


    Gets the list of records that comprise the rows on the current page.

-   **[isDone()](#isdone)**  


    Returns `true` if the pagination cursor has reached either the page size passed to `PaginationCursor.fetchPage(start, pageSize)` or the end of the result set. Otherwise returns `false`.


### `getNextIndex()`

Gets the start index required to fetch the next page of results. Use this value as the _start_ parameter in the call to `PaginationCursor.fetchPage(start, pageSize)` to fetch the next page of results.

#### Signature

`public Integer getNextIndex()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `getNumDeletedRecords()`

Gets the number of deleted rows that were skipped during the fetch operation.

#### Signature

`public Integer getNumDeletedRecords()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `getRecords()`

Gets the list of records that comprise the rows on the current page.

#### Signature

`public List<SObject> getRecords()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)>

The list of sObjects from the SOQL query for the current page.

### `isDone()`

Returns `true` if the pagination cursor has reached either the page size passed to `PaginationCursor.fetchPage(start, pageSize)` or the end of the result set. Otherwise returns `false`.

#### Signature

`public Boolean isDone()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

**See Also**  


-   [getPaginationCursor(query, accessLevel)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/database/apex-methods-system-database.md#getpaginationcursorquery-accesslevel)
-   [PaginationCursor Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/paginationcursor/apex-class-database-paginationcursor.md)
-   [*Apex Developer Guide*: Apex Cursors](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-cursors.html)

