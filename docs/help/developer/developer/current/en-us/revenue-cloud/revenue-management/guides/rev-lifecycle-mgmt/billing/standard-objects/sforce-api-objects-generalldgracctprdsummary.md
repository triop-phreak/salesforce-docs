---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1459845492e164d15c02b2350211b998105b30d8c01468a7b8ddf0a2d128d142
title: GeneralLdgrAcctPrdSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-generalldgracctprdsummary.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-generalldgracctprdsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d73fc78786e5a93126bff1a27905e82390b896d9001858f40a31f10a5293f4a
products:
  - Revenue Cloud
---

# GeneralLdgrAcctPrdSummary

Represents a junction between a general ledger account and a legal entity accounting period. Stores information about the total credit amount, total debit amount, opening balance, and closing balance of a general ledger account for a specific legal entity accounting period. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need Revenue Cloud Billing license and the Accounts Receivables Admin permission set to access this object.

## Fields

### ClosingBalanceAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The closing balance amount for a general ledger accounting period summary is calculated based on the general ledger account's type. For asset and expense type general ledger accounts, it’s the opening balance amount plus total debit amount minus total credit amount. For liability, equity, and revenue type general ledger accounts, it’s the opening balance amount plus total credit amount minus total debit amount.

### GeneralLedgerAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The general ledger account that’s related to the general ledger accounting period summary.

This field is a relationship field.

-   **Relationship Name**: GeneralLedgerAccount
-   **Relationship Type**: Master-detail
-   **Refers To**: GeneralLedgerAccount (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed general ledger accounting period summary record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed general ledger accounting period summary record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LegalEntityAccountingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The legal entity accounting period that’s related to the general ledger account.

This field is a relationship field.

-   **Relationship Name**: LegalEntityAccountingPeriod
-   **Refers To**: LegalEntyAccountingPeriod

### OpeningBalanceAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The opening balance is the same as the closing balance of the previous general ledger account period summary.

### TotalCreditAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The sum of the credit fields from all transaction journals of the general ledger account for a specific legal entity accounting period.

### TotalDebitAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The sum of the debit fields from all transaction journals of the general ledger account for a specific legal entity accounting period.

