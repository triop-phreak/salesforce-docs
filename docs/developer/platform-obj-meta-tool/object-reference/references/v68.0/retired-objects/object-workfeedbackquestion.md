---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 371127dc2244f7617b538eac807b7cd394d381aba7fdb5933fcab63cccb27040
title: WorkFeedbackQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-workfeedbackquestion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workfeedbackquestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46bca46747bb8f553653156b790b739bd57ea089f1b0cd3229bf5e2c1821023a
products:
  - Salesforce Platform
---

# WorkFeedbackQuestion

Represents a free-form text type or multiple choice question within a set of questions.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Choices

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: New-line separated list of valid choices for multiple choice questions. Maximum length is 1000 characters.

### Detail

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Detailed instructions on how to answer the question.

### IsConfidentialAnswer

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Answers to questions marked confidential will not be shared with the subject of the review. This field applies only to performance summaries.

### IsOptional

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: If this option is selected, the question is optional and isn’t required to be answered. This field applies only to performance summaries.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: A short description of the question, which can be used as a header for reports and Calibration.

### Number

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The order of the question that is displayed within the question set, such as question number three in a question set that has five questions.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of the WorkFeedbackQuestion.

### QuestionSetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The question set this question is a part of.

### Text

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: The body of the question. Max length is 16384 characters.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Allows for either a free-form text answer or a multiple choice question defined by new-line separate choices in the **Choices** field.

- **Valid values**:

  - MultipleChoice
  - FreeText
  - Rating

## Associated Objects

This object has these associated objects. Unless noted, they are available in the same API version as this object.

- [WorkFeedbackQuestionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)
- [WorkFeedbackQuestionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
