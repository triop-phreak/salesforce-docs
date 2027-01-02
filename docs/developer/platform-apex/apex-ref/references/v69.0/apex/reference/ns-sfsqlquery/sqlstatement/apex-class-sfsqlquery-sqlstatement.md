---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 233214955ee060fdb3258f38054f505d856c570cb658812a513b8f9340472cb3
title: SqlStatement Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-sfsqlquery/sqlstatement/apex-class-sfsqlquery-sqlstatement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfsqlquery-sqlstatement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb41bc9978709f9a6a7652b661a877ed5516c0210d00797b917e6b837b093d8f
products:
  - Salesforce Platform
---

# SqlStatement Class

Encapsulates the inputs required to execute a Data 360 SQL query against a data space. Build a statement from a raw SQL string or a pre-built `ConnectApi.QuerySqlInput` object, and then execute synchronously with `SqlRowIterator` or pass it to a `SqlQueueable` subclass for asynchronous processing.

## Namespace

[sfsqlquery](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfsqlquery.md)

## Usage

Use the static `create()` factories to build a statement, optionally configure the workload name with `withWorkloadName()`, and then either call `execute()` to get a synchronous `SqlRowIterator` or pass the statement to a `SqlQueueable` subclass for asynchronous execution.

## Example

Build and execute a statement synchronously.


```apex
sfsqlquery.SqlRowIterator iterator = sfsqlquery.SqlStatement.create('SELECT Id__c FROM accounts__dlm', 'default')
    .withWorkloadName('my_workload')
    .execute();

for (sfsqlquery.Row row : iterator) {
    System.debug(row.getString('Id__c'));
}
```

## SqlStatement Methods

The following are methods for `SqlStatement`.

### `create(query, dataspace)`

Creates a `SqlStatement` from a pre-built `ConnectApi.QuerySqlInput` object. Use this method when you need to configure query properties beyond a SQL string, such as parameterized queries, a server-side row limit, or custom query settings.

**note:** Keep the class name and `.create()` on the same line when chaining methods.

#### Signature

`public static sfsqlquery.SqlStatement create(ConnectApi.QuerySqlInput query, String dataspace)`



#### Parameters

-   **_query_**:

    Type: [ConnectApi.QuerySqlInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-query-sql.md)

    Pre-built query input object that c

    an include parameterized queries, a server-side row limit, or custom query settings.

-   **_dataspace_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the Data 360 data space to query against.


#### Return Value

Type: [sfsqlquery.SqlStatement](#sqlstatement-class)

A new `SqlStatement` instance configured with the provided query input and data space.

### `create(sql, dataspace)`

Creates a `SqlStatement` from a raw SQL string and a data space name.

**note:** Keep the class name and `.create()` on the same line when chaining methods.

#### Signature

`public static sfsqlquery.SqlStatement create(String sql, String dataspace)`



#### Parameters

-   **_sql_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    SQL query string to execute.

-   **_dataspace_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the Data 360 data space to query against.


#### Return Value

Type: [sfsqlquery.SqlStatement](#sqlstatement-class)

A new `SqlStatement` instance configured with the provided SQL and data space.

### `execute()`

Returns a synchronous `SqlRowIterator` built from this statement. Equivalent to `new sfsqlquery.SqlRowIterator(statement)`. The query isn't submitted until iteration begins.

#### Signature

`public sfsqlquery.SqlRowIterator execute()`



#### Return Value

Type: [sfsqlquery.SqlRowIterator](https://developer.salesforce.com/docs/platform/apex-ref/references/sqlrowiterator/apex-class-sfsqlquery-sqlrowiterator.md#sqlrowiterator-class)

A new `SqlRowIterator` configured from this statement.

### `toString()`

Returns a string representation of this `SqlStatement`.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

A string representation of this `SqlStatement`.

### `withWorkloadName(name)`

Sets the workload name to send with the query and returns the same `SqlStatement` instance for method chaining. If not set, the framework uses `dcsql_row_iterator_workload` for iterators or `dcsql_queueable_workload` for queueables.

#### Signature

`public sfsqlquery.SqlStatement withWorkloadName(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Custom workload name to associate with the query. Set this value to help Salesforce Customer Support assist you with debugging issues


#### Return Value

Type: [sfsqlquery.SqlStatement](#sqlstatement-class)

This `SqlStatement` instance.

#### Example

Use custom workload names to monitor and throttle different query types:


```apex
// High-priority user-facing query
sfsqlquery.SqlRowIterator userQuery = sfsqlquery.SqlStatement.create('SELECT * FROM accounts__dlm WHERE Region__c = \'West\'', 'default')
    .withWorkloadName('salescloud-userdashboard')
    .execute();

// Background batch processing query
sfsqlquery.SqlStatement batchStmt = sfsqlquery.SqlStatement.create('SELECT * FROM accounts__dlm', 'default')
    .withWorkloadName('marketing-nightlybatch');
System.enqueueJob(new MyBatchJob(batchStmt));
```

