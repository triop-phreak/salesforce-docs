---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48ce850426b90ea12c8441332b1cfe4f5c23930ef8de827a74bff218d33f94b4
title: AutomatedActionCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-automatedactioncondition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedactioncondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3892b3b3ef02832cee635c1acadbdc2c3675751848e0b5052cfdb81254fe5a7
products:
  - Salesforce Platform
---
# AutomatedActionCondition

Represents the logical operator details for evaluating conditions in an automated action.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AutomatedActionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the automated action.

This field is a relationship field.
- **Relationship name:** AutomatedAction
- **Relationship type:** masterdetail
- **Refers to:** [AutomatedAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedaction.html)

### ConditionNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Reference number of the condition containing advanced filter logic.

### Operator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The logical operator for this condition.
- **Possible values:**
  - **Contains** — Contains
  - **EndsWith** — EndsWith
  - **Equal** — Equal
  - **GreaterThan** — GreaterThan
  - **GreaterThanOrEqual** — GreaterThanOrEqual
  - **IsChanged** — IsChanged
  - **IsNull** — IsNull
  - **LessThan** — LessThan
  - **LessThanOrEqual** — LessThanOrEqual
  - **NotEqual** — NotEqual
  - **StartsWith** — StartsWith

### ReferenceField

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The field to use for this condition.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of condition.
- **Possible values:**
  - **ExtraFilterCondition** — ExtraFilterCondition
  - **PrimaryFilterCondition** — PrimaryFilterCondition

### Value

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The value to compare to the `ReferenceField`.

