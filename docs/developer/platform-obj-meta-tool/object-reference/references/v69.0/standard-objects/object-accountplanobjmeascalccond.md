---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 360c4dd8a35e1f1d1862052a19fbb63c7d4745154ae3b449b7df89e183b58cc8
title: AccountPlanObjMeasCalcCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountplanobjmeascalccond.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjmeascalccond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01919320d62ee67a333db6a8b471b5aa54a8fa77ac3a2033f2f71f2b422bacf9
products:
  - Salesforce Platform
---

# AccountPlanObjMeasCalcCond

Represents a field and value combination for filtering records to include in the calculation of a sales account plan objective measure’s current value.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if sales account plans are turned on.

## Fields

### AccountPlanObjMeasCalcDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The account plan objective measure calculation definition where this criteria is used.

This field is a relationship field.
- **Relationship name:** AccountPlanObjMeasCalcDef
- **Relationship type:** masterdetail
- **Refers to:** [AccountPlanObjMeasCalcDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjmeascalcdef.html)

### FieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A field on the calculation definition’s `TargetObject` that you want to filter by. Fields on the Campaign, Case, Contact, or Opportunity objects are supported.

### Operation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The logical operator for matching records with the specified field value.
- **Possible values:**
  - **Contains** — Contains
  - **Equals** — Equals
  - **GreaterOrEqual** — GreaterOrEqual
  - **GreaterThan** — GreaterThan
  - **LessOrEqual** — LessOrEqual
  - **LessThan** — LessThan
  - **NotContain** — NotContain
  - **NotEqual** — NotEqual
  - **StartsWith** — StartsWith

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value to match for the specified field.

## Usage

Let’s say that a calculation definition tracks the currency amount on Closed Won opportunities. The calculation definition’s `TargetObject` is `Opportunity`, and the condition further specifies these values.

- `FieldName` is `StageName`.
- `Operation` is `Equals`.
- `Value` is `ClosedWon`.

