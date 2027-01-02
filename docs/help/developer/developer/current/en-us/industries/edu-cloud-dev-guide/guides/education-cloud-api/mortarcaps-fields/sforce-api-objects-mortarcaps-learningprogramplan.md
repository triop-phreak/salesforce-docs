---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0218c397fd25163bf1166481517f2c9b4736b0828ef88ec076faea1362138468
title: LearningProgramPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-learningprogramplan.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-learningprogramplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 401d2074ae1c694c46bb7acd8572b8672075d5c3341f95a2cfdd962447621728
products:
  - Education
---

# LearningProgramPlan

Represents details of a plan that’s created to execute a Learning Program.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### StudyMode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the study mode of the learner.
-   **Possible values**:

    -   `01`—01 - Full-time
    -   `02`—02 - Part-time
    -   `03`—03 - Full-time or part-time
    -   `04`—04 - Not applicable

### TotalStudentLoad

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The aggregated equivalent full-time student load (EFTSL) for the learning program plan.

