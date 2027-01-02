---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd155652ad7cea57c4799c5bac296b97cb2779daad0f8b242530948d1684901e
title: ProcessInstanceStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-processinstancestep.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processinstancestep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac5d6168abf4152f2882578f3c7d3d6974f720a9e4ff0295d116093edde2c307
products:
  - Salesforce Platform
---
# ProcessInstanceStep

Represents one work item in an approval process (ProcessInstance).

ProcessInstanceStep fields are never populated for approval process instances that were completed before the Summer '14 rollout. For approval process instances that were pending during the Summer '14 rollout, all ProcessInstanceStep fields are populated only after the approval process instance is next acted upon after the Summer '14 rollout.

**note:** Exceptions apply to approval history data retrieved with this object and are available only via SOAP API. For each approval process instance that was pending when Summer '14 became available for your organization, some field values are never populated or are populated only after the rollout. Other fields are populated only after the approval process instance is next acted upon—such as when a user approves, rejects, or reassigns an approval request—after the Summer '14 rollout.

## Version

Introduced in API version 8.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ActorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user who’s assigned to this approval step.

This is a polymorphic relationship field.
- **Relationship name:** Actor
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Comments

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Limit: 4,000 bytes.

The contents of this field can be publicly viewed.

### ElapsedTimeInDays

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The total time in days since this step was started.

### ElapsedTimeInHours

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The total time in hours since this step was started.

### ElapsedTimeInMinutes

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The total time in minutes since this step was started.

### OriginalActorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user who was originally assigned to this approval step.

This is a polymorphic relationship field.
- **Relationship name:** OriginalActor
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ProcessInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the ProcessInstance that this approval step belongs to.

This is a relationship field.
- **Relationship name:** ProcessInstance
- **Relationship type:** relationship
- **Refers to:** [ProcessInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processinstance.html)

### StepNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 23.0
- **Description:** ID of the node currently assigned to this approval step.
- **Relationship name:** StepNode
- **Relationship type:** relationship
- **Refers to:** [ProcessNode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processnode.html)

### StepStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of this approval step.

- Approved
- Fault
- Held
- NoResponse
- Pending
- Reassigned
- Rejected
- Removed
- Started

If the approval step requires unanimous approval and one approver rejects the request, the value of this field for the other approvers changes to NoResponse. Likewise, if approval is based on the first response and an approver responds, the value of this field for the other approvers changes to NoResponse.

## Usage

Query or retrieve a new step in an approval process (ProcessInstance).

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProcessInstanceStepChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 58.0.

