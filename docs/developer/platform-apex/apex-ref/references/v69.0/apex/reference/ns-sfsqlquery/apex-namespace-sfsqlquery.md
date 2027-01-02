---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c33a4ad0f1114933080c3d526526e6a527089d58a3fa6dba47547dd5bcaa0c79
title: sfsqlquery Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-sfsqlquery/apex-namespace-sfsqlquery.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-sfsqlquery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00734f5ce0bbfadcfa30cb458ddd96f9af32fc4a0f89c361d1c2b10e13fb08e2
products:
  - Salesforce Platform
---

# sfsqlquery Namespace

Contains classes for executing SQL queries against Data 360 data spaces from Apex.

The following are the classes in the `sfsqlquery` namespace.

-   **[QueryHandle Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/queryhandle/apex-class-sfsqlquery-queryhandle.md#queryhandle-class)**  


    Tracks the runtime execution state of a Data 360 SQL query as it progresses through submission, execution, and result retrieval. Use `QueryHandle` to resume a previously submitted query from a saved query ID in a new `SqlRowIterator` or a new `SqlQueueable` job.

-   **[Row Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/row/apex-class-sfsqlquery-row.md#row-class)**  


    Wraps a single Data 360 SQL query result row and provides typed accessor methods for retrieving column values by name or by 0-based index. `Row` instances are produced by `SqlRowIterator` and `SqlQueueable`; you don't construct `Row` objects directly during normal usage.

-   **[SqlQueueable Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/sqlqueueable/apex-class-sfsqlquery-sqlqueueable.md#sqlqueueable-class)**  


    Abstract base class for executing long-running Data 360 SQL queries asynchronously in chained Queueable jobs. Implements `Queueable` and `Database.AllowsCallouts`. Create a concrete subclass that implements `processDataChunk()` to process each page of results and `chainNextJob()` to enqueue the next job when more data remains.

-   **[SqlRowIterator Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/sqlrowiterator/apex-class-sfsqlquery-sqlrowiterator.md#sqlrowiterator-class)**  


    Synchronous iterator for executing Data 360 SQL queries and retrieving results row-by-row within the current transaction. Implements `Iterator<Row>` and `Iterable<Row>` for use in both for-each and while loops. The iterator is single-use; once all rows are consumed, iterating again does not restart from the beginning.

-   **[SqlStatement Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/sqlstatement/apex-class-sfsqlquery-sqlstatement.md#sqlstatement-class)**  


    Encapsulates the inputs required to execute a Data 360 SQL query against a data space. Build a statement from a raw SQL string or a pre-built `ConnectApi.QuerySqlInput` object, and then execute synchronously with `SqlRowIterator` or pass it to a `SqlQueueable` subclass for asynchronous processing.

-   **[SqlTester Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/sqltester/apex-class-sfsqlquery-sqltester.md#sqltester-class)**  


    Test utility for mocking Data 360 SQL query API responses in Apex tests. The framework automatically detects the test context via `Test.isRunningTest()` and returns mocked responses when configured. Call `clearMocks()` before each test to ensure a clean state.


