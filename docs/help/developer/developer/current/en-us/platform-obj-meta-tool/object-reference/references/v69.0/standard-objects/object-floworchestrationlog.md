---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50b8d9a5b7e75b7ae75b03ddfd7c511c6167985a5f97e8955d085827d216fb6e
title: FlowOrchestrationLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-floworchestrationlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce48eb18de6fa6c5948c20565dfed679378668dc03fcceafa777f9cd7776a2ed
products:
  - Salesforce Platform
---
# FlowOrchestrationLog

Represents logging data for a FlowOrchestrationInstance.

## Version

Introduced in API version 54.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- If sharing rules are defined for FlowOrchestrationInstance and the Inherit orchestration run sharing rules to control orchestration run log record access setting is enabled, then orchestration run log record access is inherited from related orchestration run records. If the Inherit orchestration run sharing rules to control orchestration run log record access setting isn’t enabled, a user must have the Manage Flow permission. Or the user must have the View All Data permission.

## Fields

### Actor

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** For an interactive step, the user that completed the work item.

For a background or MuleSoft step, the username of the user that the step ran as.

### Assignee

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** For an interactive step, the user, group, or queue assigned to a work item when the FlowOrchestrationLog relates to an interactive FlowOrchestrationStep.

### AssigneeType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** For an interactive step, the assignee type associated with an interactive step's work item.
- **Possible values:**
  - **Group** — Group
  - **Invalid** — Invalid
  - **Queue** — Queue
  - **User** — User

### Comments

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The string stored in an output variable with the API name of Comments from a flow called by a completed orchestration step.

### Context

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the record where the assigned user completed the flow associated with an interactive step in the Work Guide component.

### Duration

- **Type:** long
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A long number that indicates the duration, in seconds, of the associated FlowOrchestrationInstance, FlowOrchestrationStage, FlowOrchestrationStep, or FlowOrchestrationWorkItem.

### Kind

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The milestone associated with the FlowOrchestrationLog.
- **Possible values:**
  - **CancelInstance** — CancelInstance — The associated FlowOrchestrationInstance was canceled.
  - **DiscontinueStage** — DiscontinueStage — The associated FlowOrchestrationStage was discontinued.
  - **DiscontinueStep** — DiscontinueStep — The associated FlowOrchestrationStep was discontinued.
  - **EndInstance** — EndInstance — The associated FlowOrchestrationInstance was completed successfully.
  - **EndStage** — EndStage — The associated FlowOrchestrationStage was exited successfully.
  - **EndStep** — EndStep — The associated FlowOrchestrationStep was exited successfully.
  - **EndWorkItem** — EndWorkItem — The associated FlowOrchestrationWorkItem was completed successfully.
  - **FailInstance** — FailInstance — The associated FlowOrchestrationInstance encountered an error.
  - **FailStage** — FailStage — The associated FlowOrchestrationStage encountered an error.
  - **FailStep** — FailStep — The associated FlowOrchestrationStep encountered an error.
  - **ResumeInstance** — ResumeInstance — A failed or paused orchestration instance was resumed.
  - **ReassignWorkItem** — ReassignWorkItem — The associated FlowOrchestrationWorkItem was reassigned.
  - **RunRecallPath** — RunRecallPath — The associated approval submission was recalled.
  - **StartInstance** — StartInstance — The associated FlowOrchestrationInstance started.
  - **StartStage** — StartStage — The associated FlowOrchestrationStage started.
  - **StartStep** — StartStep — The associated FlowOrchestrationStep started.
  - **StartWorkItem** — StartWorkItem — The associated FlowOrchestrationWorkItem started.
  - **SuspendInstance** — SuspendInstance — The associated FlowOrchestrationInstance was suspended.
  - **SuspendStage** — SuspendStage — The associated FlowOrchestrationStage was suspended.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name for the FlowOrchestrationLog record.

### OrchestrationInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** OrchestrationInstance
- **Relationship type:** masterdetail
- **Refers to:** [FlowOrchestrationInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationinstance.html)

### OrchestrationName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The API name of the orchestration.

### OrchestrationVersion

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** An integer for the FlowDefinitionVersion of the orchestration associated with the FlowOrchestrationLog.

### StageName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The API name of the stage in the associated orchestration.

### StepName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The API name of the step in the associated orchestration.

### Timestamp

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the FlowOrchestrationLog milestone occured.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowOrchestrationLogFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FlowOrchestrationLogHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FlowOrchestrationLogOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FlowOrchestrationLogShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

