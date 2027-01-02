---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1c3478a8bb1ffced278f5c481351c4d1ed575801ee0546c1b652a68373870d2
title: Cursor Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/cursor/apex-class-database-cursor.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-cursor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05704a3e7a574d49880b28b589b8f6b0803030f110c114e64e100bab1cd80cb1
products:
  - Salesforce Platform
---

# Cursor Class

Contains methods to fetch records and to get the number of cursor rows returned from a SOQL query.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

A cursor is created when a SOQL query is executed on a `Database.getCursor()` or a `Database.getCursorWithBinds()` call. When the SOQL query is invoked, the corresponding rows are returned from the cursor. The maximum number of rows per cursor is 50 million, regardless of the operation being synchronous or asynchronous.

## Example


```apex
public with sharing class QueryChunkingQueueable implements Queueable {
    private Database.Cursor locator;
    private Integer position;

    public QueryChunkingQueueable() {
        locator = Database.getCursor(
            'SELECT Id FROM Contact WHERE LastActivityDate = LAST_N_DAYS:400',
            AccessLevel.USER_MODE);
        position = 0;
    }

    public void execute(QueueableContext ctx) {
        Integer remainingRows = locator.getNumRecords() - position;
        if (remainingRows == 0) {
            return; // Nothing to do
        }

        // Take the minimum of batch size and remaining rows to avoid over-fetching
        Integer fetchSize = Math.min(200, remainingRows);

        List<Contact> scope = locator.fetch(position, 200);
        position += scope.size();
        // do something, like archive or delete the scope list records
        if (position < locator.getNumRecords()) {
            // process the next chunk
            System.enqueueJob(this);
        }
    }
}

```

-   **[Cursor Methods](#cursor-methods)**  


## Cursor Methods

The following are methods for `Cursor`.

-   **[fetch(position, count)](#fetchposition-count)**  


    Fetches cursor rows that correspond to the offset position and the specified record count. The maximum number of rows per cursor is 50 million, regardless of whether the operation is synchronous or asynchronous. Calling the `Cursor.fetch()` method counts against the SOQL query limit, and the rows fetched count against the SOQL query row limit. You can make a maximum of 100 `Cursor.fetch()` calls per transaction.

-   **[getNumRecords()](#getnumrecords)**  


    Gets the number of rows returned in an Apex cursor from a `Cursor.fetch(position, count)` operation.


### `fetch(position, count)`

Fetches cursor rows that correspond to the offset position and the specified record count. The maximum number of rows per cursor is 50 million, regardless of whether the operation is synchronous or asynchronous. Calling the `Cursor.fetch()` method counts against the SOQL query limit, and the rows fetched count against the SOQL query row limit. You can make a maximum of 100 `Cursor.fetch()` calls per transaction.

#### Signature

`public static List<SObject> fetch(Integer position, Integer count)`



#### Parameters

-   **_position_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The offset position from which records are fetched.
-   **_count_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The number of sObjects to fetch from the cursor, up to a maximum of 2,000.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)>

The list of sObjects from the SOQL query, starting from the specified position.

### `getNumRecords()`

Gets the number of rows returned in an Apex cursor from a `Cursor.fetch(position, count)` operation.

#### Signature

`public static Integer getNumRecords()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

