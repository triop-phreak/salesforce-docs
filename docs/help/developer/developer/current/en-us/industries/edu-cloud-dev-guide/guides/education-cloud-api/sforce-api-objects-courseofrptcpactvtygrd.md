---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa8221c91fde1edd58eef86409f92e7bfa897168ed42458140724b930d303dbe
title: CourseOfrPtcpActvtyGrd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-courseofrptcpactvtygrd.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofrptcpactvtygrd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 647c664628f187e4fc52e02cf7d1c1fff22db874d101f21be96b9047cf12d328
products:
  - Education
---

# CourseOfrPtcpActvtyGrd

https://gus.lightning.force.com/lightning/r/MDS_Entity__c/a7BEE000000QYE92AO/view This object is available in API version 65.0 and later.



## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The learner account associated with the course offering participant activity grade.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### ActivityType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of activity, such as an assignment or quiz.
-   **Possible values**:

    -   `Assignment`
    -   `Attendance`
    -   `Exam`
    -   `Group Project`
    -   `Lab Assignment`
    -   `Participation`
    -   `Quiz`

### Comments

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Comments related to the activity grade.

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The learner contact associated with the course offering participant activity grade.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### CourseOfferingParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The course offering participant associated with the course offering participant activity grade.

    This field is a relationship field.

-   **Relationship Name**: CourseOfferingParticipant
-   **Refers To**: CourseOfferingParticipant

### CourseOfrgRubricCriterionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The course offering rubric criterion associated with the course offering participant activity grade.

    This field is a relationship field.

-   **Relationship Name**: CourseOfrgRubricCriterion
-   **Refers To**: CourseOfrgRubricCriterion

### IsActivityInProgress

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the activity is in progress (true) or not (false).
-   **Default value**: `false`

### IsActivityLate

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the activity is late (true) or not (false).
-   **Default value**: `false`

### IsActivityMissing

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the activity is missing (true) or not (false).
-   **Default value**: `false`

### IsIncomplete

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the activity is incomplete (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LetterGrade

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The letter grade the course offering participant achieved for the activity.

### MaximumMark

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum score for the activity.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The autonumbered name for the activity.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PercentileRank

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The percentile rank the course offering particpant achieved for the activity.

### Score

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The score the course offering participant achieved for the activity.

### ScoreDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the activity was scored.

### ScoreStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the score for the activity grade, such as submitted, not submitted, or fully graded.
-   **Possible values**:

    -   `Fully Graded`
    -   `Not Submitted`
    -   `Submitted`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CourseOfrPtcpActvtyGrdHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CourseOfrPtcpActvtyGrdOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [CourseOfrPtcpActvtyGrdShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

