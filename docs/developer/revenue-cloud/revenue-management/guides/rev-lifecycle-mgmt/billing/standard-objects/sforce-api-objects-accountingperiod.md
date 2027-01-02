---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f13e7a6cf51b3e3924132596e441a6e72648075ea4ee7791b7d4df5a82a5c24
title: AccountingPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-accountingperiod.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-accountingperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 624a49dadac9c422d0bdc1844ca470bca0c978feb1bb318a46e1067148465d97
products:
  - Revenue Cloud
---

# AccountingPeriod

Represents information about a time period for which businesses prepare reports and analyze performance. Each billing transaction is associated with an accounting period. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Accounts Receivables Admin permission set to access this object.

## Fields

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The end date of an accounting period.

### FinancialYear

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The financial year in which an accounting period falls.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed an accounting period indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed an accounting period. If this value is null, it’s possible that the user only accessed the accounting period or a related list view (`LastReferencedDate`), but not viewed the accounting period itself.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. The auto-generated name of an accounting period. The name is a combination of the accounting period's start date, start month, end date, and end month.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. The user who owns an Accounting Period record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The start date of an accounting period.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. The status of an accounting period.

Valid values are `Closed` or `Open`.

### TotalAssetsAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The sum of all the assets from legal entity accounting periods associated with the accounting period. This field is available in API version 65.0 and later.

### TotalEquitiesAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The sum of all the equities from legal entity accounting periods associated with the accounting period. This field is available in API version 65.0 and later.

### TotalExpensesAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The sum of all the expenses from legal entity accounting periods associated with the accounting period. This field is available in API version 65.0 and later.

### TotalLiabilitiesAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The sum of all the liabilities from legal entity accounting periods associated with the accounting period. This field is available in API version 65.0 and later.

### TotalRevenueAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The sum of all the revenue from legal entity accounting periods associated with the accounting period. This field is available in API version 65.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[AccountingPeriodShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

**[AccountingPeriodFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[AccountingPeriodHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

