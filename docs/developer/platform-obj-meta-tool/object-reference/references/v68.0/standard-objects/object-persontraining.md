---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a137b75d8e5439a9bf1f5cccc30487df03f0059f21746c1d236f07f8d2260fcb
title: PersonTraining
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-persontraining.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persontraining.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cb9f6c59e1f6af5e14f8517d891ff949f6b3cbc30dbeb5e7b2383ab1d708a9e
products:
  - Salesforce Platform
---
# PersonTraining

Represents an assignment of a learning module in Workforce Engagement.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org requires a Workforce Engagement license and an Enablement Sites (myTrailhead) license. The user requires at least one Workforce Engagement permission set assigned to them: Workforce Engagement Admin, Workforce Engagement Analyst, Workforce Engagement Planner, or Workforce Engagement Agent.
- Workforce Engagement Management uses this object to route training to agents. To assign modules to agents, users with the Learning Manager profile require Read, Create, and View All Records access to this object. To receive routed modules, users with the Learner profile require Read access to this object.

## Fields

### AssigneeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A valid user ID for the user who’s assigned the training. `AssigneeId` can’t be empty if the `Status` field is Assigned. We recommend that you set `AssigneeId` to the value in `OwnerId`.

This is a relationship field.
- **Relationship name:** Assignee
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the learning module.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The user who owns the person training.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the training.

The default value is 'N'.
- **Possible values:**
  - **A** — Assigned — when the `Status` is assigned, the `AssigneeId` field can’t be empty.
  - **C** — Completed
  - **I** — In Progress
  - **N** — New
  - **P** — Paused

### TrainingId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the learning module.

This is a relationship field.
- **Relationship name:** Training
- **Relationship type:** relationship
- **Refers to:** [LearningContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningcontent.html)

### TrainingType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of training.
- **Possible values:**
  - **T** — Trailhead

## Usage

In version 54.0 and later releases, Workforce Engagement uses this object instead of the AgentTraining object to route learning modules to agents. If you set up agent engagement in your org in an earlier release, we rename AgentTraining records as PersonTraining records.

