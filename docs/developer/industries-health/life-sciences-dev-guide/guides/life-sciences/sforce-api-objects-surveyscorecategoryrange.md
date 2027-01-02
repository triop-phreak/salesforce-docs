---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33a5d6f766c83e71af691932a202f814e1f65478bbad5729fe15d3813c23b974
title: SurveyScoreCategoryRange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-surveyscorecategoryrange.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-surveyscorecategoryrange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01f528d440b751bd6c7bdc387ea9de870db42a596aa2a0f96c5e3ce5510abc2b
products:
  - Life Sciences
---

# SurveyScoreCategoryRange

Represents the score range for a category of survey questions. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Score

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The calculated score of the participant's response to a category of survey questions.

### ScoreCategoryRangeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The range that includes the calculated score.

  This field is a relationship field.

- **Relationship Name**: ScoreCategoryRange
- **Refers To**: SurveyScoreCategoryRange

### SurveyResponseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Unique identifier of the scored survey response.

  This field is a relationship field.

- **Relationship Name**: SurveyResponse
- **Relationship Type**: Master-detail
- **Refers To**: SurveyResponse (the master object)

### SurveyScoreCategoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The category of survey questions answered by the participant.

  This field is a relationship field.

- **Relationship Name**: SurveyScoreCategory
- **Refers To**: SurveyScoreCategory
