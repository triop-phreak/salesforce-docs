---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e481e9c5d8ed6652f2d17e3dc57463c202a0fc69ac35026cfdd83136641ac3aa
title: FundingAward
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-fundingaward.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-fundingaward.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a814bbae95b1d3b84006353dc63b16b009389bf1df5c2f930097b913e5f315b
products:
  - Public Sector
---

# FundingAward

Represents an award given to an individual or organization to facilitate a goal related to the funder’s mission. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### Amount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total award amount.

### AwardNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, Sort
-   **Description**: The unique identifier of the funding award in the customer's org.

### AwardeeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The entity related to the funding award. The account can be an organization or individual that receives the funding.

    This field is a relationship field.

-   **Relationship Name**: Awardee
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### BudgetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The budget that's used to track the use of the award funding.

    This field is a relationship field.

-   **Relationship Name**: Budget
-   **Relationship Type**: Lookup
-   **Refers To**: Budget

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual receiving the funding award.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### DecisionDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time of the decision about the funding award.

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the contract related to the award ends.

### FundingOpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The funding opportunity that's associated with the award.

    This field is a relationship field.

-   **Relationship Name**: FundingOpportunity
-   **Relationship Type**: Lookup
-   **Refers To**: FundingOpportunity

### IndividualApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual application that's related to the award.

    This field is a relationship field.

-   **Relationship Name**: IndividualApplication
-   **Relationship Type**: Lookup
-   **Refers To**: IndividualApplication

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
-   **Description**: The name of the funding award.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner who owns the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentFundingAwardId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent funding award for this amendment.

    This field is a relationship field.

-   **Relationship Name**: ParentFundingAward
-   **Relationship Type**: Lookup
-   **Refers To**: FundingAward

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the contract related to the award begins.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the current status of the award.
-   **Possible values**:

    -   `Active`
    -   `Cancelled`
    -   `Completed`
