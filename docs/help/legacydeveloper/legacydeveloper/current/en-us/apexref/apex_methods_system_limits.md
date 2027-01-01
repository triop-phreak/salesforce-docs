---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a9f8d0af5714bf18a44e4247aa070698ab25b40523d213d80f75e172031b5074
title: Limits Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_methods_system_limits.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48b6e14356b6e055722b2038169d048855b7c34d526e29ca938aafc603f2d40f
description: Contains methods that return limit information for specific resources.Returns the number of aggregate queries that have been processed with any SOQL query statement.Returns the total number of aggregate queries that can be processed with SOQL query statements.Gets the number of Apex cursors that are created.Gets the maximum number of Apex cursors that can be created per transaction.Gets the number of rows returned by an Apex cursor.Gets the maximum number of rows that can be returned by an Apex cursor.Gets the number of Apex pagination cursors that are created.Gets the maximum number of Apex pagination cursors that can be created per transaction.Gets the number of rows returned by an Apex pagination cursor.Gets the maximum number of rows that can be returned by an Apex pagination cursor.Gets the number of fetch calls on an Apex cursor.Gets the maximum number of fetch calls that can be made on an Apex cursor.Reserved for future use.Reserved for future use.Returns the number of Web service statements that have been processed.Deprecated. Returns the number of child relationship objects that have been returned.Returns the total number of Web service statements that can be processed. Returns the CPU time (in milliseconds) that has been used in the current transaction.Returns the maximum CPU time (in milliseconds) that can be used in a transaction.Returns the number of cursors created so far in this transaction.Returns the maximum number of Data 360 cursors createable in this transaction. Defaults to 50.Returns the number of rows charged so far in this transaction. Returns the maximum total rows across Data 360 cursors this transaction. Defaults to 50 million.Reserved for future use. Reserved for future use.Returns the number of records that have been processed with any statement that counts against DML limits, such as DML statements, the Database.emptyRecycleBin method, and other methods.Returns the total number of records that can be processed with any statement that counts against DML limits, such as DML statements, the database.EmptyRecycleBin method, and other methods. Returns the number of DML statements (such as insert, update or the database.EmptyRecycleBin method) that have been called.Returns the total number of DML statements or the database.EmptyRecycleBin methods that can be called.Returns the number of email invocations (such as sendEmail) that have been called.Returns the total number of email invocation (such as sendEmail) that can be called. Deprecated. Returns the same value as getSoslQueries. The number of findSimilar methods is no longer a separate limit, but is tracked as the number of SOSL queries issued. Deprecated. Returns the same value as getLimitSoslQueries. The number of findSimilar methods is no longer a separate limit, but is tracked as the number of SOSL queries issued. Returns the number of methods with the future annotation that have been executed (not necessarily completed).Returns the total number of methods with the future annotation that can be executed (not necessarily completed).Returns the approximate amount of memory (in bytes) that has been used for the heap.Returns the total amount of memory (in bytes) that can be used for the heap.Returns the number of Apex calls that have been used by mobile push notifications during the current metering interval.Returns the total number of Apex calls that are allowed per transaction for mobile push notifications.Returns the number of EventBus.publish calls that have been made for platform events configured to publish immediately.Returns the total number of EventBus.publish statements that can be called for platform events configured to publish immediately.Returns the number of SOQL queries that have been issued.Returns the total number of SOQL queries that can be issued.Returns the number of records that have been returned by the Database.getQueryLocator method.Returns the total number of records that can be returned by the Database.getQueryLocator method.Returns the number of records that have been returned by issuing SOQL queries.Returns the total number of records that can be returned by issuing SOQL queries.Returns the number of queueable jobs that have been added to the queue per transaction. A queueable job corresponds to a class that implements the Queueable interface.Returns the maximum number of queueable jobs that can be added to the queue per transaction. A queueable job corresponds to a class that implements the Queueable interface.Deprecated. Returns the same value as getDMLStatements.Deprecated. Returns the same value as getLimitDMLStatements.Deprecated. Returns the same value as getDMLStatements.Deprecated. Returns the same value as getLimitDMLStatements.Deprecated. Returns the same value as getDMLStatements.Deprecated. Returns the same value as getLimitDMLStatements.Returns the number of SOSL queries that have been issued.Returns the total number of SOSL queries that can be issued.
---
# Limits Class

Contains methods that return limit information for specific resources.

## Namespace

[System](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_System.htm "The System namespace provides classes and methods for core Apex functionality.")

## Usage

The Limits methods return the specific limit for the particular governor, such as the number of calls of a method or the amount of heap size remaining.

Because Apex runs in a multitenant environment, the Apex runtime engine strictly enforces a number of limits to ensure that runaway Apex doesn’t monopolize shared resources.

None of the Limits methods require an argument. The format of the limits methods is as follows:

myDMLLimit = Limits.getDMLStatements();

There are two versions of every method: the first returns the amount of the resource that has been used while the second version contains the word limit and returns the total amount of the resource that is available.

See [Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_gov_limits.htm).

## Limits Methods

The following are methods for Limits. All methods are static.

- **[getAggregateQueries()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getAggregateQueries)**  
    Returns the number of aggregate queries that have been processed with any SOQL query statement.
- **[getLimitAggregateQueries()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitAggregateQueries)**  
    Returns the total number of aggregate queries that can be processed with SOQL query statements.
- **[getApexCursors()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getApexCursors)**  
    Gets the number of Apex cursors that are created.
- **[getLimitApexCursors()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getLimitApexCursors)**  
    Gets the maximum number of Apex cursors that can be created per transaction.
- **[getApexCursorRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getApexCursorRows)**  
    Gets the number of rows returned by an Apex cursor.
- **[getLimitApexCursorRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitApexCursorRows)**  
    Gets the maximum number of rows that can be returned by an Apex cursor.
- **[getApexPaginationCursors()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getApexPaginationCursors)**  
    Gets the number of Apex pagination cursors that are created.
- **[getLimitApexPaginationCursors()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getLimitApexPaginationCursors)**  
    Gets the maximum number of Apex pagination cursors that can be created per transaction.
- **[getApexPaginationCursorRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getApexPaginationCursorRows)**  
    Gets the number of rows returned by an Apex pagination cursor.
- **[getLimitApexPaginationCursorRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getLimitApexPaginationCursorRows)**  
    Gets the maximum number of rows that can be returned by an Apex pagination cursor.
- **[getFetchCallsOnApexCursor()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getFetchCallsOnApexCursor)**  
    Gets the number of fetch calls on an Apex cursor.
- **[getLimitFetchCallsOnApexCursor()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitFetchCallsOnApexCursor)**  
    Gets the maximum number of fetch calls that can be made on an Apex cursor.
- **[getAsyncCalls()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getAsyncCalls)**  
    Reserved for future use.
- **[getLimitAsyncCalls()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getLimitAsyncCalls)**  
    Reserved for future use.
- **[getCallouts()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getCallouts)**  
    Returns the number of Web service statements that have been processed.
- **[getChildRelationshipsDescribes()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getChildRelationshipsDescribes)**  
    Deprecated. Returns the number of child relationship objects that have been returned.
- **[getLimitCallouts()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitCallouts)**  
    Returns the total number of Web service statements that can be processed.
- **[getCpuTime()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getCpuTime)**  
    Returns the CPU time (in milliseconds) that has been used in the current transaction.
- **[getLimitCpuTime()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitCpuTime)**  
    Returns the maximum CPU time (in milliseconds) that can be used in a transaction.
- **[getDataCloudCursors()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getDataCloudCursors)**  
    Returns the number of cursors created so far in this transaction.
- **[getLimitDataCloudCursors()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitDataCloudCursors)**  
    Returns the maximum number of Data 360 cursors createable in this transaction. Defaults to 50.
- **[getDataCloudCursorRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getDataCloudCursorRows)**  
    Returns the number of rows charged so far in this transaction.
- **[getLimitDataCloudCursorRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitDataCloudCursorRows)**  
    Returns the maximum total rows across Data 360 cursors this transaction. Defaults to 50 million.
- **[getDataCloudFlexCredits()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getDataCloudFlexCredits)**  
    Reserved for future use.
- **[getLimitDataCloudFlexCredits()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitDataCloudFlexCredits)**  
    Reserved for future use.
- **[getDMLRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getDMLRows)**  
    Returns the number of records that have been processed with any statement that counts against DML limits, such as DML statements, the Database.emptyRecycleBin method, and other methods.
- **[getLimitDMLRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitDMLRows)**  
    Returns the total number of records that can be processed with any statement that counts against DML limits, such as DML statements, the database.EmptyRecycleBin method, and other methods.
- **[getDMLStatements()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getDMLStatements)**  
    Returns the number of DML statements (such as insert, update or the database.EmptyRecycleBin method) that have been called.
- **[getLimitDMLStatements()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitDMLStatements)**  
    Returns the total number of DML statements or the database.EmptyRecycleBin methods that can be called.
- **[getEmailInvocations()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getEmailInvocations)**  
    Returns the number of email invocations (such as sendEmail) that have been called.
- **[getLimitEmailInvocations()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitEmailInvocations)**  
    Returns the total number of email invocation (such as sendEmail) that can be called.
- **[getFindSimilarCalls()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getFindSimilarCalls)**  
    Deprecated. Returns the same value as getSoslQueries. The number of findSimilar methods is no longer a separate limit, but is tracked as the number of SOSL queries issued.
- **[getLimitFindSimilarCalls()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitFindSimilarCalls)**  
    Deprecated. Returns the same value as getLimitSoslQueries. The number of findSimilar methods is no longer a separate limit, but is tracked as the number of SOSL queries issued.
- **[getFutureCalls()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getFutureCalls)**  
    Returns the number of methods with the future annotation that have been executed (not necessarily completed).
- **[getLimitFutureCalls()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitFutureCalls)**  
    Returns the total number of methods with the future annotation that can be executed (not necessarily completed).
- **[getHeapSize()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getHeapSize)**  
    Returns the approximate amount of memory (in bytes) that has been used for the heap.
- **[getLimitHeapSize()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitHeapSize)**  
    Returns the total amount of memory (in bytes) that can be used for the heap.
- **[getMobilePushApexCalls()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getMobilePushApexCalls)**  
    Returns the number of Apex calls that have been used by mobile push notifications during the current metering interval.
- **[getLimitMobilePushApexCalls()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitMobilePushApexCalls)**  
    Returns the total number of Apex calls that are allowed per transaction for mobile push notifications.
- **[getPublishImmediateDML()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getPublishImmediateDML)**  
    Returns the number of EventBus.publish calls that have been made for platform events configured to publish immediately.
- **[getLimitPublishImmediateDML()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_limits_getLimitPublishImmediateDML)**  
    Returns the total number of EventBus.publish statements that can be called for platform events configured to publish immediately.
- **[getQueries()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getQueries)**  
    Returns the number of SOQL queries that have been issued.
- **[getLimitQueries()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitQueries)**  
    Returns the total number of SOQL queries that can be issued.
- **[getQueryLocatorRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getQueryLocatorRows)**  
    Returns the number of records that have been returned by the Database.getQueryLocator method.
- **[getLimitQueryLocatorRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitQueryLocatorRows)**  
    Returns the total number of records that can be returned by the Database.getQueryLocator method.
- **[getQueryRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getQueryRows)**  
    Returns the number of records that have been returned by issuing SOQL queries.
- **[getLimitQueryRows()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitQueryRows)**  
    Returns the total number of records that can be returned by issuing SOQL queries.
- **[getQueueableJobs()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_apex_System_Limits_getQueueableJobs)**  
    Returns the number of queueable jobs that have been added to the queue per transaction. A queueable job corresponds to a class that implements the Queueable interface.
- **[getLimitQueueableJobs()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_apex_System_Limits_getLimitQueueableJobs)**  
    Returns the maximum number of queueable jobs that can be added to the queue per transaction. A queueable job corresponds to a class that implements the Queueable interface.
- **[getRunAs()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getRunAs)**  
    Deprecated. Returns the same value as getDMLStatements.
- **[getLimitRunAs()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitRunAs)**  
    Deprecated. Returns the same value as getLimitDMLStatements.
- **[getSavepointRollbacks()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getSavepointRollbacks)**  
    Deprecated. Returns the same value as getDMLStatements.
- **[getLimitSavepointRollbacks()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitSavepointRollbacks)**  
    Deprecated. Returns the same value as getLimitDMLStatements.
- **[getSavepoints()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getSavepoints)**  
    Deprecated. Returns the same value as getDMLStatements.
- **[getLimitSavepoints()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitSavepoints)**  
    Deprecated. Returns the same value as getLimitDMLStatements.
- **[getSoslQueries()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getSoslQueries)**  
    Returns the number of SOSL queries that have been issued.
- **[getLimitSoslQueries()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_limits.htm#apex_System_Limits_getLimitSoslQueries)**  
    Returns the total number of SOSL queries that can be issued.

### getAggregateQueries()

Returns the number of aggregate queries that have been processed with any SOQL query statement.

#### Signature

public static Integer getAggregateQueries()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitAggregateQueries()

Returns the total number of aggregate queries that can be processed with SOQL query statements.

#### Signature

public static Integer getLimitAggregateQueries()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getApexCursors()

Gets the number of Apex cursors that are created.

#### Signature

public static Integer getApexCursors()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitApexCursors()

Gets the maximum number of Apex cursors that can be created per transaction.

#### Signature

public static Integer getLimitApexCursors()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getApexCursorRows()

Gets the number of rows returned by an Apex cursor.

#### Signature

public static Integer getApexCursorRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitApexCursorRows()

Gets the maximum number of rows that can be returned by an Apex cursor.

#### Signature

public static Integer getLimitApexCursorRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getApexPaginationCursors()

Gets the number of Apex pagination cursors that are created.

#### Signature

public static Integer getApexPaginationCursors()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitApexPaginationCursors()

Gets the maximum number of Apex pagination cursors that can be created per transaction.

#### Signature

public static Integer getLimitApexPaginationCursors()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getApexPaginationCursorRows()

Gets the number of rows returned by an Apex pagination cursor.

#### Signature

public static Integer getApexPaginationCursorRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitApexPaginationCursorRows()

Gets the maximum number of rows that can be returned by an Apex pagination cursor.

#### Signature

public static Integer getLimitApexPaginationCursorRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getFetchCallsOnApexCursor()

Gets the number of fetch calls on an Apex cursor.

#### Signature

public static Integer getFetchCallsOnApexCursor()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitFetchCallsOnApexCursor()

Gets the maximum number of fetch calls that can be made on an Apex cursor.

#### Signature

public static Integer getLimitFetchCallsOnApexCursor()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getAsyncCalls()

Reserved for future use.

#### Signature

public static Integer getAsyncCalls()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitAsyncCalls()

Reserved for future use.

#### Signature

public static Integer getLimitAsyncCalls()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getCallouts()

Returns the number of Web service statements that have been processed.

#### Signature

public static Integer getCallouts()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getChildRelationshipsDescribes()

Deprecated. Returns the number of child relationship objects that have been returned.

#### Signature

public static Integer getChildRelationshipsDescribes()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Usage

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

Because describe limits are no longer enforced in any API version, this method is no longer available. In API version 30.0 and earlier, this method is available but is deprecated.

### getLimitCallouts()

Returns the total number of Web service statements that can be processed.

#### Signature

public static Integer getLimitCallouts()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getCpuTime()

Returns the CPU time (in milliseconds) that has been used in the current transaction.

#### Signature

public static Integer getCpuTime()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitCpuTime()

Returns the maximum CPU time (in milliseconds) that can be used in a transaction.

#### Signature

public static Integer getLimitCpuTime()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getDataCloudCursors()

Returns the number of cursors created so far in this transaction.

#### Signature

public static Integer getDataCloudCursors()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitDataCloudCursors()

Returns the maximum number of Data 360 cursors createable in this transaction. Defaults to 50.

#### Signature

public static Integer getLimitDataCloudCursors()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getDataCloudCursorRows()

Returns the number of rows charged so far in this transaction.

#### Signature

public static Integer getDataCloudCursorRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitDataCloudCursorRows()

Returns the maximum total rows across Data 360 cursors this transaction. Defaults to 50 million.

#### Signature

public static Integer getLimitDataCloudCursorRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getDataCloudFlexCredits()

Reserved for future use.

#### Signature

public static Integer getDataCloudFlexCredits()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitDataCloudFlexCredits()

Reserved for future use.

#### Signature

public static Integer getLimitDataCloudFlexCredits()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getDMLRows()

Returns the number of records that have been processed with any statement that counts against DML limits, such as DML statements, the Database.emptyRecycleBin method, and other methods.

#### Signature

public static Integer getDMLRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitDMLRows()

Returns the total number of records that can be processed with any statement that counts against DML limits, such as DML statements, the database.EmptyRecycleBin method, and other methods.

#### Signature

public static Integer getLimitDMLRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getDMLStatements()

Returns the number of DML statements (such as insert, update or the database.EmptyRecycleBin method) that have been called.

#### Signature

public static Integer getDMLStatements()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitDMLStatements()

Returns the total number of DML statements or the database.EmptyRecycleBin methods that can be called.

#### Signature

public static Integer getLimitDMLStatements()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getEmailInvocations()

Returns the number of email invocations (such as sendEmail) that have been called.

#### Signature

public static Integer getEmailInvocations()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitEmailInvocations()

Returns the total number of email invocation (such as sendEmail) that can be called.

#### Signature

public static Integer getLimitEmailInvocations()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getFindSimilarCalls()

Deprecated. Returns the same value as getSoslQueries. The number of findSimilar methods is no longer a separate limit, but is tracked as the number of SOSL queries issued.

#### Signature

public static Integer getFindSimilarCalls()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitFindSimilarCalls()

Deprecated. Returns the same value as getLimitSoslQueries. The number of findSimilar methods is no longer a separate limit, but is tracked as the number of SOSL queries issued.

#### Signature

public static Integer getLimitFindSimilarCalls()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getFutureCalls()

Returns the number of methods with the future annotation that have been executed (not necessarily completed).

#### Signature

public static Integer getFutureCalls()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitFutureCalls()

Returns the total number of methods with the future annotation that can be executed (not necessarily completed).

#### Signature

public static Integer getLimitFutureCalls()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getHeapSize()

Returns the approximate amount of memory (in bytes) that has been used for the heap.

#### Signature

public static Integer getHeapSize()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitHeapSize()

Returns the total amount of memory (in bytes) that can be used for the heap.

#### Signature

public static Integer getLimitHeapSize()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getMobilePushApexCalls()

Returns the number of Apex calls that have been used by mobile push notifications during the current metering interval.

#### Signature

public static Integer getMobilePushApexCalls()

#### Return Value

Type:[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitMobilePushApexCalls()

Returns the total number of Apex calls that are allowed per transaction for mobile push notifications.

#### Signature

public static Integer getLimitMobilePushApexCalls()

#### Return Value

Type:[Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getPublishImmediateDML()

Returns the number of EventBus.publish calls that have been made for platform events configured to publish immediately.

#### Signature

public static Integer getPublishImmediateDML()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitPublishImmediateDML()

Returns the total number of EventBus.publish statements that can be called for platform events configured to publish immediately.

#### Signature

public static Integer getLimitPublishImmediateDML()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getQueries()

Returns the number of SOQL queries that have been issued.

#### Signature

public static Integer getQueries()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitQueries()

Returns the total number of SOQL queries that can be issued.

#### Signature

public static Integer getLimitQueries()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getQueryLocatorRows()

Returns the number of records that have been returned by the Database.getQueryLocator method.

#### Signature

public static Integer getQueryLocatorRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitQueryLocatorRows()

Returns the total number of records that can be returned by the Database.getQueryLocator method.

#### Signature

public static Integer getLimitQueryLocatorRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getQueryRows()

Returns the number of records that have been returned by issuing SOQL queries.

#### Signature

public static Integer getQueryRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitQueryRows()

Returns the total number of records that can be returned by issuing SOQL queries.

#### Signature

public static Integer getLimitQueryRows()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getQueueableJobs()

Returns the number of queueable jobs that have been added to the queue per transaction. A queueable job corresponds to a class that implements the Queueable interface.

#### Signature

public static Integer getQueueableJobs()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitQueueableJobs()

Returns the maximum number of queueable jobs that can be added to the queue per transaction. A queueable job corresponds to a class that implements the Queueable interface.

#### Signature

public static Integer getLimitQueueableJobs()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getRunAs()

Deprecated. Returns the same value as getDMLStatements.

#### Signature

public static Integer getRunAs()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Usage

The number of RunAs methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getLimitRunAs()

Deprecated. Returns the same value as getLimitDMLStatements.

#### Signature

public static Integer getLimitRunAs()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Usage

The number of RunAs methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getSavepointRollbacks()

Deprecated. Returns the same value as getDMLStatements.

#### Signature

public static Integer getSavepointRollbacks()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Usage

The number of Rollback methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getLimitSavepointRollbacks()

Deprecated. Returns the same value as getLimitDMLStatements.

#### Signature

public static Integer getLimitSavepointRollbacks()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Usage

The number of Rollback methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getSavepoints()

Deprecated. Returns the same value as getDMLStatements.

#### Signature

public static Integer getSavepoints()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Usage

The number of setSavepoint methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getLimitSavepoints()

Deprecated. Returns the same value as getLimitDMLStatements.

#### Signature

public static Integer getLimitSavepoints()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Usage

The number of setSavepoint methods is no longer a separate limit, but is tracked as the number of DML statements issued.

### getSoslQueries()

Returns the number of SOSL queries that have been issued.

#### Signature

public static Integer getSoslQueries()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### getLimitSoslQueries()

Returns the total number of SOSL queries that can be issued.

#### Signature

public static Integer getLimitSoslQueries()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")