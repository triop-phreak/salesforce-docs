---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb120a14a3e232acf1ee7c25effb34bdb6ab0b730184521ed98c9186dbaac48a
title: TransactionJournal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-transactionjournal.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-transactionjournal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 056b0d6075db43ea1bb1bd5dbbe6d288a99df0803d1383931974df4d5d7e430f
products:
  - Sales Cloud
---

# TransactionJournal

The transactions that need to be processed for a rebate program. For example, order line for 1000 units of $1200 for member ABC enterprises. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account for which the transaction is made.

    This is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ActivityDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Date the transaction happened.

### ErrorDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the error in the journal record.

### JournalDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date the transaction was received.

### MemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Polymorphic key to RebateProgramMember or LoyaltyMember.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with the transaction.

### Quantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The order quantity.

### QuantityUnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure associated with the record.

    This is a relationship field.

-   **Relationship Name**: QuantityUnitOfMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### RebatePgmReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference number of the rebate program. This field is available in API version 52.0 and later.

### ShipToAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account for which the additional benefit is being offered for ship and debit program. This field is available in API version 52.0 and later.

    This is a relationship field.

-   **Relationship Name**: ShipToAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### TransactionAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of the transaction.

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Type of journal record.
-   **Possible values**:

    -   `Loyalty`
    -   `Rebates`

