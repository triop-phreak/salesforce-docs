---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 375b4a2892b12a6adb26aab536f171cf78b7bde0049b112640d4c83ff709f66c
title: FlowOrchestrationStepInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-floworchestrationstepinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationstepinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98629c41e4d732e546cbeb86e4172273e6d86edb9e2c207b41ee4c6e45b1d556
products:
  - Salesforce Platform
---
# FlowOrchestrationStepInstance

Represents a run-time instance of a step in a run-time instance of a stage of a run-time instance of an orchestration.

## Version

Introduced in API version 53.0.

This read-only object is available in API version 53.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- If sharing rules are defined for FlowOrchestrationStepInstance, they determine access to specific orchestration step run records. Or the user must have the View All Data permission.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0
- **Description:** The description of the step.

### InProgressStepOutputs

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 61.0

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label of the step.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The API name of the step.

### OrchestrationInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the FlowOrchestrationInstance associated with the orchestration step instance.

This field is a relationship field.
- **Relationship name:** OrchestrationInstance
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestrationInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationinstance.html)

### OrchestrationName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### OrchestrationStageName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### RelatedRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0

### StageInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the FlowOrchestrationStageInstance associated with the orchestration step instance.

This field is a relationship field.
- **Relationship name:** StageInstance
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestrationStageInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationstageinstance.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the orchestration step instance.
- **Possible values:**
  - **Completed** — Completed — The step instance completed.
  - **Discontinued** — Discontinued — The step instance was in progress or completed when it’s associated stage instance completed, or the step was in progress or completed when the orchestration instance encountered an error.
  - **Error** — Error — The step instance encountered an error or the autolaunched flow associated with a step instance encountered an error.
  - **InProgress** — InProgress — The step instance is running, the step instance was in progress when its associated stage encountered an error, or the screen flow associated with the step instance encountered an error.
  - **NotStarted** — NotStarted — The step instance was created, but hasn’t met its entry condition.

### StepType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of step.
- **Possible values:**
  - **InteractiveStep** — InteractiveStep — Interactive Step
  - **BackgroundStep** — BackgroundStep — Background Step
  - **AynchronousBackgroundStep** — AynchronousBackgroundStep — Asynchronous Background StepThis value is available in API version 54.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowOrchestrationStepInstanceFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FlowOrchestrationStepInstanceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FlowOrchestrationStepInstanceOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FlowOrchestrationStepInstanceShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

