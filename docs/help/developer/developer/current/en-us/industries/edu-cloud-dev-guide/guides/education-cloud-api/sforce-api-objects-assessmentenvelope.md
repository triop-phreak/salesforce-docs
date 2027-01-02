---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 309b28a47c2f71178544e61312d79fbce6adecc34742cca276f5f24c2aa5d080
title: AssessmentEnvelope
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-assessmentenvelope.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-assessmentenvelope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d360eea85d9d7ebb6806733ec8ff10555004a63bc9d4b73aae5379860a2b954a
products:
  - Education
---

# AssessmentEnvelope

Represents information about an envelope that contains the assessments related to a learner. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LearnerCaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Case of the learner associated with the Assessment Envelope.

    This field is a relationship field.

-   **Relationship Name**: LearnerCase
-   **Refers To**: Case

### LearnerProgramEnrollmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Program Enrollment of the learner associated with the Assessment Envelope.

    This field is a relationship field.

-   **Relationship Name**: LearnerProgramEnrollment
-   **Refers To**: ProgramEnrollment

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The usage type for this assessment envelope.
-   **Possible values**:

    -   `Default`
    -   `PulseCheck`

For more information, see [AssessmentEnvelope in Health Cloud](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_assessmentenvelope.htm).

