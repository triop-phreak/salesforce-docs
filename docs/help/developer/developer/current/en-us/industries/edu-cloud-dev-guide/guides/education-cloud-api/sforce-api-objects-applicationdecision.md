---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65091e2ef8e43d7aca5d010b1b3c6014fec6f93c5e2af49bc3774b5e25a30875
title: ApplicationDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-applicationdecision.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05b993ab17761b60453af7ac63483676b8f6b60b39da7f65025ce791f4dd7897
products:
  - Education
---

# ApplicationDecision

Represents information about the academic standing of an applicant. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Account associated with the Application Decision.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ApplicantDecision

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Specifies the applicant’s decision.
-   **Possible values**:

    -   `Accept`
    -   `Decline`
    -   `Defer`
    -   `Withdraw`

### ApplicationDecision

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Nillable, Sort, Update
-   **Description**: Specifies the decision on the application.
-   **Possible values**:

    -   `Admit`
    -   `Cancelled`
    -   `Deny`
    -   `Enroll`
    -   `Waitlist`

### ApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The application for which the decision is announced.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Application
-   **Relationship Type**: Lookup
-   **Refers To**: IndividualApplication

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The information about the decision provided on the application.

### DecisionAuthorityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Identifier for the decision authority person.
-   **Relationship Name**: DecisionAuthority
-   **Relationship Type**: Lookup
-   **Refers To**: User

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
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

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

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

### PreliminaryApplicationRefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Identifier for the preliminary application reference.
-   **Relationship Name**: PreliminaryApplicationRef
-   **Relationship Type**: Lookup
-   **Refers To**: PreliminaryApplicationRef

### Score

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The calculated score for assessments related to an application decision.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [ApplicationDecisionHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ApplicationDecisionOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ApplicationDecisionShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

