---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aab2bbf11b17a2cc651a09dfca9336f08422993e7e98b268ff1fb7d7d4d4d99f
title: FlowOrchestrationInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-floworchestrationinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b14dc528ffce47e41d1f9b36d7b9179334e93ab77c11b05545f332d0292f8ea5
products:
  - Salesforce Platform
---
# FlowOrchestrationInstance

Represents a run-time instance of an orchestration.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- If sharing rules are defined for FlowOrchestrationInstance, they determine access to specific orchestration run records. Or the user must have the View All Data permission.

## Fields

### AuxiliaryTriggeringRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The related object ID or service appointment ID. This fields isn’t used by flow approval processes or orchestrations.

### CurrentStage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The API name of the stage that was running when the orchestration run was paused or failed because of an error in an action called by a step.

### Duration

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The duration of the orchestration instance in seconds. Durations are incremented until the orchestration is completed, canceled, or ends in an error.

### FlowDefinitionVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Relationship name:** FlowDefinitionVersion
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### FlowDefinitionVersionName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The fully qualified API name of the underlying orchestration.

Possible values are active flow approval processes and orchestrations in the org.

### FlowType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The flow type of the orchestration that created the orchestration work item.
- **Possible values:**
  - **ApprovalOrchAutolnch** — ApprovalOrchAutolnch — Autolaunched Flow Approval Process
  - **ApprovalOrchRecTrigAftSave** — ApprovalOrchRecTrigAftSave — Record-Triggered After Save Flow Approval Process
  - **ExtSysChgFlowAppvl** — ExtSysChgFlowAppvl — External System Change-Triggered Flow Approval Process
  - **ExtSysChgOrch** — ExtSysChgOrch — External System Change-Triggered Orchestration
  - **OrchAutolnch** — OrchAutolnch — Autolaunched No Trigger Orchestration
  - **OrchRecTrigAftSave** — OrchRecTrigAftSave — Record-Triggered After Save Orchestration

### InterviewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The globally unique flow interview ID associated with the orchestration instance.

This field is a relationship field.
- **Relationship name:** Interview
- **Relationship type:** relationship
- **Refers to:** [FlowInterview](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterview.html)

### IsDebugRun

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the instance was executed from a debug run. The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name for the orchestration instance.

### OrchestrationDeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The developer name of the flow definition associated with the orchestration run.

### OrchestrationLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The label of the orchestration.

### OrchestrationName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the orchestration run.
- **Possible values:**
  - **Canceled** — Canceled — The orchestration instance was canceled.
  - **Completed** — Completed — The orchestration instance completed.
  - **Error** — Error — The orchestration instance, or a stage or step within the orchestration instance, encountered an error.
  - **InProgress** — InProgress — The orchestration instance is in progress.
  - **Suspended** — Suspended — The orchestration instance was suspended.

### TriggeringRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the record that triggered the record-triggered orchestration.

### TriggeringRecordType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The name of the Salesforce object configured to trigger the orchestration.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowOrchestrationInstanceFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FlowOrchestrationInstanceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FlowOrchestrationInstanceOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FlowOrchestrationInstanceShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

