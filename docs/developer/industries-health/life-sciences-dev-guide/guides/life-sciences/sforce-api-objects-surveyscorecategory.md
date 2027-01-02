---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9d4135a2e0a6ae034ad2bc9ca2088017265b3d54e50d8cb31e52cb6902efd17
title: SurveyScoreCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-surveyscorecategory.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-surveyscorecategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 972bc15406ed146a4a6ace547a7d21e37a594de05652b163abd5faeb9e7bbf0c
products:
  - Life Sciences
---

# SurveyScoreCategory

A profiling dimension to group related questions together which can later be used to compute scores based on the response. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the category.

### InteractionMetadataValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Unique identifier of the container that stores survey, category, and score metadata.

  This field is a relationship field.

- **Relationship Name**: InteractionMetadataValue
- **Refers To**: InteractionMetadataValue

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the category.

### ScoreCategoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Unique identifier of the category.

  This field is a relationship field.

- **Relationship Name**: ScoreCategory
- **Refers To**: ScoreCategory

### SurveyVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Unique identifier of the survey version completed by the participant.

  This field is a relationship field.

- **Relationship Name**: SurveyVersion
- **Relationship Type**: Master-detail
- **Refers To**: SurveyVersion (the master object)
