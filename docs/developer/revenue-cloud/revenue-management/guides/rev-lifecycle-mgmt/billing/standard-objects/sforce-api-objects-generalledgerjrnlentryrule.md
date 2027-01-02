---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb579a0f78a2c3d7f19a373df76e9274a2a796797c966920b0694d1532a60866
title: GeneralLedgerJrnlEntryRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-generalledgerjrnlentryrule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-generalledgerjrnlentryrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c91cf18ac987f84a47f806569ce23521633fcb439bd2e783780042b9a1683ea8
products:
  - Revenue Cloud
---

# GeneralLedgerJrnlEntryRule

Represents information about the transaction journal entry rule, based on which transaction journals are created for the selected credit and debit general ledger accounts, transaction amount field, and percentage. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need Revenue Cloud Billing license and the Accounts Receivables Admin permission set to access this object.

## Fields

### CreditGeneralLedgerAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The general ledger account for a credit transaction.

This field is a relationship field.

-   **Relationship Name**: CreditGeneralLedgerAccount
-   **Refers To**: GeneralLedgerAccount

### DebitGeneralLedgerAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The general ledger account for a debit transaction.

This field is a relationship field.

-   **Relationship Name**: DebitGeneralLedgerAccount
-   **Refers To**: GeneralLedgerAccount

### GeneralLedgerAcctAsgntRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The general ledger account assignment rule that’s related to the general ledger journal entry rule.

This field is a relationship field.

-   **Relationship Name**: GeneralLedgerAcctAsgntRule
-   **Relationship Type**: Master-detail
-   **Refers To**: GeneralLedgerAcctAsgntRule (the master object)

### Percentage

-   **Type**: percent
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The percentage of the amount field value that’s used to record the credit or debit amount in the transaction journals generated for the general ledger journal entry rule.

### TransactionAmountField

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The amount field on the transaction type that’s used to record the credit or debit amount in the transaction journals generated for that specific transaction type.

