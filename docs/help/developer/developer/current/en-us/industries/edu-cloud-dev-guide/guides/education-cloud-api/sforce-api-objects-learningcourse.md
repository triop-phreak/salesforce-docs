---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 283b2cb45564c3dbb6ab1239583c721d78734b38320a5c093b3b5a88caade170
title: LearningCourse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningcourse.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningcourse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bca5e8696a5e36da6406d238fb0f4b587c9de8ce6e0c3c5733734b545de1a98
products:
  - Education
---

# LearningCourse

Represents information about a course that's required in a learning framework.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicLevel

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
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
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Date the Learning framework became active.

### ActiveToDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Date the Learning framework became inactive.

### AttendancePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The attendance policy associated with the Learning Course.

    This field is a relationship field.

-   **Relationship Name**: AttendancePolicy
-   **Relationship Type**: Lookup
-   **Refers To**: AttendancePolicy

### ChangeDescription

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Description of changes made to the learning.

### CipCode

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Classification of Instructional Programming code that identifies the program or field of study.

### CourseLevelDescription

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: The general type or level of instruction provided throughout the course.
-   **Possible values**:

    -   `Accepted as high school equivalent`
    -   `Advanced`
    -   `Advanced Placement`
    -   `Basic`
    -   `Career and Technical Education`
    -   `College-level`
    -   `Core Subject`
    -   `Dual Credit`
    -   `English Language Learner`
    -   `General`
    -   `Gifted and Talented`
    -   `Graduation Credit`
    -   `Honors`
    -   `International Baccalaureate`
    -   `Other`
    -   `Remedial`
    -   `Students with disabilities`
    -   `Untracked`

### CourseNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number that identifies the level of the course and helps organize the course catalog.

### CourseType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the learning course. For example, Lab, Lecture, Exam, and Practice are possible course types.
-   **Possible values**:

    -   `Drill`
    -   `Exam`
    -   `Lab`
    -   `Lecture`
    -   `Recitation`

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Learning Course.

### Duration

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The allocated length of time for completion of the Learning Course.

### DurationIncrement

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The value by which the duration of the learning course can increase, up to the maximum duration. Read-only field that's derived from the related learning record.

### DurationMaximum

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The maximum duration that a learner can request or earn for the learning course when the duration is variable. Read-only field that's derived from the related learning record.

### DurationUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Nillable, Sort
-   **Description**: The unit of measurement for the length of time for completion.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

### FieldOfStudy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: The academic subject related to the course of study.
-   **Possible values**:

    -   `Career and Technical Education`
    -   `Composite`
    -   `Critical Reading`
    -   `English`
    -   `English Language Arts`
    -   `Fine and Performing Arts`
    -   `Foreign Language and Literature`
    -   `Life and Physical Sciences`
    -   `Mathematics`
    -   `Military Science`
    -   `Other`
    -   `Physical, Health, and Safety Education`
    -   `Reading`
    -   `Religious Education and Theology`
    -   `Science`
    -   `Social Sciences and History`
    -   `Social Studies`
    -   `Writing`

### IsActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the Learning Course is active (true) or not (false).
-   **Default value**: `false`

### IsLinkedOnly

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the Learning Course is a linked-only course (true) or not (false).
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

### LearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Learning (unique parent field) associated with a Learning Course.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Relationship Type**: Lookup
-   **Refers To**: Learning

### LearningSystemIdentifier

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The unique identifier for versions of the same learning.

### LevelId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The academic level related to the learning course. Read-only field that's derived from the related learning record.

    This field is a relationship field.

-   **Relationship Name**: Level
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicLevel

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of a course of study that represents a single unit of teaching that typically lasts one term.

### PreviousLearningVerId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The previous learning version that's related to the current learning version.

    This field is a relationship field.

-   **Relationship Name**: PreviousLearningVer
-   **Refers To**: Learning

### ProviderId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The Account of the institution that provides the Learning Course.

### RevisedLearningVerId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The revised learning version that's related to the current learning version.

    This field is a relationship field.

-   **Relationship Name**: RevisedLearningVer
-   **Refers To**: Learning

### Status

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the status of the learning.

### SubjectAbbreviation

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Abbreviation of the Academic Subject for the course of study. For example, MAT = Mathematics.

### Version

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The version of the learning.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [LearningCourseHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

