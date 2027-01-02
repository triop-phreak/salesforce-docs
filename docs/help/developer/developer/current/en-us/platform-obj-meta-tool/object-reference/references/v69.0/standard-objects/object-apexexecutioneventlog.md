---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6eb9202d6491cc48d252243d237fafd644eee47fdc77e51c97918987a7f335e7
title: ApexExecutionEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apexexecutioneventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexexecutioneventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b900320df90cda29a230b663c3cadfd110f32e5302f90a6262b6016d7a91746
products:
  - Salesforce Platform
---

# ApexExecutionEventLog

An Apex Execution event is emitted one time per [Apex transaction](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-transaction.html), after the Apex has finished executing. It contains a summary of all Apex executed during the transaction, including Apex classes, triggers, and Apex actions. All operations that occur inside the transaction boundary are aggregated in the one top-level Apex Execution event.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### BotIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The ID of the bot.

### BotSessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The bot session ID.

### CalloutTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Time spent waiting on webservice callouts, in milliseconds.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”. If the user’s session context isn't available, this field returns a blank value.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### DatabaseTotalTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Time (in milliseconds) spent waiting for database processing in aggregate for all operations in the request. Compare this field to `CpuTime` to determine whether performance issues are occurring in the database layer or in your own code.

### EntryPoint

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The top-level Apex entry point in the request, captured on a best-effort basis. This field doesn't list all Apex executed during the transaction. The `ENTRY_POINT` value depends on how the Apex was executed. These example values are subject to change and aren't an exhaustive list of possible entry points.

| Execution type (Quiddity) | `ENTRY_POINT` value |
|---|---|
| Queueable (`Q`) and Batch (`A`, `S`, `BA`) jobs | `<class>` |
| @Future (`F`), Apex REST (`H`), @AuraEnabled (`L`), Invocable Apex actions (`I`), email handlers (`E`) | `<class.method>` <br>Can include parentheses and parameter types |
| Scheduled job (`C`) | `<job name>` |
| Before trigger | `TRIGGERS` <br>If both before and after triggers are defined, then the value is `TRIGGERS`. For more detailed trigger information, use the corresponding [Apex Trigger event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile-apextrigger.md) instead. |
| After trigger | `<triggerName> on <object> trigger event After<Update\|Insert\|Delete\|Undelete>` |
| Invocable Apex Action called from Flow (`I`) | `FLOW- <class.method>` |
| Visualforce Controller (`V`) | `VF- /apex/<page>` |
| Visualforce @RemoteAction (`M`) | `VFRemote- <controller class> invoke(<method>)` |


### ExecutionTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The end-to-end Apex execution time (in milliseconds).

### IsLongRunningRequest

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the request is counted against your org’s concurrent long-running Apex request limit (`true`) or not (`false`).

Asynchronous Apex jobs (batch, queueable, scheduled, and future), background processes, and bulk API requests are not counted against the concurrent long-running limit.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring. For example: `GeJCsym5eyvtEK2I`.

### PlannerIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The ID of the agent planner.

### Quiddity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of outer execution associated with this event. For example:

- `A`–ACS Batch Apex
- `C`–Scheduled Apex
- `E`–Inbound Email Service
- `F`–Future
- `H`–Apex REST
- `I`–Invocable Action
- `K`–Quick Action
- `L`–Lightning
- `M`–Remote Action
- `P`–Bulk Apex jobs running in parallel
- `Q`–Queueable
- `R`–Synchronous uncategorized (which is where all transactions not specified elsewhere end up)
- `S`–QueryLocator Batch Apex (Batch Apex jobs run faster when the start method returns a QueryLocator object that doesn't include related records via a subquery. See Batch Apex Best Practices in [Using Batch Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch_interface.htm#apex_batch_best_practices).)
- `T`–Tests Apex
- `V`–Visualforce
- `W`–SOAP Webservices
- `X`–Execute Anonymous

Implementations of the Process.Plugin interface use the quiddity value `R`.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `RequestId`. For example: `3nWgxWbDKWWDIk0FKfF5DV`.

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of time the request took, as measured by SFDC code.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started. For example: `d7DEq/ANa7nNZZVD`.

### SoqlQueryCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of SOQL queries that were executed during the event.

This value is the aggregate across all namespaces, and can exceed the per-namespace limits. For test executions, the aggregate total value across all test methods executed in the request is used. If you are using this value to track limit consumption, consider filtering out test execution quiddities (indicated by the `Quiddity` field).

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The end of the execution time in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### Uri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URI of the page that’s receiving the request. For example: `/home/home.jsp`.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

