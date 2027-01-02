---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b71eb208cbd49d2b2446a4ae323bc0ef3e69824187b710e516d54c6b2b95095a
title: ApexUnexpectedExcpEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-apexunexpectedexcpeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexunexpectedexcpeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16e23e965dbae89005e52c708d716c1487e1f1656450695efdff9d16307ae79b
products:
  - Salesforce Platform
---
# ApexUnexpectedExcpEventLog

An Apex Unexpected event is emitted when a top-level [Apex Execution event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexexecutioneventlog.md) exits with an unhandled exception, meaning an exception not handled by a try-catch block.

The event captures exceptions that escape Queueable, Batch, Scheduled, Future execution. It also captures exceptions that escape @AuraEnabled, @RestResource, and @InvocableMethod entry points when those are invoked using Salesforce APIs and are the top level of the request. The event doesn't capture exceptions caught in try-catch blocks, thrown during test runs or by Anonymous Apex blocks, or triggered via the Salesforce Classic UI and Visualforce controllers.

For more details, see [Exceptions in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-definition.html#unhandled-exception-emails) in the *Apex Developer Guide*.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ApexEntityName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### ExceptionCategory

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The category of the unexpected Apex exception. For example, the LimitException exception type is split into subcategories that indicate if you exceeded a limit, such as the total heap size or CPU time. Possible values:

- Subcategories of LimitException that indicate the Apex limit you’ve exceeded. Examples:

- LimitException: CpuTime: Maximum CPU time on the Salesforce servers.
- LimitException: HeapSize: Total heap size
- LimitException: Queries: Total number of SOQL queries issued.
- LimitException: QueryRows: Total number of records retrieved by SOQL queries.
- LimitException: DmlStatements: Total number of DML statements issued.
- LimitException: Callouts: Total number of callouts (HTTP requests or web services calls) in a transaction.

### ExceptionMessage

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The exception message for a SOAP API request. An exception message gives details about errors in handling an API request, such as why an API request failed. For example: common.exception.ApiException: startDate cannot be more than 30 days ago.

### ExceptionType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The class type of the unexpected exception. For example: System.MathException

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same` RequestIdentifier.` For example: 3nWgxWbDKWWDIk0FKfF5DV.

### StackTrace

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The stack trace for the exception. For example: `Class.OpportunityUtility.insert: line 22, column 1 AnonymousBlock: line 1, column 1`

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

