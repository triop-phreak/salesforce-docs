---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 345b5f074be2afd5536da6e8c8e51495b5b2b5ab6a74d17c24d794d2f03af91e
title: PaginationCursor Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/paginationcursor/apex-class-database-paginationcursor.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-paginationcursor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6e2b45c28f353ab5aebf6877141396d74290ff353c573d24fc59669a1a81276
products:
  - Salesforce Platform
---

# PaginationCursor Class

This class represents a pagination cursor that can traverse a SOQL query result set. It contains methods that fetch rows by page. It also contains a method that returns the total number of rows in the result set.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

A pagination cursor is created when a SOQL query is executed on a [`Database.getPaginationCursor()`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/database/apex-methods-system-database.md#getpaginationcursorquery-accesslevel) or a [`Database.getPaginationCursorWithBinds()`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/database/apex-methods-system-database.md#getpaginationcursorwithbindsquery-bindmap-accesslevel) call. When the SOQL query is invoked, the corresponding rows are returned from the pagination cursor.

Use a pagination cursor for traversing human-viewable data, such as a list of records in a UI. The maximum number of rows per pagination cursor is 100,000, regardless of whether the operation is synchronous or asynchronous.

For a comparison between pagination cursors and standard cursors, see [Apex Cursors](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-cursors.html) in the *Apex Developer Guide*.

For Apex pagination cursor limits, see [Execution Governors and Limits ](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html)in the *Apex Developer Guide*.

-   **[PaginationCursor Methods](#paginationcursor-methods)**  


## PaginationCursor Methods

The following are methods for `PaginationCursor`.

-   **[fetchDeleted(start, pageSize)](#fetchdeletedstart-pagesize)**  


    Fetches the number of deleted rows within the specified range. The method counts only rows deleted after the creation of the pagination cursor. Calling the `PaginationCursor.fetchDeleted()` method counts against the SOQL query limit, and the rows fetched count against the SOQL query row limit.

-   **[fetchPage(start, pageSize)](#fetchpagestart-pagesize)**  


    Fetches a page of rows from the result set. By default, the method skips rows deleted after the creation of the pagination cursor. The method also returns information used to fetch the next page. Calling the `PaginationCursor.fetchPage()` method counts against the SOQL query limit, and the rows fetched count against the SOQL query row limit.

-   **[getNumRecords()](#getnumrecords)**  


    Gets the total number of rows in the SOQL query result set.


### `fetchDeleted(start, pageSize)`

Fetches the number of deleted rows within the specified range. The method counts only rows deleted after the creation of the pagination cursor. Calling the `PaginationCursor.fetchDeleted()` method counts against the SOQL query limit, and the rows fetched count against the SOQL query row limit.

#### Signature

`public Integer fetchDeleted(Integer start, Integer pageSize)`



#### Parameters

-   **_start_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The zero-based index from which to begin checking for deleted rows.
-   **_pageSize_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The number of rows to check, beginning at the _start_ index.

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `fetchPage(start, pageSize)`

Fetches a page of rows from the result set. By default, the method skips rows deleted after the creation of the pagination cursor. The method also returns information used to fetch the next page. Calling the `PaginationCursor.fetchPage()` method counts against the SOQL query limit, and the rows fetched count against the SOQL query row limit.

#### Signature

`public Database.CursorFetchResult fetchPage(Integer start, Integer pageSize)`



#### Parameters

-   **_start_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The zero-based index from which to begin fetching rows.
-   **_pageSize_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The maximum number of rows to include on the current page.

#### Return Value

Type: [Database.CursorFetchResult](https://developer.salesforce.com/docs/platform/apex-ref/references/cursorfetchresult/apex-class-database-cursorfetchresult.md#cursorfetchresult-class)

Contains the rows for the current page and the information used to fetch the next page.

### `getNumRecords()`

Gets the total number of rows in the SOQL query result set.

#### Signature

`public Integer getNumRecords()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

**See Also**  


-   [getPaginationCursor(query, accessLevel)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/database/apex-methods-system-database.md#getpaginationcursorquery-accesslevel)
-   [CursorFetchResult Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/cursorfetchresult/apex-class-database-cursorfetchresult.md)
-   [*Apex Developer Guide*: Apex Cursors](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-cursors.html)

