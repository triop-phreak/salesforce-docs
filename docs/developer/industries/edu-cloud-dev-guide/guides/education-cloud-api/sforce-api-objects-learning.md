---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c6e594f3a06b7b7d7f4a7d449af5b6de16ebac2f9d48499e7e487239990532c
title: Learning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learning.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e29ecde745e0d8d48ec6c763d7e0968a4f503bd47368b52097019705ff88f59
products:
  - Education
---

# Learning

Represents information that defines a training that can be made available as a course, program, or on-site experience, for a contact.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: The applicable point in the education process.
-   **Possible values**:

    -   `Adult Education`
    -   `Doctoral`
    -   `Elementary`
    -   `Graduate`
    -   `High School`
    -   `Middle School`
    -   `Post-Baccalaureate Certificate`
    -   `Pre-K/Preschool`
    -   `Professional Education`
    -   `Undergraduate`

### ActiveFromDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date the Learning framework became active.

### ActiveToDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date the Learning framework became inactive.

### AssignedAcademicLevelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The assigned academic level related to the learning.

    This field is a relationship field.

-   **Relationship Name**: AssignedAcademicLevel
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicLevel

### Category

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the category of the learning.
-   **Possible values**:

    -   `Business`
    -   `Education`
    -   `Health Sciences`
    -   `Liberal Arts`
    -   `STEM`
    -   `Social Science`

### ChangeDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of changes made to the learning framework version.

### CipCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Classification of Instructional Programming code that identifies the program or field of study.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Description of the Learning framework.

### Duration

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The allocated length of time for completion of the Learning.

### DurationIncrement

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value by which the duration of the learning can increase, up to the maximum duration.

### DurationMaximum

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum duration that a learner can request or earn for the learning when the duration is variable.

### DurationUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: The unit of measurement for the length of time for completion.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

### Format

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the format in which the learning is offered.
-   **Possible values**:

    -   `Hybrid`
    -   `In person`
    -   `Virtual`

### Grade

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the grade of the learning.
-   **Possible values**:

    -   `1`
    -   `10`
    -   `11`
    -   `12`
    -   `2`
    -   `3`
    -   `4`
    -   `5`
    -   `6`
    -   `7`
    -   `8`
    -   `9`
    -   `EY`
    -   `K`
    -   `KS1`
    -   `KS2`
    -   `KS3`
    -   `KS4`
    -   `P`
    -   `PK3`
    -   `PK4`

### ImageUrl

-   **Type**: url
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The URL to an image for the learning.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies that the Learning framework is active.
-   **Default value**: `false`

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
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

### LearningNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The numeric value of the learning.

### LearningSystemIdentifier

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The unique identifier for versions of the same learning.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the Learning framework.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PreviousLearningVerId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The previous learning version that's related to the current learning version.

    This field is a relationship field.

-   **Relationship Name**: PreviousLearningVer
-   **Refers To**: Learning

### ProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Account of the institution that provides the Learning.

    This field is a relationship field.

-   **Relationship Name**: Provider
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### RevisedLearningVerId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The revised learning version that's related to the current learning version.

    This field is a relationship field.

-   **Relationship Name**: RevisedLearningVer
-   **Refers To**: Learning

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the learning framework version.
-   **Possible values**:

    -   `Archived`
    -   `Canceled`
    -   `Draft`
    -   `Published`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of Learning.
-   **Possible values**:

    -   `ExternalLearning`
    -   `LearningCourse`
    -   `LearningProgram`

### Version

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The version of the learning.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [LearningHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [LearningOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [LearningShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

