---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80c365e9bed1768ae1978d458b8d5c8f50304f2e4e68b922717a7f86c195fb0c
title: LearnerProgramRqmtProgress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learnerprogramrqmtprogress.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerprogramrqmtprogress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9645290619aa5247ec3cd360a99cf718cc8fc3b7fbf9e11ad8f09153b742cfb6
products:
  - Education
---

# LearnerProgramRqmtProgress

Represents information about the progress of a requirement that a learner is required to complete as a part of the assigned program plan. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Learning Program Requirement Progress.

### Duration

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The allocated length of time for completion of the Requirement.

### DurationUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: The unit of measurement for length of time for the completion of the Requirement. Example values include Credit Hour, Contact Hour, Hours, Weeks, Quarters, Semesters, and Years.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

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

### LearnerProgramRequirementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Learner Program Requirement associated with this Learner Program Requirement Progress.

    This field is a relationship field.

-   **Relationship Name**: LearnerProgramRequirement
-   **Relationship Type**: Lookup
-   **Refers To**: LearnerProgramRequirement

### LearningOutcomeItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Learning Outcome Item used to fulfill the requirement.

    This field is a relationship field.

-   **Relationship Name**: LearningOutcomeItem
-   **Relationship Type**: Lookup
-   **Refers To**: LearningOutcomeItem

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Learning Program Requirement Progress that tracks the completion of a requirement.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearnerProgramRqmtProgressHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

