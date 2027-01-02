---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99eff1bde1a3d8f7f624fc4a074ab336363ed1dbe7c1531ddbb57d4061cb8c70
title: FormulaFunctionAllowedType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-formulafunctionallowedtype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-formulafunctionallowedtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 261b7bf85b81fc54b03e4f3c85e7c6aea4c43435b5117ae1d95aef7af14dfbf2
products:
  - Salesforce Platform
---
# FormulaFunctionAllowedType

Represents the functions that are supported in the given formula context.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### FunctionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the supported function.

This is a relationship field.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The name of the formula type in which the function is supported.
- **Possible values:**
  - **FLOW** — FLOW
  - **VALIDATION** — VALIDATION
  - **VISUALFORCE** — VISUALFORCE

