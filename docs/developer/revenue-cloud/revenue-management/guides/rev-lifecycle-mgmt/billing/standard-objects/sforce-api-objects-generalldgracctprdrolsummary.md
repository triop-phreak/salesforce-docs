---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47fa0d721be23ab9c7596cfe95fdc6ead0f9c3ec0e71afbd14cfb7cb58b44208
title: GeneralLdgrAcctPrdRolSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-generalldgracctprdrolsummary.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-generalldgracctprdrolsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe93d3cda44f5bf61c6626ad1d171e678d29ac10304f78f4de0aa2d7a508932f
products:
  - Revenue Cloud
---

# GeneralLdgrAcctPrdRolSummary

Represents a junction between a general ledger account and a legal entity accounting period for a specific start date and end date within the accounting period. Stores the general ledger account’s total credit amount, total debit amount, opening balance, and closing balance for the date range. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license and the Accounts Receivables Admin permission set to access this object.

## Fields

### ClosingBalanceAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The closing balance is the balance of the general ledger account at the end of the rolling summary period, based on its account type. For asset and expense type general ledger accounts, it’s the opening balance amount plus total debit amount minus total credit amount. For liability, equity, and revenue type general ledger accounts, it’s the opening balance amount plus total credit amount minus total debit amount.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time through which balances are rolled up for the general ledger accounting period rolling summary.

### GeneralLedgerAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The general ledger account that’s related to the general ledger accounting period rolling summary.

This field is a relationship field.

-   **Relationship Name**: GeneralLedgerAccount
-   **Relationship Type**: Master-detail
-   **Refers To**: GeneralLedgerAccount (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LegalEntityAccountingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The legal entity accounting period that’s related to the general ledger accounting period rolling summary.

This field is a relationship field.

-   **Relationship Name**: LegalEntityAccountingPeriod
-   **Refers To**: LegalEntyAccountingPeriod

### OpeningBalanceAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The opening balance is the same as the closing balance of the previous general ledger accounting period rolling summary.

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The start date and time from which balances are rolled up for the general ledger accounting period rolling summary.

### TotalCreditAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The sum of the credit amounts from all transaction journals for the general ledger account and legal entity accounting period, from the start date through its end date.

### TotalDebitAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The sum of the debit amounts from all transaction journals for the general ledger account and legal entity accounting period, from the start date through its end date.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[GeneralLdgrAcctPrdRolSummaryFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[GeneralLdgrAcctPrdRolSummaryHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[GeneralLdgrAcctPrdRolSummaryOwnerSharingRule](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-ownersharingrule.md):** Sharing rules are available for the object.

**[GeneralLdgrAcctPrdRolSummaryShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.
