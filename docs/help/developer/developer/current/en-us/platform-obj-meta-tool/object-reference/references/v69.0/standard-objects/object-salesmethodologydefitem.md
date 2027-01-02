---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54e7a38716e2e4589188f7188e1069120420a21edd10a86e120ddcf02e5852e4
title: SalesMethodologyDefItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesmethodologydefitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesmethodologydefitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5ae6910da320556d8ac19548344f78068f10f7c8a7624c9d52aa123ebc3d437
products:
  - Salesforce Platform
---
# SalesMethodologyDefItem

Represents the individual criteria for each stage of a sales methodology.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object turn on the `userHasSalesMethodologyEnabled`, `OrgPreferences`, `SalesMethodologyPref`, and `PipelineInspectorUser` permissions. To read records, users must have the `userHasSalesMethodologyEnabled` permission. To create, edit, or delete records, users must have the `CustomizeApplication` user permission.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Details about a specific stage or criteria of a sales methodology and its purpose.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name for the sales methodology stage or criteria. The name:

- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores

In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### InputType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Indicates the input type of the sales methodology criteria.
- **Possible values:**
  - **Boolean** — Boolean
  - **Number** — Number
  - **Picklist** — Picklist

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. Indicates if the sales methodology criteria is active (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the sales methodology item.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The label for the sales methodology stage or criteria. This display value is the internal label that doesn't get translated.

### MaxValue

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Defines the upper bound for numeric input items. It applies when `InputType` is a numeric type (e.g., a slider or score field). When `InputType` is not numeric (e.g., picklist, boolean, text), `MaxValue` is not used. .

### PicklistTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** PicklistType
- **Relationship type:** relationship
- **Refers to:** SharedPicklistDefinition

### SalesMethodologyDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the parent sales methodology definition.

This field is a relationship field.
- **Relationship name:** SalesMethodologyDef
- **Relationship type:** relationship
- **Refers to:** [SalesMethodologyDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesmethodologydef.html)

### ShortHand

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The initial that represents the methodology stage or criteria.

### SortOrder

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. The display order number of the sales methodology stage or criteria.

