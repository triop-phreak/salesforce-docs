---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ff583d9492ecbc20ad7bf208fecd7fd15aa4340f3087c939d61828897b6db94
title: CourseOfferingPtcpResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-courseofferingptcpresult.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofferingptcpresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bf573805e65ff7681a41df2e5c4fa6c6804c77b36e955d7e87cb96acb387c6e
products:
  - Education
---

# CourseOfferingPtcpResult

Represents the outcome of a student's participation in a course. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CourseOfferingParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Course Offering Participant associated with the Course Offering Participant Result.

    This field is a relationship field.

-   **Relationship Name**: CourseOfferingParticipant
-   **Relationship Type**: Lookup
-   **Refers To**: CourseOfferingParticipant

### DurationUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: The unit of measurement for completion of the course.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `Months`
    -   `No Credit`
    -   `Other`
    -   `Years`

### EvaluatorContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Contact that assigns the result associated with the Course Offering Participant Result.

    This field is a relationship field.

-   **Relationship Name**: EvaluatorContact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LetterGrade

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The letter grade awarded to the participant for completing the course.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Course Offering Participant Result auto-generated name.

### NumericGrade

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value that's assigned to a Letter Grade.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParticipantResultStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type or status of the participant's result. For example, Pass or Fail.
-   **Possible values**:

    -   `Fail`—Failed
    -   `Incomplete`
    -   `Pass`—Passed
    -   `Withdraw`—Withdrew

### UnitsEarned

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Units of value awarded for completing the course.

