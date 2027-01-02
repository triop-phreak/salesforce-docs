---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4243a1026679a4f3fdf5e1e2ef92b3abf31f547b95980c53b2b023839d20710f
title: LearningProgramPlanRqmt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningprogramplanrqmt.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningprogramplanrqmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62d58159cb50f51d7f7be4ca11a4b98ceef33dd005732d332b402209c9c86d55
products:
  - Education
---

# LearningProgramPlanRqmt

Represents information about the requirements of a learning outcome that’s included in the learning program plan.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The category associated with the Learning Outcome Item.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Learning Program Plan Requirement.

### Duration

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The allocated length of time for completion of the requirement.

### DurationUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: The unit of measurement for length of time for completion of the requirement. Example values include Credit Hours, Clock Hours, No Credit, Continuing Education Units, Other.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

### GroupName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of a group of courses.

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

### LearningAchievementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Learning Achievement associated with the Learning Program Plan Requirement.

    This field is a relationship field.

-   **Relationship Name**: LearningAchievement
-   **Relationship Type**: Lookup
-   **Refers To**: LearningAchievement

### LearningProgramPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Learning Program Plan associated with the Learning Program Plan Requirement.

    This field is a relationship field.

-   **Relationship Name**: LearningProgramPlan
-   **Relationship Type**: Lookup
-   **Refers To**: LearningProgramPlan

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### MinimumNumericGrade

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The minimum numeric grade that is required to meet the learning foundation requirement. This is applicable to Learner Program and Course Offering Participant Result.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the requirement for a Learning Program Plan.

### ReusableLearningProgramPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reusable Learning Program Plan that is associated with the Learning Program Plan Requirement.

    This field is a relationship field.

-   **Relationship Name**: ReusableLearningProgramPlan
-   **Relationship Type**: Lookup
-   **Refers To**: LearningProgramPlan

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order that the course or other requirement should be taken within a Learning Program Plan.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningProgramPlanRqmtHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

