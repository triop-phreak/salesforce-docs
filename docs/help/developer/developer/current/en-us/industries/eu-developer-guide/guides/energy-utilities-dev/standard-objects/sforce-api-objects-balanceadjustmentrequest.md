---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10364a843b3427cf60a12649575cd4a7c6f8cc27e7aa534026b7abe1ff15ac06
title: BalanceAdjustmentRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-balanceadjustmentrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-balanceadjustmentrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd7f7f730faaed18f513cd51d5b6d6e4fc57ad5763e5a6d269b0ed73a6e47d5e
products:
  - Energy and Utilities
---

# BalanceAdjustmentRequest

The request to create a financial adjustment in a backend billing system. Adjustments requests can be for either debit or credit amounts. Often used to give the customer a goodwill gesture. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Amount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The monetary amount of balance adjustment being requested

### ApprovedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user associated with approving the balance adjustment request This field is a relationship field.
-   **Relationship Name**: ApprovedBy
-   **Refers To**: User

### ApprovedOn

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the balance adjustment request was approved

### BillingAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The billing profile associated with the balance adjustment request This field is a relationship field.
-   **Relationship Name**: BillingAccount
-   **Refers To**: BillingAccount

### BlockReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the reason why the balance adjustment request is placed on hold from further processing

### IsBlocked

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the balance adjustment request is placed on hold from further processing
-   **Default value**: `false`

### Reason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reason that the balance adjustment is requested

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the current status of the balance adjustment request
-   **Possible values**:

    -   `Generated`
    -   `Processed`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of balance adjustment requested
-   **Possible values**:

    -   `Credit`
    -   `Debit`

