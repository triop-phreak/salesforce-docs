---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 855ea09eb95f029eb70f722ce49080de9afbc562e74bba0c3c413382ce962987
title: RebateProgramPayoutPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebateprogrampayoutperiod.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebateprogrampayoutperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d723fac9621d51db08656a9c71cf5d36a6538cde1a30fbca5ce9aa5a34dee0db
products:
  - Sales Cloud
---

# RebateProgramPayoutPeriod

The period of the payout calculation. For example, 1st to 31st Jan, or 1st Dec to 14th Dec. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: End date of the period. The system picks transactions between start date and end date of the period for rebate calculations.

### LastCalculationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Last date on which the rebate amount calculation for that period for all the relevant aggregate records was completed successfully.

### MemberPayoutCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Used to track total number of payouts that happened in a period for a particular rebate program.

### PayoutCalculationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Date on or after which the payout calculation for this period is set to Closed.

### RebateProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Rebate program identifier.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Start date of the period.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Used to track if a payout period is active or inactive.
-   **Possible values**:

    -   `Active`
    -   `Closed`
    -   `Inactive`

### TotalApprovedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Total approved member payout amount.

### TotalRejectedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Total rejected amount.

### TransactionGracePeriodDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Cut-off date before which the transactions are accepted for the period.

