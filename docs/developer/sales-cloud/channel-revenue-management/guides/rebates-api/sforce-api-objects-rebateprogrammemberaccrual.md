---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9c65e1afc5ed5d11a79c74e70d5caa003620ed1efab7502c1f6a426fb2031f1
title: RebateProgramMemberAccrual
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebateprogrammemberaccrual.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebateprogrammemberaccrual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23ae8e4ff7c6254ccfea86279283e5a950aee36d2bbd8d267c9415f236c5f11c
products:
  - Sales Cloud
---

# RebateProgramMemberAccrual

Stores aggregated accrual amounts for a rebate program member for a specific accrual period, including any prior period or rate adjustments. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FinalAccruedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The final payout amount for the rebate program member. This value is the sum of the total calculated accrued amount and the total approved adjusted amount.

    This field is a calculated field.


### RebateProgramAccrualPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The specific accrual period this record applies to.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramAccrualPeriod
-   **Refers To**: RebateProgramAccrualPeriod

### RebateProgramMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program member associated with this master accrual record.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramMember
-   **Relationship Type**: Master-detail
-   **Refers To**: RebateProgramMember (the master object)

### RebateProgramMemberPayoutId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program member payout record associated with this accrual.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramMemberPayout
-   **Refers To**: RebateProgramMemberPayout

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the member accrual record.
-   **Default value**: `CalculationInProgress`
-   **Possible values**:

    -   `Approved`
    -   `Calculated`
    -   `CalculationInProgress`—Calculation In Progress
    -   `Rejected`
    -   `UnderReview`—Under Review

### TotalApprovedAdjustedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total of all manual adjustments that have been approved.

    This field is a calculated field.


### TotalCalcAccruedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total accrual calculated by the system, including all automated adjustments.

    This field is a calculated field.


