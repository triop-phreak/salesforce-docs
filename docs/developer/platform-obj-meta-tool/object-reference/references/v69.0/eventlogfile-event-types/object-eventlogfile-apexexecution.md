---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b320410f8ea005e8acb8e4e40770cc9f5e6a31638697bb42b90b6fa707df19fa
title: Apex Execution Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-apexexecution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-apexexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86fa365cfaf9c43954bbd660d0787fe7040385e8c9e49f11701b482b58c65079
products:
  - Salesforce Platform
---

# Apex Execution Event Type

An Apex Execution event is emitted one time per [Apex transaction](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-transaction.html), after the Apex has finished executing. It contains a summary of all Apex executed during the transaction, including Apex classes, triggers, and Apex actions. All operations that occur inside the transaction boundary are aggregated in the one top-level Apex Execution event.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### BOT_IDENTIFIER

- **Type**: string
- **Description**: The ID of the bot.

### BOT_SESSION_IDENTIFIER

- **Type**: string
- **Description**: The bot session ID.

### CALLOUT_TIME

- **Type**: Number
- **Description**: Time spent waiting on web service callouts, in milliseconds.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”. If the user’s session context isn't available, this field returns a blank value.

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### DB_TOTAL_TIME

- **Type**: Number
- **Description**: Time (in milliseconds) spent waiting for database processing in aggregate for all operations in the request. Compare this field to `CPU_TIME` to determine whether performance issues are occurring in the database layer or in your own code.

### ENTRY_POINT

- **Type**: String
- **Description**: The top-level Apex entry point in the request, captured on a best-effort basis. This field doesn't list all Apex executed during the transaction. The `ENTRY_POINT` value depends on how the Apex was executed. These example values are subject to change and aren't an exhaustive list of possible entry points.
- **Examples**:

  | Execution type (Quiddity)                                                                              | `ENTRY_POINT` value                                                                                                                                                                                                        |
  | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Queueable (`Q`) and Batch (`A`, `S`, `BA`) jobs                                                        | `<class>`                                                                                                                                                                                                                  |
  | @Future (`F`), Apex REST (`H`), @AuraEnabled (`L`), Invocable Apex actions (`I`), email handlers (`E`) | `<class.method>` <br>Can include parentheses and parameter types                                                                                                                                                           |
  | Scheduled job (`C`)                                                                                    | `<job name>`                                                                                                                                                                                                               |
  | Before trigger                                                                                         | `TRIGGERS` <br>If both before and after triggers are defined, then the value is `TRIGGERS`. For more detailed trigger information, use the corresponding [Apex Trigger event](https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-apextrigger.md) instead. |
  | After trigger                                                                                          | `<triggerName> on <object> trigger event After<Update\|Insert\|Delete\|Undelete>`                                                                                                                                          |
  | Invocable Apex Action called from Flow (`I`)                                                           | `FLOW- <class.method>`                                                                                                                                                                                                     |
  | Visualforce Controller (`V`)                                                                           | `VF- /apex/<page>`                                                                                                                                                                                                         |
  | Visualforce @RemoteAction (`M`)                                                                        | `VFRemote- <controller class> invoke(<method>)`                                                                                                                                                                            |

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ApexExecution`.

### EXEC_TIME

- **Type**: Number
- **Description**: The end-to-end Apex execution time (in milliseconds).

### IS_LONG_RUNNING_REQUEST

- **Type**: Boolean
- **Description**: Indicates whether the request is counted against your org’s concurrent long-running Apex request limit (true) or not (false).

  **note:** Asynchronous Apex jobs (batch, queueable, scheduled, and future), background processes, and bulk API requests aren’t counted against the concurrent long-running limit.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### NUMBER_SOQL_QUERIES

- **Type**: Number
- **Description**: The number of SOQL queries that were executed during the event. This value is the aggregate across all namespaces, and can exceed the per-namespace limits. For test executions, the aggregate total value across all test methods executed in the request is used. If you’re using this value to track limit consumption, consider filtering out test execution quiddities (indicated by the QUIDDITY field).

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### PLANNER_IDENTIFIER

- **Type**: string
- **Description**: The ID of the agent planner.

### QUIDDITY

- **Type**: String
- **Description**: The type of outer execution associated with this event.
- **Possible values**:

  - `A` - ACS Batch Apex
  - `B` - Bulk API and Bulk API 2.0
  - `BA` - Start method of a Batch Apex job
  - `C` - Scheduled Apex
  - `CI` - Commerce Integration
  - `DL` - Discoverable Login page
  - `E` - Inbound Email Service
  - `F` - Future
  - `FC` - Function Callback
  - `H` - Apex REST
  - `I` - Invocable Action
  - `K` - Quick Action
  - `L` - Lightning
  - `M` - Remote Action
  - `P` - Not used in API version 63.0 and later.
  - `PEPC` - Platform Event Publish Callback
  - `PI` - Post install script for a managed package
  - `Q` - Queueable
  - `QTXF` - Transaction Finalizer for Queueable
  - `R` - Synchronous uncategorized (which is where all transactions not specified elsewhere end up)
  - `S` - QueryLocator Batch Apex (Batch Apex jobs run faster when the start method returns a QueryLocator object that doesn't include related records via a subquery. See Batch Apex Considerations and Best Practices in [Using Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html#batch-apex-considerations-and-best-practices).)
  - `TA` - Tests Async
  - `TD` - Tests Deployment
  - `TS` - Tests Synchronous
  - `UD` - Undefined is the default when an event hasn’t been assigned a more descriptive quiddity.
  - `V` - Visualforce
  - `W` - SOAP Webservices
  - `X` - Execute Anonymous

  **note:** Implementations of the Process.Plugin interface use the quiddity value `R`.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### RUN_TIME

- **Type**: Number
- **Description**: The amount of time that the request took in milliseconds. Requests with a value over five seconds are considered long-running requests for the purposes of the Concurrent Long-Running Apex Limit.

  **note:** HTTP callout processing time isn't included when calculating the 5-second limit. We pause the timer for the callout and resume it when the callout completes.

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `d7DEq/ANa7nNZZVD`

### TIMESTAMP

- **Type**: String
- **Description**: The end of the execution time in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). Timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### URI

- **Type**: String
- **Description**: The URI of the page that’s receiving the request.
- **Example**: `/home/home.jsp`

### URI_ID_DERIVED

- **Type**: ID
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
