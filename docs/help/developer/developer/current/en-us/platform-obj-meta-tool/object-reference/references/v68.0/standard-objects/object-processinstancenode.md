---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4eaa8c21ad923437910476306b7cfa139889a582a09c3dec0780cd384d92d452
title: ProcessInstanceNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-processinstancenode.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processinstancenode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c071fe4316f0a70873b1cc88ccbccc3cdcd0730bcf9614c3bbbc279aee93909
products:
  - Salesforce Platform
---
# ProcessInstanceNode

Represents a step in an instance of an approval process. Compare to ProcessNode, which describes the step in a process definition. Use this object to retrieve approval history.

ProcessInstanceNode fields are never populated for approval process instances that were completed before the Summer '14 rollout. For approval process instances that were pending during the Summer '14 rollout, all ProcessInstanceNode fields are populated only after the approval process instance is next acted upon after the Summer '14 rollout.

**note:** Exceptions apply to approval history data retrieved with this object and are available only via SOAP API. For each approval process instance that was pending when Summer '14 became available for your organization, some field values are never populated or are populated only after the rollout. Other fields are populated only after the approval process instance is next acted upon—such as when a user approves, rejects, or reassigns an approval request—after the Summer '14 rollout.

## Version

Introduced in API version 31.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### CompletedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The completion date and time of this step in the approval process. The `ElapsedTimeDay, ElapsedTimeHours`, and `ElapsedTimeMinutes` field values are calculated using `CompletedDate`.

### ElapsedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total time in days since this step was started.

### ElapsedTimeInHours

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total time in hours since this step was started.

### ElapsedTimeInMinutes

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total time in minutes since this step was started.

### LastActorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The last actor that approved or rejected this step.

This is a relationship field.
- **Relationship name:** LastActor
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### NodeStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of this approval instance, for example Started, Pending, or Approved.

### ProcessInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The approval process this step is part of.

This is a relationship field.
- **Relationship name:** ProcessInstance
- **Relationship type:** relationship
- **Refers to:** [ProcessInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processinstance.html)

### ProcessNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The identifier for this step.

This is a relationship field.
- **Relationship name:** ProcessNode
- **Relationship type:** relationship
- **Refers to:** [ProcessNode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processnode.html)

### ProcessNodeName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of this step.

The contents of this field can be publicly viewed.

