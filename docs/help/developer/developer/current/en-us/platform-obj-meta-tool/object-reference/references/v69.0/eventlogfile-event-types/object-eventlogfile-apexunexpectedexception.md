---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63e85c849fcd42b26e3eaa70d73817253f6700f05890323b048cde8601bee065
title: Apex Unexpected Exception Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-apexunexpectedexception.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-apexunexpectedexception.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad1c20981e53459798a9c58214f122df0fa53c06a8e9e6c8135ce95c93d96c14
products:
  - Salesforce Platform
---

# Apex Unexpected Exception Event Type

An Apex Unexpected event is emitted when a top-level [Apex Execution event](https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-apexexecution.md) exits with an unhandled exception, meaning an exception not handled by a try-catch block. This event type is available in the EventLogFile object in API version 45.0 and later.

The event captures exceptions that escape Queueable, Batch, Scheduled, Future execution. It also captures exceptions that escape @AuraEnabled, @RestResource, and @InvocableMethod entry points when those are invoked using Salesforce APIs and are the top level of the request. The event doesn't capture exceptions caught in try-catch blocks, thrown during test runs or by Anonymous Apex blocks, or triggered via the Salesforce Classic UI and Visualforce controllers.

For more details, see [Exceptions in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-definition.html#unhandled-exception-emails) in the _Apex Developer Guide_.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ApexUnexpectedException`.

### EXCEPTION_CATEGORY

- **Type**: String
- **Description**: The category of the unexpected Apex exception. Provides a breakdown of unhandled exceptions based on the type. For example, the `LimitException` exception type is split into subcategories that indicate if you exceeded a limit, such as the total heap size or CPU time. This field is available in API version 57.0 and later.
- **Possible values**:

  - Subcategories of `LimitException` that indicate the Apex limit you’ve exceeded. Examples:

    - `LimitException: CpuTime` - Maximum CPU time on the Salesforce servers.
    - `LimitException: HeapSize` - Total heap size.
    - `LimitException: Queries` - Total number of SOQL queries issued.
    - `LimitException: QueryRows` - Total number of records retrieved by SOQL queries.
    - `LimitException: DmlStatements` - Total number of DML statements issued.
    - `LimitException: Callouts` - Total number of callouts (HTTP requests or web services calls) in a transaction. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html) for other limits.

  - `CustomException` - Unhandled [custom exception](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html).
  - An Apex exception that isn’t limit-related; see [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-exception-methods.html).

- **Example**: `LimitException: CpuTime`

### EXCEPTION_MESSAGE

- **Type**: Text
- **Description**: The exception’s message.
- **Example**: `Divide by 0`

### EXCEPTION_TYPE

- **Type**: String
- **Description**: The class type of the unexpected exception.
- **Example**: `System.MathException`

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the org.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### STACK_TRACE

- **Type**: Text
- **Description**: The stack trace for the exception.
  **note:** If the exception is thrown from a managed package, `STACK_TRACE` is omitted.
- **Example**:

  ```
  Class.OpportunityUtility.insert: line 22, column 1
  AnonymousBlock: line 1, column 1
  ```

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `2024-08-08T06:08:02.755+0000`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
