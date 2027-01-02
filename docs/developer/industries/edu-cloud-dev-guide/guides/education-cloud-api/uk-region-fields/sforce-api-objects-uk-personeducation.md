---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daeeeef60f9593b185cb5395be5987054df79250ec8da4be2739f226f7da5d9f
title: PersonEducation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-personeducation.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-personeducation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d773a7ec75a54dcbf2024188a502cd366c5e276ea917a0e71dc749a93a62a93
products:
  - Education
---

# PersonEducation

Represents information about the academic standing of an applicant. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### FieldOfStudy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the field of study that's associated with the learner's qualification when entering an academic program.

### QualificationTypeIdentifier

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of qualification that the learner has when entering an academic program.

