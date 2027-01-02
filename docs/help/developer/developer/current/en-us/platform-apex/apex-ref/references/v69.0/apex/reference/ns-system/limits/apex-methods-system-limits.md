---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb35bbae51ecaeb59e1a0a9e2bd7655f23b51d9325e8a54cca14a563f329c6c7
title: Limits Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/limits/apex-methods-system-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba60258183b3d53d6884db7a1515132e207945ff63db44feb1ed51cf5afa2064
products:
  - Salesforce Platform
---

# Limits Class

Contains methods that return limit information for specific resources.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The Limits methods return the specific limit for the particular governor, such as the number of calls of a method or the amount of heap size remaining.

Because Apex runs in a multitenant environment, the Apex runtime engine strictly enforces a number of limits to ensure that runaway Apex doesn’t monopolize shared resources.

None of the Limits methods require an argument. The format of the limits methods is as follows:


```apex
myDMLLimit = Limits.getDMLStatements();
```

There are two versions of every method: the first returns the amount of the resource that has been used while the second version contains the word limit and returns the total amount of the resource that is available.

See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html).

## Limits Methods

The following are methods for `Limits`. All methods are static.

-   **[getAggregateQueries()](#getaggregatequeries)**  


    Returns the number of aggregate queries that have been processed with any SOQL query statement.

-   **[getLimitAggregateQueries()](#getlimitaggregatequeries)**  


    Returns the total number of aggregate queries that can be processed with SOQL query statements.

-   **[getApexCursors()](#getapexcursors)**  


    Gets the number of Apex cursors that are created.

-   **[getLimitApexCursors()](#getlimitapexcursors)**  


    Gets the maximum number of Apex cursors that can be created per transaction.

-   **[getApexCursorRows()](#getapexcursorrows)**  


    Gets the number of rows returned by an Apex cursor.

-   **[getLimitApexCursorRows()](#getlimitapexcursorrows)**  


    Gets the maximum number of rows that can be returned by an Apex cursor.

-   **[getApexPaginationCursors()](#getapexpaginationcursors)**  


    Gets the number of Apex pagination cursors that are created.

-   **[getLimitApexPaginationCursors()](#getlimitapexpaginationcursors)**  


    Gets the maximum number of Apex pagination cursors that can be created per transaction.

-   **[getApexPaginationCursorRows()](#getapexpaginationcursorrows)**  


    Gets the number of rows returned by an Apex pagination cursor.

-   **[getLimitApexPaginationCursorRows()](#getlimitapexpaginationcursorrows)**  


    Gets the maximum number of rows that can be returned by an Apex pagination cursor.

-   **[getFetchCallsOnApexCursor()](#getfetchcallsonapexcursor)**  


    Gets the number of fetch calls on an Apex cursor.

-   **[getLimitFetchCallsOnApexCursor()](#getlimitfetchcallsonapexcursor)**  


    Gets the maximum number of fetch calls that can be made on an Apex cursor.

-   **[getAsyncCalls()](#getasynccalls)**  


    Reserved for future use.

-   **[getLimitAsyncCalls()](#getlimitasynccalls)**  


    Reserved for future use.

-   **[getCallouts()](#getcallouts)**  


    Returns the number of Web service statements that have been processed.

-   **[getChildRelationshipsDescribes()](#getchildrelationshipsdescribes)**  


    Deprecated. Returns the number of child relationship objects that have been returned.

-   **[getLimitCallouts()](#getlimitcallouts)**  


    Returns the total number of Web service statements that can be processed.

-   **[getCpuTime()](#getcputime)**  


    Returns the CPU time (in milliseconds) that has been used in the current transaction.

-   **[getLimitCpuTime()](#getlimitcputime)**  


    Returns the maximum CPU time (in milliseconds) that can be used in a transaction.

-   **[getDataCloudCursors()](#getdatacloudcursors)**  


    Returns the number of cursors created so far in this transaction.

-   **[getLimitDataCloudCursors()](#getlimitdatacloudcursors)**  


    Returns the maximum number of Data 360 cursors createable in this transaction. Defaults to 50.

-   **[getDataCloudCursorRows()](#getdatacloudcursorrows)**  


    Returns the number of rows charged so far in this transaction.

-   **[getLimitDataCloudCursorRows()](#getlimitdatacloudcursorrows)**  


    Returns the maximum total rows across Data 360 cursors this transaction. Defaults to 50 million.

-   **[getDataCloudFlexCredits()](#getdatacloudflexcredits)**  


    Reserved for future use.

-   **[getLimitDataCloudFlexCredits()](#getlimitdatacloudflexcredits)**  


    Reserved for future use.

-   **[getDMLRows()](#getdmlrows)**  


    Returns the number of records that have been processed with any statement that counts against DML limits, such as DML statements, the `Database.emptyRecycleBin` method, and other methods.

-   **[getLimitDMLRows()](#getlimitdmlrows)**  


    Returns the total number of records that can be processed with any statement that counts against DML limits, such as DML statements, the `database.EmptyRecycleBin` method, and other methods.

-   **[getDMLStatements()](#getdmlstatements)**  


    Returns the number of DML statements (such as `insert`, `update` or the `database.EmptyRecycleBin` method) that have been called.

-   **[getLimitDMLStatements()](#getlimitdmlstatements)**  


    Returns the total number of DML statements or the `database.EmptyRecycleBin` methods that can be called.

-   **[getEmailInvocations()](#getemailinvocations)**  


    Returns the number of email invocations (such as `sendEmail`) that have been called.

-   **[getLimitEmailInvocations()](#getlimitemailinvocations)**  


    Returns the total number of email invocation (such as `sendEmail`) that can be called.

-   **[getFindSimilarCalls()](#getfindsimilarcalls)**  


    Deprecated. Returns the same value as `getSoslQueries`. The number of `findSimilar` methods is no longer a separate limit, but is tracked as the number of SOSL queries issued.

-   **[getLimitFindSimilarCalls()](#getlimitfindsimilarcalls)**  


    Deprecated. Returns the same value as `getLimitSoslQueries`. The number of `findSimilar` methods is no longer a separate limit, but is tracked as the number of SOSL queries issued.

-   **[getFutureCalls()](#getfuturecalls)**  


    Returns the number of methods with the `future` annotation that have been executed (not necessarily completed).

-   **[getLimitFutureCalls()](#getlimitfuturecalls)**  


    Returns the total number of methods with the `future` annotation that can be executed (not necessarily completed).

-   **[getHeapSize()](#getheapsize)**  


    Returns the approximate amount of memory (in bytes) that has been used for the heap.

-   **[getLimitHeapSize()](#getlimitheapsize)**  


    Returns the total amount of memory (in bytes) that can be used for the heap.

-   **[getMobilePushApexCalls()](#getmobilepushapexcalls)**  


    Returns the number of Apex calls that have been used by mobile push notifications during the current metering interval.

-   **[getLimitMobilePushApexCalls()](#getlimitmobilepushapexcalls)**  


    Returns the total number of Apex calls that are allowed per transaction for mobile push notifications.

-   **[getPublishImmediateDML()](#getpublishimmediatedml)**  


    Returns the number of `EventBus.publish` calls that have been made for platform events configured to publish immediately.

-   **[getLimitPublishImmediateDML()](#getlimitpublishimmediatedml)**  


    Returns the total number of `EventBus.publish` statements that can be called for platform events configured to publish immediately.

-   **[getQueries()](#getqueries)**  


    Returns the number of SOQL queries that have been issued.

-   **[getLimitQueries()](#getlimitqueries)**  


    Returns the total number of SOQL queries that can be issued.

-   **[getQueryLocatorRows()](#getquerylocatorrows)**  


    Returns the number of records that have been returned by the `Database.getQueryLocator` method.

-   **[getLimitQueryLocatorRows()](#getlimitquerylocatorrows)**  


    Returns the total number of records that can be returned by the `Database.getQueryLocator` method.

-   **[getQueryRows()](#getqueryrows)**  


    Returns the number of records that have been returned by issuing SOQL queries.

-   **[getLimitQueryRows()](#getlimitqueryrows)**  


    Returns the total number of records that can be returned by issuing SOQL queries.

-   **[getQueueableJobs()](#getqueueablejobs)**  


    Returns the number of queueable jobs that have been added to the queue per transaction. A queueable job corresponds to a class that implements the `Queueable` interface.

-   **[getLimitQueueableJobs()](#getlimitqueueablejobs)**  


    Returns the maximum number of queueable jobs that can be added to the queue per transaction. A queueable job corresponds to a class that implements the `Queueable` interface.

-   **[getRunAs()](#getrunas)**  


    Deprecated. Returns the same value as `getDMLStatements`.

-   **[getLimitRunAs()](#getlimitrunas)**  


    Deprecated. Returns the same value as `getLimitDMLStatements`.

-   **[getSavepointRollbacks()](#getsavepointrollbacks)**  


    Deprecated. Returns the same value as `getDMLStatements`.

-   **[getLimitSavepointRollbacks()](#getlimitsavepointrollbacks)**  


    Deprecated. Returns the same value as `getLimitDMLStatements`.

-   **[getSavepoints()](#getsavepoints)**  


    Deprecated. Returns the same value as `getDMLStatements`.

-   **[getLimitSavepoints()](#getlimitsavepoints)**  


    Deprecated. Returns the same value as `getLimitDMLStatements`.

-   **[getSoslQueries()](#getsoslqueries)**  


    Returns the number of SOSL queries that have been issued.

-   **[getLimitSoslQueries()](#getlimitsoslqueries)**  


    Returns the total number of SOSL queries that can be issued.


### getAggregateQueries()

Returns the number of aggregate queries that have been processed with any SOQL query statement.

#### Signature

`public static Integer getAggregateQueries()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitAggregateQueries()

Returns the total number of aggregate queries that can be processed with SOQL query statements.

#### Signature

`public static Integer getLimitAggregateQueries()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getApexCursors()`

Gets the number of Apex cursors that are created.

#### Signature

`public static Integer getApexCursors()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getLimitApexCursors()`

Gets the maximum number of Apex cursors that can be created per transaction.

#### Signature

`public static Integer getLimitApexCursors()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getApexCursorRows()`

Gets the number of rows returned by an Apex cursor.

#### Signature

`public static Integer getApexCursorRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getLimitApexCursorRows()`

Gets the maximum number of rows that can be returned by an Apex cursor.

#### Signature

`public static Integer getLimitApexCursorRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getApexPaginationCursors()`

Gets the number of Apex pagination cursors that are created.

#### Signature

`public static Integer getApexPaginationCursors()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getLimitApexPaginationCursors()`

Gets the maximum number of Apex pagination cursors that can be created per transaction.

#### Signature

`public static Integer getLimitApexPaginationCursors()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getApexPaginationCursorRows()`

Gets the number of rows returned by an Apex pagination cursor.

#### Signature

`public static Integer getApexPaginationCursorRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getLimitApexPaginationCursorRows()`

Gets the maximum number of rows that can be returned by an Apex pagination cursor.

#### Signature

`public static Integer getLimitApexPaginationCursorRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getFetchCallsOnApexCursor()`

Gets the number of fetch calls on an Apex cursor.

#### Signature

`public static Integer getFetchCallsOnApexCursor()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getLimitFetchCallsOnApexCursor()`

Gets the maximum number of fetch calls that can be made on an Apex cursor.

#### Signature

`public static Integer getLimitFetchCallsOnApexCursor()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getAsyncCalls()

Reserved for future use.

#### Signature

`public static Integer getAsyncCalls()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitAsyncCalls()

Reserved for future use.

#### Signature

`public static Integer getLimitAsyncCalls()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getCallouts()

Returns the number of Web service statements that have been processed.

#### Signature

`public static Integer getCallouts()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getChildRelationshipsDescribes()

Deprecated. Returns the number of child relationship objects that have been returned.

#### Signature

`public static Integer getChildRelationshipsDescribes()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

**note:** Because describe limits are no longer enforced in any API version, this method is no longer available. In API version 30.0 and earlier, this method is available but is deprecated.

### getLimitCallouts()

Returns the total number of Web service statements that can be processed.

#### Signature

`public static Integer getLimitCallouts()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getCpuTime()

Returns the CPU time (in milliseconds) that has been used in the current transaction.

#### Signature

`public static Integer getCpuTime()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitCpuTime()

Returns the maximum CPU time (in milliseconds) that can be used in a transaction.

#### Signature

`public static Integer getLimitCpuTime()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getDataCloudCursors()`

Returns the number of cursors created so far in this transaction.

#### Signature

`public static Integer getDataCloudCursors()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getLimitDataCloudCursors()`

Returns the maximum number of Data 360 cursors createable in this transaction. Defaults to 50.

#### Signature

`public static Integer getLimitDataCloudCursors()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getDataCloudCursorRows()`

Returns the number of rows charged so far in this transaction.

#### Signature

`public static Integer getDataCloudCursorRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getLimitDataCloudCursorRows()`

Returns the maximum total rows across Data 360 cursors this transaction. Defaults to 50 million.

#### Signature

`public static Integer getLimitDataCloudCursorRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getDataCloudFlexCredits()`

Reserved for future use.

#### Signature

`public static Integer getDataCloudFlexCredits()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getLimitDataCloudFlexCredits()`

Reserved for future use.

#### Signature

`public static Integer getLimitDataCloudFlexCredits()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getDMLRows()

Returns the number of records that have been processed with any statement that counts against DML limits, such as DML statements, the `Database.emptyRecycleBin` method, and other methods.

#### Signature

`public static Integer getDMLRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitDMLRows()

Returns the total number of records that can be processed with any statement that counts against DML limits, such as DML statements, the `database.EmptyRecycleBin` method, and other methods.

#### Signature

`public static Integer getLimitDMLRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getDMLStatements()

Returns the number of DML statements (such as `insert`, `update` or the `database.EmptyRecycleBin` method) that have been called.

#### Signature

`public static Integer getDMLStatements()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitDMLStatements()

Returns the total number of DML statements or the `database.EmptyRecycleBin` methods that can be called.

#### Signature

`public static Integer getLimitDMLStatements()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getEmailInvocations()

Returns the number of email invocations (such as `sendEmail`) that have been called.

#### Signature

`public static Integer getEmailInvocations()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitEmailInvocations()

Returns the total number of email invocation (such as `sendEmail`) that can be called.

#### Signature

`public static Integer getLimitEmailInvocations()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getFindSimilarCalls()

Deprecated. Returns the same value as `getSoslQueries`. The number of `findSimilar` methods is no longer a separate limit, but is tracked as the number of SOSL queries issued.

#### Signature

`public static Integer getFindSimilarCalls()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitFindSimilarCalls()

Deprecated. Returns the same value as `getLimitSoslQueries`. The number of `findSimilar` methods is no longer a separate limit, but is tracked as the number of SOSL queries issued.

#### Signature

`public static Integer getLimitFindSimilarCalls()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getFutureCalls()

Returns the number of methods with the `future` annotation that have been executed (not necessarily completed).

#### Signature

`public static Integer getFutureCalls()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitFutureCalls()

Returns the total number of methods with the `future` annotation that can be executed (not necessarily completed).

#### Signature

`public static Integer getLimitFutureCalls()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getHeapSize()

Returns the approximate amount of memory (in bytes) that has been used for the heap.

#### Signature

`public static Integer getHeapSize()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitHeapSize()

Returns the total amount of memory (in bytes) that can be used for the heap.

#### Signature

`public static Integer getLimitHeapSize()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getMobilePushApexCalls()

Returns the number of Apex calls that have been used by mobile push notifications during the current metering interval.

#### Signature

`public static Integer getMobilePushApexCalls()`

#### Return Value

Type:[Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitMobilePushApexCalls()

Returns the total number of Apex calls that are allowed per transaction for mobile push notifications.

#### Signature

`public static Integer getLimitMobilePushApexCalls()`

#### Return Value

Type:[Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getPublishImmediateDML()

Returns the number of `EventBus.publish` calls that have been made for platform events configured to publish immediately.

#### Signature

`public static Integer getPublishImmediateDML()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitPublishImmediateDML()

Returns the total number of `EventBus.publish` statements that can be called for platform events configured to publish immediately.

#### Signature

`public static Integer getLimitPublishImmediateDML()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getQueries()

Returns the number of SOQL queries that have been issued.

#### Signature

`public static Integer getQueries()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitQueries()

Returns the total number of SOQL queries that can be issued.

#### Signature

`public static Integer getLimitQueries()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getQueryLocatorRows()

Returns the number of records that have been returned by the `Database.getQueryLocator` method.

#### Signature

`public static Integer getQueryLocatorRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitQueryLocatorRows()

Returns the total number of records that can be returned by the `Database.getQueryLocator` method.

#### Signature

`public static Integer getLimitQueryLocatorRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getQueryRows()

Returns the number of records that have been returned by issuing SOQL queries.

#### Signature

`public static Integer getQueryRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitQueryRows()

Returns the total number of records that can be returned by issuing SOQL queries.

#### Signature

`public static Integer getLimitQueryRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getQueueableJobs()

Returns the number of queueable jobs that have been added to the queue per transaction. A queueable job corresponds to a class that implements the `Queueable` interface.

#### Signature

`public static Integer getQueueableJobs()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitQueueableJobs()

Returns the maximum number of queueable jobs that can be added to the queue per transaction. A queueable job corresponds to a class that implements the `Queueable` interface.

#### Signature

`public static Integer getLimitQueueableJobs()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getRunAs()

Deprecated. Returns the same value as `getDMLStatements`.

#### Signature

`public static Integer getRunAs()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

The number of `RunAs` methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getLimitRunAs()

Deprecated. Returns the same value as `getLimitDMLStatements`.

#### Signature

`public static Integer getLimitRunAs()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

The number of `RunAs` methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getSavepointRollbacks()

Deprecated. Returns the same value as `getDMLStatements`.

#### Signature

`public static Integer getSavepointRollbacks()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

The number of `Rollback` methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getLimitSavepointRollbacks()

Deprecated. Returns the same value as `getLimitDMLStatements`.

#### Signature

`public static Integer getLimitSavepointRollbacks()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

The number of `Rollback` methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getSavepoints()

Deprecated. Returns the same value as `getDMLStatements`.

#### Signature

`public static Integer getSavepoints()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

The number of `setSavepoint` methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getLimitSavepoints()

Deprecated. Returns the same value as `getLimitDMLStatements`.

#### Signature

`public static Integer getLimitSavepoints()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

The number of `setSavepoint` methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getSoslQueries()

Returns the number of SOSL queries that have been issued.

#### Signature

`public static Integer getSoslQueries()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getLimitSoslQueries()

Returns the total number of SOSL queries that can be issued.

#### Signature

`public static Integer getLimitSoslQueries()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

