---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb92061ca869c7dad3605306045cee82073293f699b905a9fc564de18cc7984d
title: LearningOutcomeItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningoutcomeitem.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningoutcomeitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b293259ffad51c665270a20cb8d3179434e82c8f93f9cdd502e6621599a2f320
products:
  - Education
---

# LearningOutcomeItem

Represents information about the mapping between the learnings and the related outcome.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The category associated with the Learning Outcome Item.

### Duration

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The allocated length of time for completion of the Learning.

### DurationUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: The unit of measurement for length of time for the completion of the Learning.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### IsPrimary

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the Learning Outcome Item is primary (true) or not (false).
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
-   **Description**: The Learning Achievement that’s granted upon the completion of the Learning.

    This field is a relationship field.

-   **Relationship Name**: LearningAchievement
-   **Relationship Type**: Lookup
-   **Refers To**: LearningAchievement

### LearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Learning framework that's related to the Learning Outcome Item.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Relationship Type**: Lookup
-   **Refers To**: Learning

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the mapping between the Learning and the Learning Achievements that it provides.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningOutcomeItemHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

