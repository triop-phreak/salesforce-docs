---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edec15c8ea0f28b4794b85e11dbc60dcaa390a4fbc0f95323dad4dd2ff2f322c
title: WorkStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workstep.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workstep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ef1770c18f0be194a9214a660c5494df0113f86bda2194a65192105c9bbbef1
products:
  - Salesforce Platform
---
# WorkStep

Represents a work step in a work plan.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ActionDefinition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The platform action that the work step executes. The possible values are the names of the flow and quick actions configured in your org. To launch Lightning Web Components from Work Steps, you must use `QuickAction` on the action definition.

### ActionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of platform action that the work step is associated with.
- **Possible values:**
  - **Flow** — Flow
  - **QuickAction** — QuickAction

### ActualDurationInMinutes

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The description of the work step.

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time the work step ends. The value must be greater than or equal to `StartTime`.

### EstimatedDurationInMinutes

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### ExecutionOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order in which the work step is executed. Only positive integer values or null are supported.

### Instructions

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### IsProgressControlled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IsTimed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The user-defined name of the work step.

### ParentRecordId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 54.0
- **Relationship name:** ParentRecord
- **Relationship type:** polymorphic
- **Refers to:** [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [UserAssistanceCapability](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userassistancecapability.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### ParentRecordType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0

### PausedFlowInterviewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The auto-populated ID of the flow interview paused by a user.
- **Relationship name:** PausedFlowInterview
- **Relationship type:** relationship
- **Refers to:** [FlowInterview](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterview.html)

### ProcessType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The flow process type launched from the work step.

The default value is `DataCaptureFlow`.
- **Possible values:**
  - **DataCaptureFlow** — DataCaptureFlow (default) — Data Capture Flow
  - **DiscoveryFrameworkFlow** — DiscoveryFrameworkFlow — Discovery Framework Data Capture Flow (Beta)
  - **FieldServiceMobileFlow** — FieldServiceMobileFlow — Field Service Mobile Flow
- **Default value:** DataCaptureFlow

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time the work step starts.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The customizable status of the work order. Every status must be mapped to a status category, but there can be status categories not mapped to a status.
- **Possible values:**
  - **Completed** — Completed
  - **In Progress** — In Progress
  - **New** — New
  - **Not Applicable** — Not Applicable
  - **Paused** — Paused

### StatusCategory

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The category that each status value belongs to. Each default status category is mapped to the corresponding default status. If you create a custom status, you must indicate which status category it belongs to. To learn which processes reference StatusCategory, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=service.fs_status_categories.htm&type=5).
- **Possible values:**
  - **Completed** — Completed
  - **InProgress** — InProgress
  - **New** — New
  - **NotApplicable** — NotApplicable
  - **Paused** — Paused

### WorkOrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the work order.
- **Relationship name:** WorkOrder
- **Relationship type:** relationship
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### WorkOrderLineItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the work order line item.
- **Relationship name:** WorkOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### WorkPlanExecutionOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the plan execution order.

### WorkPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the work plan.
- **Relationship name:** WorkPlan
- **Relationship type:** masterdetail
- **Refers to:** [WorkPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplan.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkStepChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [WorkStepFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkStepHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

