---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57cdfb70035c8d73a4606cb95fb6ef2bbd9f08151b30988e83d9644fc28ca494
title: SurveyQuestionChoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveyquestionchoice.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestionchoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c366caeb59cb326d9da4ed56d75cec3953aec1174994813458c41dca45274da1
products:
  - Salesforce Platform
---
# SurveyQuestionChoice

Represents an answer choice that a participant can select for a survey question.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeLayout()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

**note:** You can’t define custom fields for the SurveyQuestionChoice object using the Object Manager.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique API name of the SurveyQuestionChoice object.

### DisplayOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The order in which the question choice is displayed within the parent question. This field is available in API v55.0 and later, with Feedback Management - Starter and Feedback Management - Growth licenses.

### IsDeprecated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** Indicates whether a question choice was deleted from the survey.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** A label for the question choice that appears in the UI.

### QuestionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the SurveyQuestion object that this choice belongs to.
- **Relationship name:** Question
- **Relationship type:** masterdetail
- **Refers to:** [SurveyQuestion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html)

### SurveyVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version of the survey that this question choice belongs to.
- **Relationship name:** SurveyVersion
- **Relationship type:** relationship
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyQuestionChoiceChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

