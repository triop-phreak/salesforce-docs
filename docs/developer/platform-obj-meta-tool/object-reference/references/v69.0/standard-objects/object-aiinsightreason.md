---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81a15e7678365fe7162fcf12f40d35e5e19e8fa4a6057ee4a88dbbf911679bce
title: AIInsightReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiinsightreason.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58cec9b3a9e951b2a3d543050c6d8a1927b4f82a57bc51ab4464644ab861d838
products:
  - Salesforce Platform
---

# AIInsightReason

Represents an Einstein prediction insight reason.

An Einstein insight is created every time an Einstein feature, such as Prediction Builder, makes a prediction. An insight is represented by a root AIRecordInsight and the following child objects: AIInsightAction, AIInsightFeedback, AIInsightReason, and AIInsightValue.

AIInsightReason is a one-to-many child of AIInsightValue. AIInsightReason contains details about how Einstein predicted an insight value.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Prediction insight objects are only available in orgs that have Einstein features, such as Prediction Builder or Case Classification, enabled.

## Fields

### AiInsightValueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID of the associated AIInsightValue.

This is a relationship field.
- **Relationship name:** AiInsightValue
- **Relationship type:** masterdetail
- **Refers to:** [AIInsightValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightvalue.html)

### AiModelFactorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** AiModelFactor
- **Relationship type:** relationship
- **Refers to:** AIModelFactor

### Contribution

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The contribution weight for this insight reason.

### FeatureType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 48.0
- **Description:** The type of the feature, such as BOOL.

### FeatureValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The value of the feature, such as TRUE or FALSE.

### FieldName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The name of the field the insight uses for its evaluation.

### FieldValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The value for the field the insight uses for its evaluation.

### Intensity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The intensity weight for this insight reason.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the AIInsightReason.

### Operator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 48.0
- **Description:** The logical operator the insight uses to compare the field value with the expression value. For example, if the prediction evaluates whether the fieldValue for the field `bonus__c` is greater than $5,000, the logical operator is `greater than`.

### ReasonLabelKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0

### RelatedInsightReasonId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Relationship name:** RelatedInsightReason
- **Relationship type:** relationship
- **Refers to:** [AIInsightReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightreason.html)

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0

### Variance

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The variance weight for this insight reason.

## Usage

When an Einstein feature makes a prediction and saves the results, the following events happen in a single atomic operation:

- An AIRecordInsight record is created and populated with information about the prediction insight. AIInsightAction, AIInsightReason, and AIInsightValue records are also created and made children of the AIRecordInsight record.
- If the Einstein feature uses AI prediction fields, prediction result values are written to the target AI prediction field.
- An AIPredictionEvent platform event is created, and any subscriber to AIPredictionEvent is notified.

When Einstein writes prediction results back to AI prediction fields, record save custom logic, such as Apex triggers, workflow rules, and assignment rules, aren’t run. To add custom logic based on Einstein prediction results, use a platform event subscriber, such as Process Builder, to get notifications for AIPredictionEvents that contain references to Einstein insight objects.

Custom fields can’t be added to Einstein insight objects.

Einstein insights contain information about target fields and predicted value. Your org may have created Einstein predictions that are associated with target fields with field-level security restrictions. To control how users access Einstein insights records, use Salesforce data access features such as user profiles and permission sets.

