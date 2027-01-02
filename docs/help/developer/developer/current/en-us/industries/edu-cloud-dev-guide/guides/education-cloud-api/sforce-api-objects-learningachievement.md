---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 280552184346c5399a10326d0d2a08a0ba15761ef1a2fae876c997f1135d4383
title: LearningAchievement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningachievement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningachievement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36febd6d22eb5a6dd23f59dd9b9d3259346b11d155fc11605c6ae44737b0cba2
products:
  - Education
---

# LearningAchievement

Represents information about the outcome of a learning activity.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Abbreviation

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Short name for a Learning Achievement.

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

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Description of a Learning Achievement.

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

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### IssuerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The institution that grants the credential.

    This field is a relationship field.

-   **Relationship Name**: Issuer
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LevelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic level that's associated with the learning achievement.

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
-   **Description**: Name of a Learning Achievement that represents a modeled qualification, achievement, or other program outcome. Used to provide a meaningful mapping between Learnings and the result of their successful completion.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Specialization

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Narrows the category, subject, area of study, discipline, or general branch of knowledge that the achievement was awarded for.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [LearningAchievementHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [LearningAchievementOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [LearningAchievementShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

