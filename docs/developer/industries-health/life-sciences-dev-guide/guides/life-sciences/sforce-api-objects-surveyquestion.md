---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f6486528c0792ce07091fe09d0cb161a5ca2a8e759c36f9269f4c6337a0a9cc
title: SurveyQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-surveyquestion.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-surveyquestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d005ea455fea4b12296d135e33e3066be7633fb615b71541a424aed4b5c6a407
products:
  - Life Sciences
---

# SurveyQuestion



TODO: add object description. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsScored



- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this question has a calculated score. The default value is false.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: 

### QuestionName

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: 

### SurveyPageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: 

  This field is a relationship field.

- **Relationship Name**: SurveyPage
- **Refers To**: `SurveyPage`

### SurveyVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Unique identifier of the survey version associated with the question.

  This field is a relationship field.

- **Relationship Name**: SurveyVersion
- **Relationship Type**: Master-detail
- **Refers To**: `SurveyVersion` (the master object)
