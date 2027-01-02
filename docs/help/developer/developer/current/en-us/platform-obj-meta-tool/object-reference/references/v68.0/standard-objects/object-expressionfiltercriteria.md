---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 715d60bb28fe4e4b2f31ed32ecfa39f367297e56269d360c88633946933396f9
title: ExpressionFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-expressionfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expressionfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ea77ba92e9593ccb336f44911c86dc7728b01a43e89e467cd2c162bc345ed9c
products:
  - Salesforce Platform
---
# ExpressionFilterCriteria

Represents a condition in an expression that’s used to control the execution of macro instructions.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExpressionFilterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the ExpressionFilter object that references this condition.
- **Relationship name:** ExpressionFilter
- **Relationship type:** masterdetail
- **Refers to:** [ExpressionFilter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expressionfilter.html)

### FilterTarget

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The target object or field used in the condition. For example, to create a condition that applies to new cases, use `Case.Status` as the `FilterTarget`.

### FilterTargetValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Optional. The value that’s compared to the value of the FilterTarget. For example, to create a condition that applies to new cases, use `New` as the `FilterTargetValue`.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Optional. A label for the condition.

### Operation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Specifies the operator used to compare the target field and the target value. For example, to create a condition that applies to new cases, use EQUALS for the `Operation` field, as in `Case.Status EQUALS New`.
- **Possible values:**
  - **EQUALS** — EQUALS
  - **NOTEQUALS** — NOTEQUALS
  - **CONTAINS** — CONTAINS
  - **NOTCONTAIN** — NOTCONTAIN

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The order in which the criteria are evaluated.

## Usage

ExpressionFilterCriteria is a child object of the [ExpressionFilter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expressionfilter.md) object. Use these objects with the `IF` and `ELSEIF` operations in a [MacroInstruction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-macroinstruction.md) to control instruction execution. Each condition in a ExpressionFilterCriteria compares a target object or field to a value using a condition operator; for example, `Case.Status EQUALS New`.

