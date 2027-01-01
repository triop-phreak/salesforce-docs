---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c619646f8d8606b896e8bf5b4138aa83e956bcb78f65bcf29d32e55f7a7d95b7
title: RebatePgmMbrAcruAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebatepgmmbracruadjustment.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebatepgmmbracruadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3490d1f9adff2ac415a08c936f2cf1dcea1d37bca9b94dc4cdda549e480397de
products:
  - Sales Cloud
---

# RebatePgmMbrAcruAdjustment

Stores manual adjustments made to system-calculated accrual amounts, including the adjustment value, approval status, and related comments. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustmentAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The value of the adjustment. It can be a positive or negative amount.

### ApprovalDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the adjustment is processed.

### Comment

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Notes or justification for this adjustment.

### CreatedDate

-   **Type**: date
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time this adjustment record was created.

### RebateProgramMemberAccrualId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Program Rebate Type Accrual record associated with this adjustment record.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramMemberAccrual
-   **Relationship Type**: Master-detail
-   **Refers To**: RebateProgramMemberAccrual (the master object)

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The current status of the adjustment.
-   **Possible values**:

    -   `Approved`
    -   `Rejected`
    -   `UnderReview`—Under Review

