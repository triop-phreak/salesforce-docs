---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f454663cd31abefcbe80d88ecd6c845cc3ed6d328e280cd9212c8328c7bb22a0
title: RebateProgramAccrualPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebateprogramaccrualperiod.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebateprogramaccrualperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8ee492195509d172215bb3581375a2c0dd0e3b5a74692dfe23ea8be8a9c685e
products:
  - Sales Cloud
---

# RebateProgramAccrualPeriod

Represents the accrual period associated with a rebate program. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccrualCalculationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date on which accrual calculation is done for the accrual period.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The end date of the accrual period.

### LastCalculationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the accrued amount for this period was last calculated successfully.

### TransactionGracePeriodDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The final date when transactions are accepted for calculation in this period.

### RebateProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program rebate type associated with this accrual period.

    This field is a relationship field.

-   **Relationship Name**: RebateProgram
-   **Relationship Type**: Master-detail
-   **Refers To**: RebateProgram (the master object)

### RebateProgramPayoutPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The payout period that contains this accrual period.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramPayoutPeriod
-   **Refers To**: RebateProgramPayoutPeriod

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The start date of the accrual period.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The current status of the accrual period, such as Active or Closed.
-   **Possible values**:

    -   `Active`
    -   `Closed`
    -   `Inactive`

