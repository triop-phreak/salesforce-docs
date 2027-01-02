---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65cfea8b1a6c08ea0c7f6da95943ef92ed107e933c83d6f582e3883613e708ae
title: SurveyQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-surveyquestion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37c61053dc27abd82a912e475153f1b13f45bcc4295d45e46ccb56a5e9385b0b
products:
  - Salesforce Platform
---
# SurveyQuestion

Represents a question in a survey.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

**note:** You can’t define custom fields for the SurveyQuestion object using the Object Manager.

## Fields

### AdditionalInfo

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 65.0

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The API name of the SurveyQuestion. The API name must be unique within a particular version of the survey.

### IsDeprecated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** Indicates whether the question was deleted from the survey.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Up to the first 250 characters of the label for the question.

### PageDisplayOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The order in which the page is displayed.

### PageName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** The label for the page.

### QuestionChoiceCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The number of choices for the question.

### QuestionName

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 46.0
- **Description:** The label for the question.

### QuestionOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** The order in which the question is displayed.

The label for the page.

### QuestionType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of question. Possible values include:
- **Possible values:**
  - **Boolean** — Boolean — This value is available in API v49.0 and later.
  - **CSAT** — CSAT
  - **Currency** — Currency
  - **Date** — Date
  - **DateTime** — DateTime
  - **FreeText** — FreeText
  - **Image** — Image
  - **Matrix** — Matrix — This value is available in API v55.0 and later.
  - **MultipleChoice** — MultipleChoice
  - **MultiSelectPicklist** — MultiSelectPicklist
  - **NPS** — NPS
  - **Number** — Number
  - **Picklist** — Picklist
  - **RadioButton** — RadioButton
  - **StackRank** — StackRank
  - **Rating** — Rating
  - **ShortText** — ShortText — This value is available in API v49.0 and later.
  - **Slider** — Slider
  - **Toggle** — Toggle

### RelatedQuestionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The ID of the parent question. This field is blank when the question itself is the parent question. This field is available in API v55.0 and later, with Feedback Management - Starter and Feedback Management - Growth licenses.
- **Relationship name:** RelatedQuestion
- **Relationship type:** relationship
- **Refers to:** [SurveyQuestion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html)

### SubQuestionDisplayOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The order in which the question is displayed within the parent question. This field is available in API v55.0 and later, with Feedback Management - Starter and Feedback Management - Growth licenses.

### SurveyPageId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Lookup to the SurveyPage that contains the question.
- **Relationship name:** SurveyPage
- **Relationship type:** relationship
- **Refers to:** [SurveyPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveypage.html)

### SurveyVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the SurveyVersion that the question belongs to.
- **Relationship name:** SurveyVersion
- **Relationship type:** masterdetail
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

### ValidationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 51.0
- **Description:** The validations available for the short-text question. Possible values include:

- Custom - Cu
- Number - Nu

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyQuestionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

