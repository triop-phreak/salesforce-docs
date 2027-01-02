---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93e25cc44c622cf06f8cbc6786dd8379b7bf2150679fcc1c6deb61f05b196e26
title: AcademicTermEnrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-academictermenrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-academictermenrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5aed97e3e00cd4052b004a8281334540299ff6d08ccbdfe906df0e6b36c8855
products:
  - Education
---

# AcademicTermEnrollment

Represents information about a student's enrollment in an Academic Term. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### ExpectedStudentLoad

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The estimated full time equivalence that the learner is expected to complete.

### ExpectedThesisTitle

-   **Type**: string
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The PhD thesis title that is expected for the postgraduate learner.

### IntercalationStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the intercalation status of the learner.
-   **Possible values**:

    -   `01`—01 - This Student course session is part of an intercalated course

### IntervalLearnerLoad

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of a full time equivalence undertaken by the learner in a given academic interval.

### LearnerLoad

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The full time equivalency completed by the learner in the academic judgement of the provider.

### Mode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the mode of study, for example, full time or accelerated.
-   **Possible values**:

    -   `01`—01 - Full time
    -   `02`—02 - Other full time
    -   `03`—03 - Accelerated full time
    -   `31`—31 - Part time
    -   `38`—38 - Structured part time (providers in Scotland)
    -   `39`—39 - Other part time (providers in Scotland)

### PhdThesisSubmissionDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date of the learner's first PhD thesis submission.

### PlacementType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of placement of the learner.
-   **Possible values**:

    -   `01`—01 - Thick sandwich
    -   `02`—02 - Thin sandwich
    -   `03`—03 - Other placement

### PostgraduateResearchLangPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the course offering delivered in the postgraduate research language.

### PostgraduateResearchLanguage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the language of postgraduate research.
-   **Possible values**:

    -   `01`—01 - Welsh
    -   `02`—02 - Gaidhlig
    -   `03`—03 - Irish

### ProgramYear

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program year. This value is used to track progress.

### StatusStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the learner's most recent status.

### StudyAbroadType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of study abroad that the learner participated in.
-   **Possible values**:

    -   `01`—01 - Studying abroad for the full StudentCourseSession
    -   `02`—02 - Studying abroad for part of the StudentCourseSession

### StudyPhase

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the study phase of the learner.
-   **Possible values**:

    -   `01`—01 - Foundation degree to degree bridging StudentCourseSession
    -   `02`—02 - HND to degree bridging StudentCourseSession
    -   `03`—03 - Other preparatory StudentCourseSession

### SupervisorHesaIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The organization supervising the learner's doctoral research when that organization isn't the reporting provider.

### SupervisorPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the learner's supervision that's attributable to the supervising organization and unit.

### SupervisorUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of assessment that the learner's supervisor is assigned to.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AcademicTermEnrollmentFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AcademicTermEnrollmentHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [AcademicTermEnrollmentShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

