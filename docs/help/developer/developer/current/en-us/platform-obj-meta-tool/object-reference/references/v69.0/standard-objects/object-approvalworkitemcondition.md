---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5db8bc4c801b7906fc261bf5c9f6994e36e93601b4a1fce9b36a8791e8217e8e
title: ApprovalWorkItemCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-approvalworkitemcondition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitemcondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f3f90a1ef1cb1f1fbdfe5b1e6bf4d1bb026f8df916f75c0c86ca539c328329c
products:
  - Salesforce Platform
---

# ApprovalWorkItemCondition

Represents a condition for starting and concluding an approval step that's evaluated as part of the smart approval process.

## Version

Introduced in API version 64.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- This object is available in Enterprise, Professional, Unlimited, and Developer Editions where Advanced Approvals is enabled with the Modify All Data or the Approval Admin user permission.

## Fields

### ApprovalWorkItemCriteriaId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The approval work item criteria associated with the approval work item condition. The approval work item criteria defines the logic by which the approval conditions are evaluated.

This field is a relationship field.
- **Relationship name:** ApprovalWorkItemCriteria
- **Relationship type:** masterdetail
- **Refers to:** [ApprovalWorkItemCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitemcriteria.html)

### ConditionSequencePosition

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The order in which the condition is evaluated relative to other conditions that are part of the requirement logic.

### HasEvaluationSucceeded

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the first value (left side) evaluates against the second value (right side) successfully (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### IsConditionExcluded

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Indicates whether the condition must be excluded from evaluation (`true`) or not (`false`) in an auto-approval process.

The default value is `false`.
- **Default value:** false

### LeftValue

- **Type:** textarea
- **Properties:** Nillable, Update
- **Description:** The first value of the condition that's evaluated against the second value.

### LeftValueDataType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The data type of the first operand (left side) in this condition.
- **Possible values:**
  - **Apex** — Apex
  - **Boolean** — Boolean
  - **Currency** — Currency
  - **Date** — Date
  - **DateTime** — DateTime — Date/Time
  - **MultiSelectPicklist** — MultiSelectPicklist — Multi-Select Picklist
  - **Number** — Number
  - **Other** — Other
  - **Picklist** — Picklist
  - **Text** — Text
  - **Time** — Time

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The sequentially-generated name of the approval work item condition record, for example AWCO-000000071.

### OperatorType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The operator for the condition.
- **Possible values:**
  - **Contains** — Contains
  - **EndsWith** — EndsWith
  - **Equal** — Equal
  - **GreaterThan** — GreaterThan
  - **GreaterThanOrEqualTo** — GreaterThanOrEqualTo
  - **HasError** — HasError
  - **In** — In
  - **IsBlank** — IsBlank
  - **IsChanged** — IsChanged
  - **IsEmpty** — IsEmpty
  - **IsNull** — IsNull
  - **LessThan** — LessThan
  - **LessThanOrEqualTo** — LessThanOrEqualTo
  - **None** — None
  - **NotEqualTo** — NotEqualTo
  - **NotIn** — NotIn
  - **StartsWith** — StartsWith
  - **WasSelected** — WasSelected
  - **WasSet** — WasSet
  - **WasVisited** — WasVisited

### RightValue

- **Type:** textarea
- **Properties:** Nillable, Update
- **Description:** The second value (right side) of the condition that's evaluated against the first value.

### RightValueDataType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The data type of the second operand for the condition.
- **Possible values:**
  - **Apex** — Apex
  - **Boolean** — Boolean
  - **Currency** — Currency
  - **Date** — Date
  - **DateTime** — DateTime — Date/Time
  - **MultiSelectPicklist** — MultiSelectPicklist — Multi-Select Picklist
  - **Number** — Number
  - **Other** — Other
  - **Picklist** — Picklist
  - **Text** — Text
  - **Time** — Time

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApprovalWorkItemConditionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ApprovalWorkItemConditionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

