---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05cfb4c25581ad465f94f90469f47945c52c7f1c370c9a60467c8dd4a8a5b311
title: FlowOrchestrationStageInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-floworchestrationstageinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationstageinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27716bda200d60fd12c79f31bbb91d6ac7b200feb39ce489bea79e4a895b3c29
products:
  - Salesforce Platform
---
# FlowOrchestrationStageInstance

Represents a run-time instance of a stage in a run-time instance of an orchestration.

## Version

Introduced in API version 53.0.

This read-only object is available in API version 53.0 and later.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- If sharing rules are defined for FlowOrchestrationStageInstance, they determine access to specific orchestration stage run records. Or the user must have the View All Data permission.

## Fields

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the flow orchestration stage instance. This label helps users and administrators differentiate between step instances from the same orchestration.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The API name for the flow orchestration stage instance.

### OrchestrationInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the FlowOrchestrationInstance associated with the orchestration stage instance.

This field is a relationship field.
- **Relationship name:** OrchestrationInstance
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestrationInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationinstance.html)

### OrchestrationName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The API name of flow orchestration stage instance.

### Position

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** For internal use only.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The run status of the orchestration stage instance.
- **Possible values:**
  - **Completed** — Completed — The stage instance completed.
  - **Discontinued** — Discontinued — The stage was in progress or completed when the orchestration instance encountered an error.
  - **Error** — Error — The stage instance encountered an error, an instance of a background step within the stage encountered and error, or an autolaunched flow called by a background step within the stage encountered an error.
  - **InProgress** — InProgress — The stage instance is in progress.
  - **Suspended** — Suspended — The stage was in progress when the orchestration instance was manually suspended.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowOrchestrationStageInstanceFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FlowOrchestrationStageInstanceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FlowOrchestrationStageInstanceOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FlowOrchestrationStageInstanceShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

