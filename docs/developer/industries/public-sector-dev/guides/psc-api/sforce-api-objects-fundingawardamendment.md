---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a98b03a551b607a06cbd156aed9fd0435493a206fb78032fe97d3754867b706
title: FundingAwardAmendment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-fundingawardamendment.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-fundingawardamendment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84ab8e55bddc628f16cca6a0a4bc179fb3465620227f0f6f620ea98395cc6a2c
products:
  - Public Sector
---

# FundingAwardAmendment

Represents a modification to the scope or finances of a previously approved award. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### AdjustedAwardAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual amount that's approved for adjustment in the funding award amount.

### AdjustedEndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual date of adjustment to the end date of the funding award.

### ApprovalStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the approval status of the requested adjustment.
-   **Possible values**:

    -   `Approved`
    -   `In Review`
    -   `New`
    -   `Rejected`

### Comments

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The comment about the approval or rejection of the adjustment request.

### FundingAwardId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The funding award that's associated with the contract that's adjusted.

    This field is a relationship field.

-   **Relationship Name**: FundingAward
-   **Relationship Type**: Lookup
-   **Refers To**: FundingAward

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
-   **Description**: The name of amendment for the funding award.

### ProposedAwardAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of adjustment requested in the award amount.

### ProposedEndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The requested change to the End Date of the funding award.

### Reason

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The reason for the adjustment requested in the contract.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the adjustment request.
-   **Possible values**:

    -   `Approved`
    -   `Draft`
    -   `Rejected`
    -   `Submitted`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of adjustment.
-   **Possible values**:

    -   `Administrative`
    -   `Amount`
    -   `Scope`
    -   `Timeline`
