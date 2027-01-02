---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80db09d7762e320ddd9a7d9f574ca13789f08536efccfd0e4cf1a3ddb57f82ed
title: SurveyQuestionResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveyquestionresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestionresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a359b6622f284ea146871c387c64c5ef2fb8594d7eb1b82509856315cfc5696
products:
  - Salesforce Platform
---
# SurveyQuestionResponse

Represents a participant’s answer to a specific question.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

**note:** You can’t define custom fields for the SurveyQuestionResponse object using the Object Manager.

## Fields

### ChoiceValue

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** Response provided by a participant for the following question types:

- Multiple choice
- Picklist
- Radio
- Ranking

### Datatype

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 42.0
- **Description:** The data type of the question response. Possible values are:

- `Boolean` This value is available in API v49.0 and later.
- `Date`
- `Double`
- `Int`
- `Number`
- `String`

### DateTimeValue

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** Response provided by a participant for a question of the type date time.

### DateValue

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** Response provided by a participant for a question of the type date.

### InvitationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the SurveyInvitation that was sent to the survey participant.
- **Relationship name:** Invitation
- **Relationship type:** relationship
- **Refers to:** [SurveyInvitation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyinvitation.html)

### IsTrueOrFalse

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 46.0
- **Description:** Response provided by a participant for a question type which has only two possible values: True and False.
- **Default value:** false

### NumberValue

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** Response provided by a participant for the following question types:

- Net Promoter Score (NPS)
- Rating
- Score
- Slider

### QuestionChoiceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of SurveyQuestionChoice that a participant chose in response to a question.
- **Relationship name:** QuestionChoice
- **Relationship type:** relationship
- **Refers to:** [SurveyQuestionChoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestionchoice.html)

### QuestionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the SurveyQuestion that a participant provided an answer for.
- **Relationship name:** Question
- **Relationship type:** relationship
- **Refers to:** [SurveyQuestion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html)

### Rank

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** Rank provided by a participant for an answer choice for the ranking question type.

### ResponseId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the SurveyResponse that is the parent of this SurveyQuestionResponse.
- **Relationship name:** Response
- **Relationship type:** masterdetail
- **Refers to:** [SurveyResponse](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyresponse.html)

### ResponseShortText

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Up to the first 250 characters of the response provided by a participant for a text type question.

### ResponseValue

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 46.0
- **Description:** Response provided by a participant for a question.

### SurveyVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the SurveyVersion that the response belongs to.
- **Relationship name:** SurveyVersion
- **Relationship type:** relationship
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyQuestionResponseChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

