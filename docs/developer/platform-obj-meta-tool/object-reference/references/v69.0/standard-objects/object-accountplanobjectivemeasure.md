---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb535ecde905bae88cdaba3c1798be6ec57af1591415b5b6b41832de2c35b515
title: AccountPlanObjectiveMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountplanobjectivemeasure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjectivemeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ab9e47e4f6cf85124ac0cf7c3bc5b90c3140d5e07d90c5328f107f6a165be62
products:
  - Salesforce Platform
---

# AccountPlanObjectiveMeasure

Represents the performance of target metrics for an objective associated with the account plan.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if sales account plans are turned on.

## Fields

### AccountPlanObjMeasCalcDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** AccountPlanObjMeasCalcDef
- **Relationship type:** relationship
- **Refers to:** [AccountPlanObjMeasCalcDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjmeascalcdef.html)

### AccountPlanObjectiveId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The account plan objective associated with the measure.

This field is a relationship field.
- **Relationship name:** AccountPlanObjective
- **Relationship type:** masterdetail
- **Refers to:** [AccountPlanObjective](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjective.html)

### CurrentCurrencyValue

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The current value in currency for a measure associated with the account plan objective.

### CurrentNumberValue

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The current numerical value for a measure associated with the account plan objective.

### CurrentPercentValue

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The current value in percentage for a measure associated with the account plan objective.

### CurrentValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The current value for a measure associated with the account plan objective.

### CurrentValueTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 63.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the account plan objective measure.

### TargetCurrencyValue

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The target value in currency for a measure associated with the account plan objective.

### TargetNumberValue

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The target numerical value for a measure associated with the account plan objective.

### TargetPercentValue

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The target value in percentage for a measure associated with the account plan objective.

### TargetValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The target value for a measure associated with the account plan objective.

### ValueType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the type of value that's measured.
- **Possible values:**
  - **Currency** — Currency
  - **Number** — Number
  - **Percent** — Percent

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AccountPlanObjectiveMeasureChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AccountPlanObjectiveMeasureHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

