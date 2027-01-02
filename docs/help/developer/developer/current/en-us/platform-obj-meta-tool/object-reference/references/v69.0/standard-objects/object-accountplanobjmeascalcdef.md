---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b61c96461c68d08d0dc9ad8f35de763fe2909a2542ef31ec079b58b69f507454
title: AccountPlanObjMeasCalcDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountplanobjmeascalcdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjmeascalcdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d69a4c340c04fa3b5caa56853b6c2fc8d982c6596aaff3a192be7bba0960ef2
products:
  - Salesforce Platform
---

# AccountPlanObjMeasCalcDef

Represents the definition of a target object, rollup field, and logic for calculating the current value of a sales account plan objective measure.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if sales account plans are turned on.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A summary of the calculation definition that’s visible to users when they select the definition for an account plan objective measure.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:

- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can’t include spaces
- can’t end with an underscore
- can’t contain 2 consecutive underscores

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the calculation definition.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for this calculation definition. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of these values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### RollupType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The method for calculating the account plan objective measure’s current value from records that match the calculation definition and any optional conditions.

In Setup, this field’s label is Calculation Type.
- **Possible values:**
  - **Count** — Count
  - **Max** — Max
  - **Min** — Min
  - **Sum** — Sum

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Only active calculation definitions are available for users to select when they specify an account plan objective measure.
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft
  - **Inactive** — Inactive

### TargetField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The field on `TargetObject` to use for calculating the account plan objective measure’s current value. Rollup fields on the Campaign, Case, Contact, or Opportunity object are supported.

In Setup, this field’s label is Rollup Field.

### TargetObject

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The object to use for calculating the account plan objective measure’s current value.
- **Possible values:**
  - **Campaign** — Campaign
  - **Case** — Case
  - **Contact** — Contact
  - **Opportunity** — Opportunity

### ValueType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The data type for calculating the account plan objective measure’s current value.
- **Possible values:**
  - **Currency** — Currency
  - **Number** — Number
  - **Percent** — Percent

## Usage

Let’s say that a calculation definition tracks the currency amount on opportunities. The calculation definition’s `TargetObject` is `Opportunity`, `TargetField` is `Amount`, and `RollupType` is `Sum`.

