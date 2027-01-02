---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c49676dd410330cd3c8fa818a8293e705e9a1573c875be14f7a1788ea8954c35
title: SurveyQuestionScore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-surveyquestionscore.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestionscore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab41892bfe982158974e7183957b5ce1489f3b36fe5148e907b5bed288973dd2
products:
  - Salesforce Platform
---
# SurveyQuestionScore

Represents the aggregate of responses for the following question types: date, multiple choice, picklist, radio, ranking, rating, scoring, slider, and [Net Promoter Score® (NPS®)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/product-specific-terms/net-promoter-and-nps.pdf).

## Version

Introduced in API version 45.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

**note:** You can’t define custom fields for the SurveyQuestionScore object using the Object Manager.

## Fields

### CumulativeScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** Sum of the responses provided by all the participants for a question of the following types: rating, scoring, and slider. For a question of the type ranking, sum of the weights provided by all the participants for each item.

  **note:** This field is only applicable for the overall score type.

### DateResponse

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The date selected by one or more participants for a question of the type date.

  **note:** This field is only applicable for the individual score type.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** For an overall score type record:

- Name of a question.
- Name of an item in a question of the type ranking.

For an individual score type record:

- Name of an item in a question of the type ranking.
- Name of a question of the type date.
- Response provided by one or more participants for questions of the following types: picklist, multiple choice, rating, ranking, score, slider, NPS.

### QuestionChoiceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier of the answer choice selected by one or more participants. For an individual score type record, this field is applicable for questions of the following types: picklist, radio, multi choice, ranking and rating. For an overall score type record, this field is applicable for questions of the type ranking.
- **Relationship name:** QuestionChoice
- **Relationship type:** relationship
- **Refers to:** [SurveyQuestionChoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestionchoice.html)

### QuestionDeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The API name of the question for which response is recorded. The API name must be unique within a particular version of the survey.

### QuestionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier of the question for which response is recorded.
- **Relationship name:** Question
- **Relationship type:** relationship
- **Refers to:** [SurveyQuestion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html)

### QuestionName

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Name of the question for which response is recorded.

### QuestionSkippedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of participants who didn’t respond to the question.

  **note:** This field is only applicable for the overall score type.

### ResponseCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For an overall score type record, number of participants who responded to the question. For an individual score type record, number of participants who selected a particular answer choice.

### ResponseValue

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Answer choice selected by one or more participants for a question of the following types: rating, slider, score, NPS. Rank provided by the participant for an item in a question of the type ranking.

  **note:** This field is only applicable for the individual score type.

### Score

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** For an individual score type record, percentage of participants who selected a particular answer choice.

For overall score type record:

- Average score of questions of the following question types: rating, scoring, and slider.
- Score of an NPS type question.
- Average weight provided by all participants for each item in question of the type ranking.
- Number of participants who responded to the question for the following question types: date, radio, multi choice, and picklist.

  **note:** For questions of the type ranking, the percentage of participants who have provided the same rank to an item.

### ScoreType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Type of the score calculated for a record.
- **Possible values:**
  - **Individual** — Individual
  - **Overall** — Overall

### SurveyId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier of the survey that contains the question for which scores are calculated.
- **Relationship name:** Survey
- **Relationship type:** relationship
- **Refers to:** [Survey](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-survey.html)

### SurveyInvitationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier of the survey invitation for which scores are calculated.
- **Relationship name:** SurveyInvitation
- **Relationship type:** relationship
- **Refers to:** [SurveyInvitation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyinvitation.html)

### SurveyVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier of the survey version for which scores are calculated.
- **Relationship name:** SurveyVersion
- **Relationship type:** relationship
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

