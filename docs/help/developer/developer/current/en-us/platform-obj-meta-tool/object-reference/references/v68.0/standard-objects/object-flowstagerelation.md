---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4decb919c2e57b9b73fa2a7f42c273ecc37d3d7772cfc86da424c9aa0c09e5af
title: FlowStageRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-flowstagerelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowstagerelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df52907a22bfac0e6239a95fdd019d76911249e4c4e2cb30e379c3f0645dfb3e
products:
  - Salesforce Platform
---
# FlowStageRelation

Represents a relationship between a paused flow interview and its stages. When a flow interview is paused, Salesforce creates a FlowStageRelation record for each stage that’s set to the `$Flow.CurrentStage` or `$Flow.ActiveStages` global variable.

## Version

Introduced in API version 42.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Fields

### FlexIndex

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated ID of this relation.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The flow interview that the record is related to.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** masterdetail
- **Refers to:** [FlowInterview](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterview.html)

### StageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** Stage
- **Relationship type:** relationship
- **Refers to:** InteractionStage

### StageLabel

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** Label for the stage. If the stage is translated, the label respects the language of the user who is querying the label.

### StageOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The order of this stage when the flow interview was paused. This order may differ from the order in the stage definition.

- If the type is Active, the order corresponds to the order of the stage in `$Flow.ActiveStages`.
- If the type is Current and corresponds to an active stage, the order matches the order of the active stage.
- If the type is Current and doesn't correspond to an active stage, the order is 0.

### StageType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Type of stage. The valid values are:

- Current: Identifies that the stage is set to `$Flow.CurrentStage`.
- Active: Identifies that the stage is set to `$Flow.ActiveStages`.
- **Possible values:**
  - **$Flow.CurrentStage** — $Flow.CurrentStage
  - **$Flow.ActiveStages** — $Flow.ActiveStages

## Usage

You can use the FlowStageRelation records to represent the paused interview and its active and current stages visually.

For example, an Online Purchasing flow interview starts with several stages in $Flow.ActiveStages. If the interview is paused, Salesforce creates a FlowStageRelation record for each stage in `$Flow.ActiveStages` or `$Flow.CurrentStage`.

| StageLabel | StageType | StageOrder |
| --- | --- | --- |
| Review Cart | Active | 0 |
| Shipping Details | Active | 1 |
| Billing Details | Active | 2 |
| Payment Details | Active | 3 |
| Order Confirmation | Active | 4 |
| Shipping Details | Current | 1 |

