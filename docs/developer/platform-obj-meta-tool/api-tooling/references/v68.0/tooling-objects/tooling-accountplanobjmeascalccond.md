---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bd6fe7ff67449cccf9b57c16d24f94cad28c4362f78d51af43e39a22b12b471
title: AccountPlanObjMeasCalcCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-accountplanobjmeascalccond.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-accountplanobjmeascalccond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce4e6c55ad154154c0def3b626e41631ea02fae77d5647ad156733d6ac0a38bc
products:
  - Salesforce Platform
---
# AccountPlanObjMeasCalcCond

Represents a field and value combination for filtering records to include in the calculation of a sales account plan objective measure’s current value.

## Version

Introduced in API version 63.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AccountPlanObjMeasCalcDefId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The account plan objective measure calculation definition where this criteria is used.

This field is a relationship field.
- **Relationship name:** AccountPlanObjMeasCalcDef
- **Relationship type:** masterdetail
- **Refers to:** [AccountPlanObjMeasCalcDef](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-accountplanobjmeascalcdef.html)

### FieldName

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A field on the calculation definition’s `TargetObject` that you want to filter by. Fields on the Campaign, Case, Contact, or Opportunity objects are supported.

### Operation

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The logical operator for matching records with the specified field value.
- **Possible values:**
  - **Equals** — equals
  - **NotEqual** — not equal to
  - **LessThan** — less than
  - **GreaterThan** — greater than
  - **LessOrEqual** — less or equal
  - **GreaterOrEqual** — greater or equal
  - **Contains** — contains
  - **NotContain** — does not contain
  - **StartsWith** — StartsWith

### Value

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value to match for the specified field.

