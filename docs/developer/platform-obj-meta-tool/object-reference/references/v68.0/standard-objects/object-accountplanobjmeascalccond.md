---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55b82ec0fab9a2bdae61aba2cf629a4adda2975c1cae95c96694754d48af5e22
title: AccountPlanObjMeasCalcCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-accountplanobjmeascalccond.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjmeascalccond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14820f8189d74eeb25582861538818bf6eb8cc2fec7b00de024f508f10a84eab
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

