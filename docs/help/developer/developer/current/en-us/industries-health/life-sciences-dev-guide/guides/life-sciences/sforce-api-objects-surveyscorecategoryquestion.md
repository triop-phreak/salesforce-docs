---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f0522083d2fc7a8057b1f597948abd9031829d72c0e8ee491daa0260d5b82f8
title: SurveyScoreCategoryQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-surveyscorecategoryquestion.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-surveyscorecategoryquestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20d640b05d1354ece4b3069d0706a36d6ce0cf4859d4ee9d269250e8895b9f83
products:
  - Life Sciences
---

# SurveyScoreCategoryQuestion

Associates a survey question with a category for scoring. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InteractionMetadataValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Unique identifier of the container that stores survey, category, and score metadata.

  This field is a relationship field.

- **Relationship Name**: InteractionMetadataValue
- **Refers To**: InteractionMetadataValue

### QuestionWeight

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the weight of the question relative to other questions in the category, which affects the category score.

### SurveyQuestionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The question answered by the participant.

  This field is a relationship field.

- **Relationship Name**: SurveyQuestion
- **Refers To**: SurveyQuestion

### SurveyScoreCategoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The category associated with the survey question.

  This field is a relationship field.

- **Relationship Name**: SurveyScoreCategory
- **Relationship Type**: Master-detail
- **Refers To**: SurveyScoreCategory (the master object)

### SurveyVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Unique identifier of the survey version completed by the participant.

  This field is a relationship field.

- **Relationship Name**: SurveyVersion
- **Refers To**: SurveyVersion
