---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f65fe7b9d428565d8ff3aff7aeb9e9cd8f60d8fde9891775acafe9530a58828
title: UiFormulaRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-uiformularule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-uiformularule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f51eebd9eb2387e1aff63a8070b478beb45b03934d5d58db8d9d520728dfed03
products:
  - Salesforce Platform
---
# UiFormulaRule

Represents a set of one or more filters that define the conditions under which a component displays on a Lightning page.

## Version

Introduced in API version 39.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### AssociatedElementId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents a parent component that UiFormulaRule is associated with, such as PromptVersion.

This is a relationship field.
- **Relationship name:** AssociatedElement
- **Relationship type:** polymorphic
- **Refers to:** ComponentInstance, ComponentInstancePropertyListItem, FlexipageFieldInstance, [PromptVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promptversion.html), UiAppFeatureActivationCrit, UiFormatSpecification

### BooleanFilter

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the filter logic applied to UiFormulaRule. References the UI formula rule stored by UiFormulaCriterion based on the sortIndex, such as ((1 && 3) || 2).

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Represents the API name of the UiFormulaRule.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Formula

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Represents the formula source string of UiFormulaRule.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Represents the language of the UiFormulaRule.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Required. Represents the label of the UiFormulaRule.

### ParentKeyPrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** Represents the three-digit prefix for AssociatedElementId.

