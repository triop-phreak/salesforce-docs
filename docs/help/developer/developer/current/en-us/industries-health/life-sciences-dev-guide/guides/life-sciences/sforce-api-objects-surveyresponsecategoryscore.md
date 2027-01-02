---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a9acc96f808fec54cecb6ec88c75363ea9a63c788d87ecc580fa61d60bd17eb
title: SurveyResponseCategoryScore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-surveyresponsecategoryscore.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-surveyresponsecategoryscore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61f977441f6e01899cfba4ec0d9912cb471d893adec0ef71bd0c0ac24aaf2406
products:
  - Life Sciences
---

# SurveyResponseCategoryScore

Represents the total calculated score for a category of survey questions answered by the participant. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the score range.

### InteractionMetadataValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Unique identifier of the container that stores survey, category, and score metadata.

  This field is a relationship field.

- **Relationship Name**: InteractionMetadataValue
- **Refers To**: InteractionMetadataValue

### MaximumScore

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The maximum value of the score range.

### MinimumScore

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The minimum value of the score range.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the score range.

### ScoreRangeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Unique identifier of the score range.

  This field is a relationship field.

- **Relationship Name**: ScoreRange
- **Refers To**: ScoreRangeClassification

### SurveyScoreCategoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The category associated with the score range.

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
