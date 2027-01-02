---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e78d50c44fae197f0fa6faf95191b42390b32531aa474cb229444c859f376f4a
title: AgentHealthAlertEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-agenthealthalertevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agenthealthalertevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2794f2ce1a79c5e057c3ab573e914044a496dfd7e629be5f0d3e53cb1befb965
products:
  - Salesforce Platform
---

# AgentHealthAlertEvent

Represents a platform event that captures a health alert triggered for an agent. It includes details, such as the alert name, severity, status, observed value, firing key, rule evaluated, rule version, and the timestamp when the alert was triggered.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Einstein hawking C2C integration must be enabled for the org.

## Fields

### Agent

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The agent (BotDefinition) ID.

### AgentApiName

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The agent API name.

### Alert

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The AgentObsAlert ID.

### AlertName

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The alert name snapshot.

### Detail

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** A one-line detail, with no personally identifiable information (PII).

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0
- **Description:** Universally unique identifier assigned to each AgentHealthAlertEvent occurrence. It's used to distinguish between individual event instances.

### FiringKey

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The idempotency key.

### ObservedValue

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** The observed value in JSON format.

### Recipient

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** The recipients to notify.

### ReplayId

- **Type:** id
- **Properties:** Nillable
- **Description:** An identifier that marks the position of an event in the event stream, enabling subscribers to replay events from a specific point.

### RuleEvaluated

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** The alert rule in JSON format.

### RuleVersion

- **Type:** datetime
- **Properties:** Create, Nillable
- **Description:** The fired rule version.

### RunKey

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The run key in the format <workflowId>/<runId>.

### SchemaVersion

- **Type:** int
- **Properties:** Create, Nillable
- **Description:** The payload schema version.

### Severity

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The severity of the alert, either critical or warning.

### Status

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The status of the alert, either triggered or resolved.

### TriggeredAt

- **Type:** datetime
- **Properties:** Create, Nillable
- **Description:** The time when the alert was triggered.

