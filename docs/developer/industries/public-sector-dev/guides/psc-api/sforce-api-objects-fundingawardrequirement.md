---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a79f8dce7ce30751e692c61507f6c1b591f05f7f956b021e8267fb99d1326d9
title: FundingAwardRequirement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-fundingawardrequirement.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-fundingawardrequirement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 593cafea0d5bea9a4a5aa06f4d73dd9bf94e5b25c3d65559de779f86ecc05555
products:
  - Public Sector
---

# FundingAwardRequirement

Represents a deliverable or milestone that is needed for the award to either be approved or closed. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### ApprovalStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the approval status the information that's submitted against the requirements.
-   **Possible values**:

    -   `Approved`
    -   `In Review`
    -   `New`
    -   `Rejected`

### AssignedContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the person who is responsible for submitting the requirement.

    This field is a relationship field.

-   **Relationship Name**: AssignedContact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### AssignedUserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user who submits the funding requirement.

    This field is a relationship field.

-   **Relationship Name**: AssignedUser
-   **Relationship Type**: Lookup
-   **Refers To**: User

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the funding requirement.

### DueDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date and time of submitting the requirement.

### FundingAwardId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The funding award that's associated with the funding requirement.

    This field is a relationship field.

-   **Relationship Name**: FundingAward
-   **Relationship Type**: Lookup
-   **Refers To**: FundingAward

### FundingDisbursementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The funding disbursement that's associated with the requirement. The funds are disbursed only after the requirements are fulfilled.

    This field is a relationship field.

-   **Relationship Name**: FundingDisbursement
-   **Relationship Type**: Lookup
-   **Refers To**: FundingDisbursement

### IsApproved

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the information submitted matches the requirement (true) or not (false).
-   **Default value**: `false`

### IsReadOnlyExternalAccess

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the requirement is submitted (true) or not (false).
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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the funding requirement.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the funding requirement.
-   **Possible values**:

    -   `Approved`
    -   `Delayed`
    -   `In Progress`
    -   `Open`
    -   `Rejected`
    -   `Submitted`

### SubmittedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual date and time when the requirement was submitted.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of funding requirement.
-   **Possible values**:

    -   `Combined Report`
    -   `Contract`
    -   `Financial Report`
    -   `Narrative Report`
