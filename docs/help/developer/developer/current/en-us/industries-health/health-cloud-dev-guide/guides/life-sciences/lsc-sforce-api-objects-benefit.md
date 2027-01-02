---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db2ba049daaf13e5210fd1f1cceb3a7416580d58cbde87652eafcaf78a7a45e5
title: Benefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/lsc-sforce-api-objects-benefit.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-benefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba8311d160d19fed89c63da4cd778d5c670ebec3ed7df64d1138ff3c68d5829e
products:
  - Life Sciences
---

# Benefit

Represents information about benefits associated with the financial assistance program. Benefits are mapped to the members based on the program rules. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the benefit type.

    This field is a relationship field.

-   **Relationship Name**: BenefitType
-   **Relationship Type**: Lookup
-   **Refers To**: BenefitType

### BudgetAmountUsed

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The budget amount used by an employee after enrolling in a corresponding program.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date of the benefit.

### EnrolleeAmountLimit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount limit allocated to enrollee for a corresponding program.

### EnrolleeLimitFrequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The assigned frequency for an enrollee limit for a corresponding program.
-   **Possible values**:

    -   `Monthly`
    -   `Monthly, Yearly , Annual, Weekly, Quarterly`
    -   `Yearly`

### EnrolleeTrxnAmountLimit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The enrollee transaction amount limit for a corresponding program.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. Indicates whether the program benefit is active.

### MaxBenefitAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum amount that can be disbursed for a period.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the benefit.

### PayoutFrequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Possible values**:

    -   `Annual`
    -   `BiWeekly - Bi-Weekly`
    -   `Monthly`
    -   `OnDemand - On-Demand`
    -   `Quaterly`
    -   `Weekly`

### ProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the program that's associated with the benefit.

    This field is a relationship field.


