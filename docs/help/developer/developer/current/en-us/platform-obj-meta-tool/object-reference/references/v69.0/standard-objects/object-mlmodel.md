---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8090397e66c15e5169d1f28d940ca2d2d1baaa93c650a120905d098eb27d6a29
title: MLModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mlmodel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlmodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82a2aab2a0c8a1ba1404cbd00ea1d80d0e4e5fa1b0f3d64ae6d9ee61f85d3a79
products:
  - Salesforce Platform
---
# MLModel

Represents an AI model that can be used in Einstein Prediction Builder, Einstein Recommendation Builder, and other Einstein features.

This object contains information that represents many types of AI models. Some fields contain information for only a specific type of model.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Available with Einstein Prediction Builder and Einstein Recommendation Builder.

## Fields

### ApprovalStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates whether the model is approved, pending approval, or rejected.

The default value is `Pending`.
- **Possible values:**
  - **Approved** — Approved
  - **Pending** — Pending (default)
  - **Rejected** — Rejected
- **Default value:** Pending

### Dataset

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the dataset used to create the model.

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** External identifier used to reference the MLModel record from outside Salesforce.

### IsMlCreated

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Description:** Indicates whether the MLModel record was created automatically by a machine learning process rather than manually.
- **Default value:** false

### ModelType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the type of model.
- **Possible values:**
  - **BinaryClassification** — BinaryClassification
  - **DecisionTree** — DecisionTree
  - **DeepLearningIntent** — DeepLearningIntent
  - **DeepLearningNER** — DeepLearningNER
  - **GeneralizedLinearModels** — GeneralizedLinearModels
  - **GlobalDeepLearningIntent** — GlobalDeepLearningIntent
  - **GlobalDeepLearningNER** — GlobalDeepLearningNER
  - **GlobalLanguageDetection** — GlobalLanguageDetection
  - **GradientBoostedTrees** — GradientBoostedTrees
  - **LinearRegression** — LinearRegression
  - **LinearSupportVectorClassifiers** — LinearSupportVectorClassifiers
  - **LogisticRegression** — LogisticRegression
  - **MulticlassClassification** — MulticlassClassification
  - **NaiveBayes** — NaiveBayes
  - **NeuralNet** — NeuralNet
  - **PopularityCount** — PopularityCount
  - **RandomForest** — RandomForest
  - **Regression** — Regression
  - **XGBoost** — XGBoost

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The automatically generated ID that uniquely identifies the model.

### PredictionDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the related prediction definition.

This field is a relationship field.
- **Relationship name:** PredictionDefinition
- **Relationship type:** relationship
- **Refers to:** [MLPredictionDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlpredictiondefinition.html)

### RecommendationDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the related recommendation definition.

This field is a relationship field.
- **Relationship name:** RecommendationDefinition
- **Relationship type:** relationship
- **Refers to:** MLRecommendationDefinition

### ScoringStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether scoring is enabled or disabled.
- **Possible values:**
  - **Disabled** — Disabled
  - **Enabled** — Enabled

### TrainingEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Indicates the date and time when the training ended.

### TrainingStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Indicates the date and time when the training started.

