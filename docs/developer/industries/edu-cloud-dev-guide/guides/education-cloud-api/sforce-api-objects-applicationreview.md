---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e3aeab748116196a5433dbd408085672c1c0d75afc7e28277de427058f92917
title: ApplicationReview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-applicationreview.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 784340fb09dedfe0bff0b11960e33d8e5503f2b2587eebb336ad0b91e8348bde
products:
  - Education
---

# ApplicationReview

Represents a review performed against the specified application. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicTerm

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the academic term associated with the application.

### ApplicationCategory

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the category of the application based on the admission decision period.
-   **Possible values**:

    -   `Early Decision`
    -   `Regular Decision`

### ApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The application that is in review.

    This field is a relationship field.

-   **Relationship Name**: Application
-   **Relationship Type**: Lookup
-   **Refers To**: IndividualApplication

### ApplicationRecommendation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Specifies the recommendation provided by the reviewer for the application into the institution.
-   **Possible values**:

    -   `Admit`
    -   `Admit with Conditions`
    -   `Deny`
    -   `Pending`

### AssignedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the date on which the application is assigned for review.

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The information added by the reviewer about the application that's in review.

### Condition

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The condition that’s applicable to an applicant.

### DueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The last date by which the application review should be completed.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the application review was completed.

### InstitutionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The institution's account related to the application review.

    This field is a relationship field.

-   **Relationship Name**: Institution
-   **Refers To**: Account

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name for this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ReviewedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Identifier of the reviewer of the application.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: User

### Score

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The calculated score for assessments related to an application review.

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the application review started.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Specifies the status of the application review.
-   **Possible values**:

    -   `Cancelled`
    -   `Completed`
    -   `In Progress`
    -   `Not Started`

### Submission Date

-   **Type**: dateTime
-   **Properties**: Filter, Group, Nillable, Sort,
-   **Description**: The date when the applicant submitted the application.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the application review.

    This field is available in API version 64.0 and later.

-   **Possible values**:

    -   `Staff Review`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [ApplicationReviewHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ApplicationReviewOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ApplicationReviewShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

