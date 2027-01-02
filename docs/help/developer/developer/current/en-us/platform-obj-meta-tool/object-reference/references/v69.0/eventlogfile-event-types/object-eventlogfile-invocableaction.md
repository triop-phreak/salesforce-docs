---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aec5c32f8c789e28e66387803a911395188ba8689d1e990f790193a188303b3b
title: Invocable Action Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-invocableaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-invocableaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a837cb2799aed140ebad5a6673111a24ec4c35ad993565f3833a43a9c4e288de
products:
  - Salesforce Platform
---

# Invocable Action Event Type

Invocable Action events capture the calls to Salesforce Invocable Actions. This is particularly useful to monitor actions invoked during Agentforce flows. This event type is available in API versions 64.0 and later.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### ACTION_NAME

- **Type**: String
- **Description**: Name of the action.

### ACTION_TYPE

- **Type**: String
- **Description**: InvocableActionType being referenced.

### ACTION_VERSION

- **Type**: String
- **Description**: The invocable action version.

### AGENT_ACTION

- **Type**: String
- **Description**: The API name of the agent action that invoked the action. This field is available in API version 66.0 or later.

### API_CALLER

- **Type**: String
- **Description**: Identifier of the API caller. This is only populated when the action is invoked from a REST API call. This field is available in API version 66.0 or later.

### BOT_IDENTIFIER

- **Type**: string
- **Description**: The ID of the bot.

### BOT_SESSION_IDENTIFIER

- **Type**: string
- **Description**: The bot session ID.

### DURATION

- **Type**: String
- **Description**: Time (in nanos) taken to process this set of requests.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `InvocableAction`.

### FLOW_PROCESS_TYPE

- **Type**: String
- **Description**: The process type of the calling flow.

### FLOW_VERSION_ID

- **Type**: String
- **Description**: The ID of the version of the calling flow.

### INVOCATION_SOURCE

- **Type**: String
- **Description**: Indicates the source type that invoked the action. This field is available in API version 66.0 or later.
- **Valid values**:

  - Agent Action
  - Apex
  - Bot
  - Flow
  - Internal
  - Prompt Template
  - REST

### INVOKING_APEX_CLASS_NAME

- **Type**: String
- **Description**: The fully qualified name of the Apex class that invoked the action. This field is available in API version 66.0 or later.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The number of invoked requests.

### PLANNER_IDENTIFIER

- **Type**: string
- **Description**: The ID of the agent planner.

### PROMPT_TEMPLATE

- **Type**: string
- **Description**: The API name of the prompt template that invoked the action. This field is available in API version 66.0 or later.

### REQUEST_COUNT

- **Type**: Number
- **Description**: The number of invoked requests.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### USER_ID

- **Type**: String
- **Description**: ID of the user employing salesforce.com services, whether through the user interface or API
