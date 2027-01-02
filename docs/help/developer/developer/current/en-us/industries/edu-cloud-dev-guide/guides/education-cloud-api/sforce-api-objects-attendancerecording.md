---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f52c51027e3d07ca7563dc5aa2a50b7428c5ff9d394cd55977785d714bec7a7
title: AttendanceRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-attendancerecording.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-attendancerecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f47647d5253b64b17abd27c2696621260c0044f6bd75a1ada7f715104f08e41
products:
  - Education
---

# AttendanceRecording

Represents a single attendance-taking occurrence. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AttendanceDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the attendance is taken.

### AttendancePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The attendance policy that's related to the attendance recording.

    This field is a relationship field.

-   **Relationship Name**: AttendancePolicy
-   **Relationship Type**: Lookup
-   **Refers To**: AttendancePolicy

### AttendanceSubmissionDateTm

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the attendance recording is submitted.

### Comments

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The comments that are associated with the attendance recording.

### CorrectionCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of corrections applied to the attendance recording.

### IsArchived

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance recording is archived (true) or not (false).
-   **Default value**: `false`

### IsSystemGenerated

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance recording is automatically generated (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Filter, idLookup, Sort
-   **Description**: The unique identifier for the attendance recording.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who is the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ResolutionTimestamp

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the attendance recording is finalized.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the current status of the attendance recording.
-   **Possible values**:

    -   `Corrected`
    -   `In Progress`
    -   `Not Started`
    -   `Submitted`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of attendance-taking occurrence.
-   **Possible values**:

    -   `AM`
    -   `Full Day`
    -   `PM`

### WhatId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The attendance-taking occurrence that the attendance recording captures.

    This field is a polymorphic relationship field.

-   **Relationship Name**: What
-   **Relationship Type**: Lookup
-   **Refers To**: CourseOffering, Learning, LearningCourse, LearningProgram

### WhereId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location that's related to the attendance recording.

    This field is a relationship field.

-   **Relationship Name**: Where
-   **Relationship Type**: Lookup
-   **Refers To**: Location

### WhoId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The instructor who's related to the attendance recording.

    This field is a relationship field.

-   **Relationship Name**: Who
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AttendanceRecordingChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [AttendanceRecordingFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AttendanceRecordingHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [AttendanceRecordingShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

