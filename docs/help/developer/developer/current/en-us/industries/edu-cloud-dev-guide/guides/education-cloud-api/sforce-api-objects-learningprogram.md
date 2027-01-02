---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fcd3df679e565ace511728a72218afc61433b9d4c3f31cbfb19dff2b2584cf2
title: LearningProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae88ae23bb85f155d9bab1522397205d3574c41d9847afe82d1c8f0867101a9a
products:
  - Education
---

# LearningProgram

Represents information about one or more trainings in a program that's required to obtain a credential.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicLevel

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Nillable, Sort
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
-   **Description**: Date the Learning Program became active.

### ActiveToDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Date the Learning Program became inactive.

### AttendancePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The attendance policy associated with the Learning Program.

    This field is a relationship field.

-   **Relationship Name**: AttendancePolicy
-   **Relationship Type**: Lookup
-   **Refers To**: AttendancePolicy

### Category

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the category of the learning program.

### CipCode

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Classification of Instructional Programming code that identifies the program or field of study.

### CredentialLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the level of the credential that the learning program grants.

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
-   **Description**: The description of the Learning Program.

### DoesCreateOpportunityRecord

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether an Opportunity record is created (true) or not (false) for expressions of interest in the Learning Program.
-   **Default value**: `false`

### DoesGroupOpportunities

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether an applicant's academic interests are linked to a single opportunity (true) or not (false). This field is available in API version 62.0 and later.
-   **Default value**: `false`

### Duration

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The allocated length of time for completion of the Learning Program.

### DurationIncrement

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The value by which the duration of the learning program can increase, up to the maximum duration. Read-only field that's derived from the related learning record.

### DurationMaximum

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The maximum duration that a learner can request or earn for the learning program when the duration is variable. Read-only field that's derived from the related learning record.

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

### Format

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the format in which the learning program is offered.

### Grade

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the grade of the learning program.

### ImageUrl

-   **Type**: url
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The URL to an image for the learning program.

### IsActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Specifies that the Learning Program is active.
-   **Default value**: `false`

### IsTopLevelProgram

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Identifies whether the learning program is a top-level program (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, it's possible the user accessed this record or list view (`LastReferencedDate`) but didn't view it.

### LearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Learning (unique parent field) associated with a Learning Program.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Relationship Type**: Lookup
-   **Refers To**: Learning

### LevelId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The academic level related to the learning program. Read-only field that's derived from the related learning record.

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
-   **Description**: Name of the Learning Program that leads to a Learning Achievement.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with the learning program.

    This field is a relationship field. It's available in API version 62.0 and later.

-   **Relationship Name**: Product2
-   **Refers To**: Product2

### ProgramClassification

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the classification of the learning program.

### ProviderId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Account of the institution that provides the Learning Program.

    This field is a relationship field.

-   **Relationship Name**: Provider
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ShortDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The short description of the learning program.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [LearningProgramHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

