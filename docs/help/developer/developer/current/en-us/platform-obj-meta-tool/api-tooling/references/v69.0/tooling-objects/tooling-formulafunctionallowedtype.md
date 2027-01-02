---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c1d1227dbc6d5e8860d730630218e131bd7940ba1cd06f2f48931337f1d5bf6
title: FormulaFunctionAllowedType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-formulafunctionallowedtype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-formulafunctionallowedtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad727886411b4b95c9dad136b98aa3b228777334b3001cc43f0019b4f97ba405
products:
  - Salesforce Platform
---

# FormulaFunctionAllowedType

Represents the functions that are supported in the given formula context.

## Version

Introduced in API version 48.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Special Access Rules
- Only users with the ViewSetup and Configuration permission can access FormulaFunctionAllowedType.

## Fields

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### FunctionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the supported function.

### Type

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The name of the formula type in which the function is supported.
- **Possible values:**
  - **VALIDATION** — VALIDATION
  - **VISUALFORCE** — VISUALFORCE
  - **FLOW** — FLOW
  - **CONVERSATION_MESSAGE** — CONVERSATION_MESSAGE
  - **LOYALTYFORMULA** — LOYALTYFORMULA
  - **FIELD_VALIDITY** — FIELD_VALIDITY
  - **CUSTOMFIELD** — CUSTOMFIELD
  - **DEFAULTVALUE** — DEFAULTVALUE

