---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19c020491f2b1be4f221dcad18bd04cd62f541555fdd1194f5f8f9503229e561
title: CourseOfrgRubricCriterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-courseofrgrubriccriterion.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofrgrubriccriterion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04dfabbd76a44aeaf65533ebdedbaf34af359531ad3aedee2b90f55dd6f1a331
products:
  - Education
---

# CourseOfrgRubricCriterion

Represents an activity rubric criterion for a course offering. This object is available in API version 65.0 and later.



## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of activity, such as assignment or quiz.
-   **Possible values**:

    -   `Assignment`
    -   `Attendance`
    -   `Exam`
    -   `Group Project`
    -   `Lab Assignment`
    -   `Participation`
    -   `Quiz`

### CountedInstances

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of instances of the activity represented by the record that are counted toward the final grade.

### CourseOfferingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The course offering associated with the course offering rubric criterion.

    This field is a relationship field.

-   **Relationship Name**: CourseOffering
-   **Refers To**: CourseOffering

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A description of the course offering rubric criterion.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### MaximumInstances

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of times the activity represented by the record can occur within a term.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the course offering rubric criterion.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Weight

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The weight of the course offering rubric criterion.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CourseOfrgRubricCriterionHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CourseOfrgRubricCriterionOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [CourseOfrgRubricCriterionShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

