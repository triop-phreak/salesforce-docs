---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1635c78e5e661441846ccf6316e9bf3ff8f931860122cb2da9f1bfad478cfc2
title: ApplicationReview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-applicationreview.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-applicationreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a1c715bff9956440d2336fcd6ce69826a3c63a832e4d213f6d8e2454724c72f
products:
  - Public Sector
---

# ApplicationReview

Represents a review performed against a specified Application. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Application system permission is assigned to users.

## Fields

### ApplicationCategory

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Specifies the category of the application based on the decision period.
-   **Possible values**:

    -   `Basic`
    -   `Special`

### ApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the application.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Application
-   **Relationship Type**: Lookup
-   **Refers To**: IndividualApplication

### ApplicationRecommendation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the reviewer's recommended outcome of the application.
-   **Possible values**:

    -   `Ask for Revisions`
    -   `Award`
    -   `Deny`

### AssignedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the application was assigned to the reviewer.

### AssignedUserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Identifies the user assigned to perform the review.

    This field is a relationship field.

-   **Relationship Name**: AssignedUser
-   **Relationship Type**: Lookup
-   **Refers To**: User

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The information about the review provided on the application.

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

### IsSubmitted

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the budget has been submitted. This field is available from API version 59.0 and later.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the application being reviewed.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner who owns the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ReviewedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of person who reviewed the application.

    This field is a relationship field.

-   **Relationship Name**: ReviewedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the application review started.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the application review.
-   **Possible values**:

    -   `Not Started`
    -   `In Progress`
    -   `Completed`
    -   `Cancelled`

### SubmissionDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date when the applicant submitted the application.

### Title

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The detailed name of the preliminary application reference.
