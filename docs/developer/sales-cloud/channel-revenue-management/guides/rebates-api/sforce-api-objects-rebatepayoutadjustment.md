---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf576afc39fe3b1b479920fa836e5b4fccdfac0f199ecc67a46eb935dd74aea0
title: RebatePayoutAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebatepayoutadjustment.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebatepayoutadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f27560fef7b2bbec8e355bccc351ef4b5d2bb3ed8f42944e6dfa5baabfec1f6d
products:
  - Sales Cloud
---

# RebatePayoutAdjustment

Rebate amount adjustment that needs to be given manually. An adjustment is an amount added or subtracted to the calculated rebate amount. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustmentAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Value of the adjustment.

### ApprovedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Approved date of the adjustment.

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Notes for adjustment.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the rebate program.

### RebateProgramMemberPayoutId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Rebate program member payout identifier.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Status of adjustment.
-   **Possible values**:

    -   `Approved`
    -   `InReview`—Under Review
    -   `Rejected`

