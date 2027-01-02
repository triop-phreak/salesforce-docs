---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 112961982a60fcdb9ee36a59e197de2e2f678fc27a0cb670b6dd530afa821dae
title: MLField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-mlfield.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-mlfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46828c915863b502e69685fc7d0c0c5e2c829b5ddf086dbfc1bec25f983d5637
products:
  - Salesforce Platform
---

# MLField

Represents a field in a modeling data definition. A modeling data definition specifies the data used to create a model for a machine learning (ML) application. Available from API version 50.0 or later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### Entity

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
- **Description**: The object that contains the MLField. Valid values include all Salesforce objects except the Internal, Interface, Virtual, and InDevelopment custom objects.

### Field

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
- **Description**: The name of the MLField. Valid values include all Salesforce objects except the Internal, Interface, Virtual, and InDevelopment custom objects.

### ParentDefinitionId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the MLrecommendationDefinition or MLPredictionDefinition that this MLField belongs to.

  This is a polymorphic relationship field.

- **Relationship Name**: ParentDefinition
- **Relationship Type**: Lookup
- **Refers To**: MLDataDefinition, MLRecommendationDefinition

### RelatedFieldId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Reserved for future use.

  This is a relationship field.



- Relationship Name

  - : RelatedField

- Relationship Type

  - : Lookup

- Refers To

  - : MLField

### RelationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Reserved for future use.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
- **Description**: Indicates how the field is used in a prediction. Valid values are:

  - `Excluded`
  - `Expression`
  - `Included`
  - `Join`
  - `NegativeExpression`
  - `PositiveExpression`
  - `Prediction`
  - `Pushback`
  - `Related`
  - `ScoringExpression`
  - `SegmentExpression`
  - `SourceDate`
  - `TrainingExpression`
