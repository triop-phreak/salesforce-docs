---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e85669a693e871b598fed147b600fef1b8d6527b0944e656695f4b05b8921fb0
title: AssessmentQuestionCatgData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/api/objects/sforce-api-objects-assessmentquestioncatgdata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-assessmentquestioncatgdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70863e3ae83371ebc809c99e342ade0e2f5ab2ba8816f675959c6d911d74ed9d
products:
  - Industry Solutions
---

# AssessmentQuestionCatgData

Stores category-level aggregated scores for an assessment. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessedScore

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Score assigned to the category for the evaluation.

### AssessmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the submitted assessment.

  This field is a relationship field.

- **Relationship Name**: Assessment
- **Relationship Type**: Master-detail
- **Refers To**: Assessment (the master object)

### MaximumScore

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Maximum score derived from all applicable response choices for a question in the category, used as the denominator in percentage calculations.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of this assessment question category data.

### QuestionCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Question category for which the aggregate score is calculated.
- **Possible values**:

  - `Demographic`
  - `Financial`

