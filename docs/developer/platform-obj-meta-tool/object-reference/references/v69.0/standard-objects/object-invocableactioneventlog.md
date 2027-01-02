---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b94e8be5d3b1e8955d492e3de834ea74b8c362e79b3ab98045f698f6dc8d1f0
title: InvocableActionEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-invocableactioneventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invocableactioneventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13c3048f96a641d80b155c62284ec08e0d2f5f846bb17cda0c16a391cb34510b
products:
  - Salesforce Platform
---
# InvocableActionEventLog

Invocable Action events capture the calls to Salesforce Invocable Actions. This is particularly useful to monitor actions invoked during Agentforce flows.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ActionName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the action.

### ActionType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** InvocableActionType being referenced.

### ActionVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The invocable action version.

### AgentAction

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### ApiCaller

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** Identifier of the API caller. This is only populated when the action is invoked from a REST API call.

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

### Duration

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Time (in nanos) taken to process this set of requests.

### FlowProcessType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The process type of the calling flow.

### FlowVersionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the version of the calling flow.

### InternalInvoker

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### InvocationSource

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### InvokingApexClassName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### PlannerIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The ID of the agent planner.

### PromptTemplate

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### RequestCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of invoked requests.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the user employing salesforce.com services, whether through the user interface or API.

