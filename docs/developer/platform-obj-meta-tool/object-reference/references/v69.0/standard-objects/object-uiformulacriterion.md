---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dd5bb96c0a9dc43e01de9a5b764bef976faa0e1e0d3207b1a94e28d7c293d3d
title: UiFormulaCriterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-uiformulacriterion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-uiformulacriterion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30c03d4fd84243f67642c74365b95fec469decfc6d5bdf469cc631e6713a080f
products:
  - Salesforce Platform
---
# UiFormulaCriterion

Represents a filter that helps define component visibility on a Lightning page.

## Version

Introduced in API version 39.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### LeftHandSide

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Represents the field that the filter is based on. For example, `AMOUNT`.

### OperatorId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the filter operator. Valid values are:

- `CONTAINS`
- `EQUAL`
- `GE`—greater than or equal
- `GT`—greater than
- `LE`—less than or equal
- `LT`—less than
- `NE`—not equal

This is a relationship field.

### ParentKeyPrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** Represents the three-digit prefix of the parent ID.

### RightHandSide

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the value used to evaluate the component’s visibility. For example, 1000000.

### RuleId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Represents the formula rule ID.

This is a relationship field.
- **Relationship name:** Rule
- **Relationship type:** masterdetail
- **Refers to:** [UiFormulaRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-uiformularule.html)

