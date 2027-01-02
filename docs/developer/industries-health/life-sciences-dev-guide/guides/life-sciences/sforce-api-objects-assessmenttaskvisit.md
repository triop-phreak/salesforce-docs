---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb8068c5e2d7aab1c1d7c54d9ebd43f97e8b06c29ae5274c88e98b030b4e4c4d
title: AssessmentTaskVisit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-assessmenttaskvisit.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-assessmenttaskvisit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05b6c279925b857e93904eb953adccdfaea694af65c3d3b677741c6ea67c070e
products:
  - Life Sciences
---

# AssessmentTaskVisit

Represents a connection between a service or customer visit and a specific inspection, evaluation, or data-collection task that must be completed, letting teams track progress against required visit steps. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentTaskId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Identifies the predefined inspection, evaluation, or data collection task tracked by this visit activity.

  This field is a relationship field.

- **Relationship Name**: AssessmentTask
- **Relationship Type**: Master-detail
- **Refers To**: AssessmentTask (the master object)

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures free-form notes on observations, progress, or findings related to this assessment task during the visit.

### VisitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the assessment task addressed or considered during the visit.

  This field is a relationship field.

- **Relationship Name**: Visit
- **Refers To**: Visit
