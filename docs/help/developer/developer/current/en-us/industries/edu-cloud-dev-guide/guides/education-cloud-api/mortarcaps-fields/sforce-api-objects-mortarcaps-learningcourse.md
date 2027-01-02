---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb2ee8ded0548cfb2e5938b9ab578e18168f3a68facb038a8963fbdd5c8a7c6a
title: LearningCourse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-learningcourse.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-learningcourse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dece0b27ca75733353ee4aba34a04af945ba188d7257c5683f3b4f1f841b8335
products:
  - Education
---

# LearningCourse

Represents information about a course that’s required in a learning framework.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### ResponsiblePersonId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The contact who is the primary person responsible for the learning course.

    This field is a relationship field.

-   **Relationship Name**: ResponsiblePerson
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### EducationLevel

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the level of the learning course, based on the institution's classification system.
-   **Possible values**:

    -   `High School Diploma`
    -   `Some College No Degree`
    -   `Associate's Degree`
    -   `Bachelor's Degree`
    -   `Master's Degree`
    -   `Doctorate Degree`
    -   `No Formal Education`

### IsMandatoryAttendance

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether attendance is required for the learning course (true) or not (false).

### IsVocationalCourse

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the learning course is designed to develop workplace-relevant skills and competencies (true) or not (false).

### EquivalentFtStudentLoad

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The equivalent full-time student load (EFTSL) for the learning course. The value represents the study workload for one full-time academic year.

