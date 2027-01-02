---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 625e75c4482c136861e1defeadb36872ec1ec35e39112de13c20cbd6cf6399f2
title: MLModelFactor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mlmodelfactor.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlmodelfactor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32c90f450ddc7e22e16c2ca8a8e3e5410374127ac90a913366c9d789a7ef85fe
products:
  - Salesforce Platform
---
# MLModelFactor

Represents a field value that has a positive or negative effect on the model’s score.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Available with Einstein Prediction Builder and Einstein Recommendation Builder.

## Fields

### Correlation

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Shows the strength of association between the variable and the outcome. The higher the correlation, the greater the association.

### FactorType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** The type of factor.
- **Possible values:**
  - **ModelFactlet** — ModelFactlet — The field value strongly influences the outcome because the model determined that this field is always important. For example, the model can decide that the field `Industry` is always important to the outcome, regardless of its value.
  - **ModelFactor** — ModelFactor — The field value is important to the outcome because the field’s value is significant. For example, the model can decide that the `Annual Revenue` field value is important to the outcome because the value is above $1,000,000 or below $50,000.

### Importance

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Shows how much the variable influences the outcome. The higher the value, the greater the impact.

### ModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related model.

This field is a relationship field.
- **Relationship name:** Model
- **Relationship type:** masterdetail
- **Refers to:** [MLModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlmodel.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The automatically generated ID that uniquely identifies the model.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of model factor.
- **Possible values:**
  - **And** — And
  - **Basic** — Basic
  - **Or** — Or

### Weight

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Indicates how significant the field value is to the outcome or score. Model factlets tend to have higher weights than model factors.

