---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1760c2872419fe9f7b4367eb37bea429d31b196660793bc4669dc725cebe221
title: SqlQueueable Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfsqlquery/sqlqueueable/apex-class-sfsqlquery-sqlqueueable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfsqlquery-sqlqueueable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8748ae11e9c66e1601e718b711255ae633491b4227dff4bc323d9da7b4dd3d5
products:
  - Salesforce Platform
---

# SqlQueueable Class

Abstract base class for executing long-running Data 360 SQL queries asynchronously in chained Queueable jobs. Implements `Queueable` and `Database.AllowsCallouts`. Create a concrete subclass that implements `processDataChunk()` to process each page of results and `chainNextJob()` to enqueue the next job when more data remains.

## Namespace

[sfsqlquery](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfsqlquery.md)

## Usage

The framework handles query submission, status polling, pagination, and job chaining automatically. Your subclass only needs to process data chunks and define how to chain the next job. Inside `processDataChunk()`, call `getRows()` to iterate results as `Row` objects, or `getPageOutput()` to access the raw `ConnectApi.QuerySqlPageOutput`. If you call `cancel()` inside `processDataChunk()`, the framework skips `chainNextJob()` automatically.

## Example

Define a concrete subclass and start a new query:


```apex
public with sharing class MyQueryJob extends sfsqlquery.SqlQueueable {
    public MyQueryJob(sfsqlquery.SqlStatement stmt) { super(stmt); }
    public MyQueryJob(sfsqlquery.QueryHandle handle) { super(handle); }

    public override void processDataChunk() {
        for (sfsqlquery.Row row : getRows()) {
            System.debug(row.getString('Name__c'));
        }
    }

    public override void chainNextJob(sfsqlquery.QueryHandle handle) {
        System.enqueueJob(new MyQueryJob(handle));
    }
}

// Start the job
sfsqlquery.SqlStatement stmt = sfsqlquery.SqlStatement.create('SELECT Id__c, Name__c FROM accounts__dlm', 'default');
System.enqueueJob(new MyQueryJob(stmt));
```

## SqlQueueable Constructors

The following are constructors for `SqlQueueable`.

### `SqlQueueable(handle)`

Creates a `SqlQueueable` subclass instance that resumes an in-progress query from a saved `QueryHandle`. Use this constructor in `chainNextJob()` to continue processing the next page.

#### Signature

`public SqlQueueable(sfsqlquery.QueryHandle handle)`



#### Parameters

-   **_handle_**:

    Type: [sfsqlquery.QueryHandle](https://developer.salesforce.com/docs/platform/apex-ref/references/queryhandle/apex-class-sfsqlquery-queryhandle.md#queryhandle-class) `QueryHandle` tracking

    the position and state of an in-progress query.


### `SqlQueueable(statement)`

Creates a `SqlQueueable` subclass instance from a `SqlStatement` to start a new query. Pass the constructed job to `System.enqueueJob()` to begin execution.

#### Signature

`public SqlQueueable(sfsqlquery.SqlStatement statement)`



#### Parameters

-   **_statement_**:

    Type: [sfsqlquery.SqlStatement](https://developer.salesforce.com/docs/platform/apex-ref/references/sqlstatement/apex-class-sfsqlquery-sqlstatement.md#sqlstatement-class) `SqlStatement` defining

    the query to execute.


## SqlQueueable Methods

The following are methods for `SqlQueueable`.

### `cancel()`

Cancels the current query. When called inside `processDataChunk()`, the framework automatically skips `chainNextJob()`, stopping further job chaining.

#### Signature

`public void cancel()`



#### Return Value

Type: void

#### Example

Cancel the query based on a condition:


```apex
public override void processDataChunk() {
    Integer errorCount = 0;
    for (sfsqlquery.Row row : getRows()) {
        try {
            // Process row
        } catch (Exception e) {
            errorCount++;
            if (errorCount > 10) {
                cancel();  // Stop processing after too many errors
                return;
            }
        }
    }
}
```

### `chainNextJob(handle)`

Abstract method called by the framework when more pages remain. Override this in your concrete subclass to enqueue the next job, passing the provided `QueryHandle` to the next job's constructor.

#### Signature

`public abstract void chainNextJob(sfsqlquery.QueryHandle handle)`



#### Parameters

-   **_handle_**:

    Type: [sfsqlquery.QueryHandle](https://developer.salesforce.com/docs/platform/apex-ref/references/queryhandle/apex-class-sfsqlquery-queryhandle.md#queryhandle-class) `QueryHandle` tracking

    the current query state, including position for the next page. Pass this to your next job's constructor.


#### Return Value

Type: void

### `getColumnNames()`

Returns the ordered list of column names from the current data chunk. Call this inside `processDataChunk()`.

#### Signature

`public List<String> getColumnNames()`



#### Return Value

Type: [List\<String>](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)

An ordered list of column names as they appear in the result set.

#### Example

See [getMetadata()](#getmetadata) for a combined example.

### `getMetadata()`

Returns the column metadata for the current data chunk, including column names and data types. Call this inside `processDataChunk()`.

#### Signature

`public List<ConnectApi.QuerySqlMetadataItem> getMetadata()`



#### Return Value

Type: [List\<ConnectApi.QuerySqlMetadataItem>](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-query-sql-metadata-item.md)

A list of `ConnectApi.QuerySqlMetadataItem` objects describing each column's name and data type.

#### Example

Use metadata and column names for dynamic column handling:


```apex
public override void processDataChunk() {
    List<String> columns = getColumnNames();
    List<ConnectApi.QuerySqlMetadataItem> metadata = getMetadata();

    System.debug('Query returned ' + columns.size() + ' columns');
    for (Integer i = 0; i < metadata.size(); i++) {
        System.debug(columns[i] + ' (' + metadata[i].type + ')');
    }

    // Process rows using the metadata
    for (sfsqlquery.Row row : getRows()) {
        for (String columnName : columns) {
            Object value = row.getObject(columnName);
            System.debug(columnName + ': ' + value);
        }
    }
}
```

### `getPageOutput()`

Returns the raw `ConnectApi.QuerySqlPageOutput` for the current page. Use this inside `processDataChunk()` when you need direct access to the underlying API response instead of `Row` objects.

#### Signature

`public ConnectApi.QuerySqlPageOutput getPageOutput()`



#### Return Value

Type: [ConnectApi.QuerySqlPageOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-query-sql-page.md)

The raw `ConnectApi.QuerySqlPageOutput` for the current page.

#### Example

Access raw API response for custom processing:


```apex
public override void processDataChunk() {
    ConnectApi.QuerySqlPageOutput output = getPageOutput();
    System.debug('Page size: ' + output.rows.size());
    System.debug('Done: ' + output.done);
}
```

### `getQueryId()`

Returns the server-assigned ID for this query. Save this value to resume the query in a later job using `QueryHandle.create()`.

#### Signature

`public String getQueryId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The server-assigned query ID string.

#### Example

Save the query ID to resume later:


```apex
public override void processDataChunk() {
    String queryId = getQueryId();
    // Store queryId in a custom object or platform cache
    MyQueryState__c state = new MyQueryState__c(QueryId__c = queryId);
    insert state;
}

```

### `getRows()`

Returns the rows in the current data chunk as an iterable of `Row` objects. Call this inside `processDataChunk()` to iterate over the page with typed accessor methods.

#### Signature

`public Iterable<sfsqlquery.Row> getRows()`



#### Return Value

Type: [Iterable](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)

An iterable of `Row` objects for the current page.

#### Example

Iterate over rows and insert records:


```apex
public override void processDataChunk() {
    List<Account> accounts = new List<Account>();
    for (sfsqlquery.Row row : getRows()) {
        accounts.add(new Account(
            Name = row.getString('Name__c'),
            AnnualRevenue = row.getDecimal('Revenue__c')
        ));
    }
    insert accounts;
}
```

### `processDataChunk()`

Abstract method called by the framework with each page of query results. Override this in your concrete subclass to process the data chunk. Use `getRows()` or `getPageOutput()` to access the current page's data.

#### Signature

`public abstract void processDataChunk()`



#### Return Value

Type: void

### `toString()`

Returns a string representation of this `SqlQueueable`.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

A string representation of this `SqlQueueable`.

