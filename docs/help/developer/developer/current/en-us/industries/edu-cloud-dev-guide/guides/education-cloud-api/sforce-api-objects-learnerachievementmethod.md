---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d91cda7a13b26af0fc298fd338843a198caf42e25c8c30b4a2182480a9fa87aa
title: LearnerAchievementMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learnerachievementmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerachievementmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7636dbbdfeaf73371e1d569acdc210da58c41bd5b65318e111a2df7cba2e7dfd
products:
  - Education
---

# LearnerAchievementMethod

Represents the source or method used to grant a learner achievement, such as course participation, transfer credits, or activity completion. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### LearnerAchievementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The learner achievement related to the learner achievement context. This field is a relationship field.
-   **Relationship Name**: LearnerAchievement
-   **Relationship Type**: Master-detail
-   **Refers To**: LearnerAchievement (the master object)

### LearningOutcomeItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The learning outcome item related to the learner achievement context.

    This field is a relationship field.

-   **Relationship Name**: LearningOutcomeItem
-   **Refers To**: LearningOutcomeItem

### MethodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The context related to the learner achievement.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Method
-   **Refers To**: Case, CourseCreditTransferAppln, CourseOfferingPtcpResult, LearnerProgram, PersonCompetency, PersonExamination

### MethodType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of learner achievement context.
-   **Possible values**:

    -   `Competency`
    -   `Course`
    -   `Exam`
    -   `Exempt`
    -   `Other`
    -   `Participation`
    -   `Transfer Credit`
    -   `Waiver`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### Reason

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason or justification for the learner achievement context.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearnerAchievementMethodChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [LearnerAchievementMethodFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [LearnerAchievementMethodHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [LearnerAchievementMethodOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [LearnerAchievementMethodShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

