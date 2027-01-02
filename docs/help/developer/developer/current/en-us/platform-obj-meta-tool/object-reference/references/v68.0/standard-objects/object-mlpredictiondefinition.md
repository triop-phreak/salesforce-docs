---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa716fce8e2a86f8a79b32f7e6845e68bca5c5735da7975e768096da85ce1903
title: MLPredictionDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mlpredictiondefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mlpredictiondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a22c02d4bf8a01a40b8243ee6aba715f39d67b351ed554b7ef68874762fc735
products:
  - Salesforce Platform
---
# MLPredictionDefinition

Represents a prediction definition that specifies details about the prediction.

## Version

Introduced in API version 48.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### ApplicationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of the parent AI Application.
- **Relationship name:** Application
- **Relationship type:** relationship
- **Refers to:** [AIApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiapplication.html)

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the prediction.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Label that identifies the prediction throughout the Salesforce user interface.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies the namespace of the prediction, if installed with a managed package.

### PredictionField

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Field that the prediction is based on.

### PushbackField

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Field that the prediction writes scores to.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the prediction.
- **Possible values:**
  - **Disabled** — Disabled
  - **Draft** — Draft
  - **Enabled** — Enabled

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of model that returns the prediction values.
- **Possible values:**
  - **BinaryClassification** — BinaryClassification
  - **DeepLearningIntentClassification** — DeepLearningIntentClassification
  - **DeepLearningNameEntityRecognition** — DeepLearningNameEntityRecognition
  - **GlobalDeepLearningIntentClassification** — GlobalDeepLearningIntentClassification
  - **GlobalDeepLearningNameEntityRecognition** — GlobalDeepLearningNameEntityRecognition
  - **LanguageDetection** — LanguageDetection
  - **MulticlassClassification** — MulticlassClassification
  - **Regression** — Regression
  - **ScoringSpecificOutcome** — ScoringSpecificOutcome

