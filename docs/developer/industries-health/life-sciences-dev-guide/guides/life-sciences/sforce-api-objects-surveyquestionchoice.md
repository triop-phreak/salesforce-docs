---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5347f135cd1358e417190c1f5e39e61c6503ebe5ea47504cdac2e8fe66f922cc
title: SurveyQuestionChoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-surveyquestionchoice.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-surveyquestionchoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58954875e890452ceedb1a6242fa9b6afbd34a0a17be25771f31c7499d22185b
products:
  - Life Sciences
---

# SurveyQuestionChoice



TODO: add object description. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: 

### QuestionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Unique identifier of the survey question associated with the choice.

  This field is a relationship field.

- **Relationship Name**: Question
- **Relationship Type**: Master-detail
- **Refers To**: `SurveyQuestion` (the master object)

### Score



- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The numerical value assigned to this answer choice.
