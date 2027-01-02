---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae5550e9bccd953d8aa581ea0e39ed8b28b6ea4408898a8746705932a1cef220
title: MLModelFactorComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mlmodelfactorcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlmodelfactorcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef02eb3bc0a94f2982b0e4bed21fb993e0e151f5768b4e54647a750b52f3c815
products:
  - Salesforce Platform
---
# MLModelFactorComponent

Represents information about the related MLModelFactor. For example, this object can represent a field value or a field range such as “Title = CEO” or “Annual Revenue >10000000”.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Available with Einstein Prediction Builder and Einstein Recommendation Builder.

## Fields

### FactorLabelKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Maps the model factor component to a label that can be displayed to the user.

### FeatureType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** `FeatureType` and `FeatureValue` indicate a feature that doesn’t have a corresponding field. For example, to indicate the feature “Percent = 97%”, the `FeatureType` is `Percent` and the `FeatureValue` is `97`.
- **Possible values:**
  - **Binary** — Binary
  - **Combobox** — Combobox
  - **Currency** — Currency
  - **Date** — Date
  - **DateTime** — DateTime
  - **Email** — Email
  - **ID** — ID
  - **Integral** — Integral
  - **MultiPicklist** — MultiPicklist
  - **Percent** — Percent
  - **Phone** — Phone
  - **Picklist** — Picklist
  - **Real** — Real
  - **Text** — Text
  - **TextArea** — TextArea
  - **URL** — URL

### FeatureValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The feature’s value. See `FeatureType`.

### LeftHandDerivedField

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** If the model factor component is an equation, this field represents the name of the field on the left side of the equation. For example, if the model factor component is `Title = CEO`, this value is `Title`.

### ModelFactorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related MLModelFactor.

This field is a relationship field.
- **Relationship name:** ModelFactor
- **Relationship type:** masterdetail
- **Refers to:** [MLModelFactor](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlmodelfactor.html)

### ModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the related MLModel.

This field is a relationship field.
- **Relationship name:** Model
- **Relationship type:** relationship
- **Refers to:** [MLModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlmodel.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The automatically generated ID that uniquely identifies the model.

### Operator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** If the model factor component is an equation, this field represents the operator. For example, if the model factor component is `Title = CEO`, the operator is `Equals`.
- **Possible values:**
  - **Contains** — Contains
  - **EndsWith** — EndsWith
  - **Equals** — Equals
  - **GreaterThan** — GreaterThan
  - **IsNotNull** — IsNotNull
  - **IsNull** — IsNull
  - **LessThan** — LessThan
  - **NotEquals** — NotEquals
  - **StartsWith** — StartsWith

### RightHandDerivedField

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** If the model factor component is an equation, this field represents the name of the field on the right side of the equation.

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** If the model factor has multiple model factor components, this field indicates the order in which this model factor component appears.

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** If the model factor component specifies a value, this field represents the value. For example, if the model factor component is `Title = CEO`, this field is `CEO`.

