---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcf0afd07f18e5d099c65304943a658ebbdf43ffa027b55ec88a948b49897ad3
title: CourseCreditTransferAppln
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-coursecredittransferappln.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-coursecredittransferappln.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 257e27fd45f03a00998cd085cad1e49a8989e9fc68cf1e8824de8a124f9d824a
products:
  - Education
---

# CourseCreditTransferAppln

Represents the details of a course credit transfer application. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovedLearningEquivalencyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The approved Learning Equivalency related to the Course Credit Transfer Application.

    This field is a relationship field.

-   **Relationship Name**: ApprovedLearningEquivalency
-   **Refers To**: LearningEquivalency

### ApprovedLearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The approved Learning related to the Course Credit Transfer Application.

    This field is a relationship field.

-   **Relationship Name**: ApprovedLearning
-   **Refers To**: Learning

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Case related to the Course Credit Transfer Application.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Refers To**: Case

### IndividualApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The application that's associated with this course credit transfer application.

    This field is a relationship field.

-   **Relationship Name**: IndividualApplication
-   **Refers To**: IndividualApplication

### IsForEstimate

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether course credit transfer application is only for estimation (true) or not (false).
-   **Default value**: `false`

### IsInProgress

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the external learning that's associated with this course credit transfer application is in progress (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearningAcademicSeason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic season of the learning for the Course Credit Transfer Application.

### LearningAcademicYear

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic year of the learning for the Course Credit Transfer Application.

### LearningAchievementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learning Achievement related to the Course Credit Transfer Application.

    This field is a relationship field.

-   **Relationship Name**: LearningAchievement
-   **Refers To**: LearningAchievement

### LearningDuration

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The duration of the learning for the Course Credit Transfer Application.

### LearningDurationUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the duration unit of the learning for the Course Credit Transfer Application.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

### LearningEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the external learning.

### LearningIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the learning for the Course Credit Transfer Application.

### LearningLetterGrade

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The letter grade of the learning for the Course Credit Transfer Application.

### LearningName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the learning for the Course Credit Transfer Application.

### LearningNumericGrade

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The letter grade of the learning for the Course Credit Transfer Application.

### LearningStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the external learning.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Course Credit Transfer Application.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The identifier for the owner of the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PriorLearningEvaluationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The prior learning evaluation record that groups all course credit transfer applications for an institution into one transfer credit estimate.

    This field is a relationship field.

-   **Relationship Name**: PriorLearningEvaluation
-   **Refers To**: PriorLearningEvaluation

### Provider

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The provider of the Course Credit Transfer Application.

### RequestedLearningEquivalencyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The requested Learning Equivalency related to the Course Credit Transfer Application.

    This field is a relationship field.

-   **Relationship Name**: RequestedLearningEquivalency
-   **Refers To**: LearningEquivalency

### RequestedLearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The requested Learning related to the Course Credit Transfer Application.

    This field is a relationship field.

-   **Relationship Name**: RequestedLearning
-   **Refers To**: Learning

### ReviewType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies review type of the Course Credit Transfer Application based on submitted information.
-   **Possible values**:

    -   `NotReviewed`
    -   `Official`
    -   `Unofficial`

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the Course Credit Transfer Application.
-   **Possible values**:

    -   `Application Decision`
    -   `Approved`
    -   `Cancelled`
    -   `Conditionally Approved`
    -   `Denied`
    -   `Faculty Review`
    -   `In Review`
    -   `Processing`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of credit requested for transfer.
-   **Possible values**:

    -   `Education`
    -   `Employment`
    -   `Examination`
    -   `Military`
    -   `Other`

