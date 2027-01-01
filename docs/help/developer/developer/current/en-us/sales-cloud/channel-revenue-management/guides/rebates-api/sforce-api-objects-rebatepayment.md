---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8aab72fb741618423b2bcd9c52214fe8d9a50594616341c54f9cc68e28dfd820
title: RebatePayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebatepayment.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebatepayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5db16a4b241620ce7b2e534d9acbbf8b07ab159775eba37ab0b104c595ae8560
products:
  - Sales Cloud
---

# RebatePayment

Tracks if the payment has been generated for this member for back end processing. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Amount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Amount to be paid out.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the rebate program.

### PaymentDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date when payment is issued.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Status of the payout.
-   **Possible values**:

    -   `Generated`
    -   `Paid`
    -   `Rejected`

