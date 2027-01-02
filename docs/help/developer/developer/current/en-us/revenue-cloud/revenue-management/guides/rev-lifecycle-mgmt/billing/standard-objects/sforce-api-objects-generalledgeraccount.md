---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 420515e2397d69125b108f064cf54eccbf47064302b1bb81493105a38436ad13
title: GeneralLedgerAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-generalledgeraccount.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-generalledgeraccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d425e7515f1e1adbc7a32ef46687d113b08e3fc52cf637202cf240e5d671e04d
products:
  - Revenue Cloud
---

# GeneralLedgerAccount

Represents information about the accounting codes, types, and names that are used to store and organize financial transactions. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need Revenue Cloud Billing license and the Accounts Receivables Admin permission set to access this object.

## Fields

### AccountingCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The code that's used to organize information about the general ledger account.

### AccountingName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The user-specified name for the general ledger account.

### AccountingType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The accounting type for the general ledger account.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional details about the general ledger account.

### FinancialStatement

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The financial statement that's created by using the information from the general ledger account.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LegalEntityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The legal entity that's related to the general ledger account.

This field is a relationship field.

-   **Relationship Name**: LegalEntity
-   **Refers To**: LegalEntity

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: An auto-generated name identifying the general ledger account, which is a combination of the accounting code and the account name.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this object or ID of the creator of this object.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the accounting type for the general ledger account. This field is available in API version 65.0 and later.

Valid values are:

-   `Asset`
-   `Liability`
-   `Equity`
-   `Revenue`
-   `Expense`
-   `Others`

