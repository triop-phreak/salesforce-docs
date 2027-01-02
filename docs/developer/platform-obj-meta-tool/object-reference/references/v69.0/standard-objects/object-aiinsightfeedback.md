---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ace5d7017324e466418071131f0de835e253b1993d822fc4ac6a9ad218584f11
title: AIInsightFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiinsightfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11616e07c74e96ddfb36778d6b6d6d1e2245f13c00d9dc55de8ceddb0f01d03b
products:
  - Salesforce Platform
---

# AIInsightFeedback

Represents an Einstein prediction insight feedback.

An Einstein insight is created every time an Einstein feature, such as Prediction Builder, makes a prediction. An insight is represented by a root AIRecordInsight and the following child objects: AIInsightAction, AIInsightFeedback, AIInsightReason, and AIInsightValue.

AIInsightFeedback is a one-to-many child of AIRecordInsight. AIInsightFeedback contains information about explicit and implicit feedback collected from users for a particular insight.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Prediction insight objects are only available in orgs that have Einstein features, such as Prediction Builder or Case Classification, enabled.

## Fields

### ActualValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The raw feedback value. This field is null when no recommendation is selected.

### AiFeedback

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The feedback user sentiment.
- **Possible values:**
  - **Negative** — Negative — Negative feedback
  - **Neutral** — Neutral — Neutral feedback
  - **Positive** — Positive — Positive feedback

### AiInsightFeedbackType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The nature of the feedback.
- **Possible values:**
  - **Explicit** — Explicit — Explicit feedback. For example, a user applies and saves an Einstein recommendation on a case.
  - **Implicit** — Implicit — Implicit feedback. For example, a user edits or updates a case field without viewing or applying field recommendations from Einstein.

### AiRecordInsightId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID of the associated AIRecordInsight.

This is a relationship field.
- **Relationship name:** AiRecordInsight
- **Relationship type:** masterdetail
- **Refers to:** [AIRecordInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-airecordinsight.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the AIInsightFeedback.

### Rank

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The feedback score.

### ValueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The unique ID of the associated AIInsightValue.

This is a polymorphic relationship field.
- **Relationship name:** Value
- **Relationship type:** polymorphic
- **Refers to:** [AIInsightAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightaction.html), [AIInsightValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightvalue.html)

## Usage

Salesforce creates AIInsightFeedback records based on user responses to predictions after the prediction has been created. User feedback, such as a thumbs up/down response or accepting a recommended value, results in the creation of a feedback record in which the feedback type is explicit. An implicit feedback record is created when Einstein makes a recommendation but the field is updated in another way, for example, by a process. Once the AIInsightFeedback record has been created, it’s immutable.

Custom fields can’t be added to Einstein insight objects.

