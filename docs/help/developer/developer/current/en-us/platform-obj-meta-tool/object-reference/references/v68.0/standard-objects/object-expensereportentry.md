---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80449cfec0d3d1888bd1f1ccec72be0975501c0ce284f916f619f75fa2065d92
title: ExpenseReportEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-expensereportentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereportentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16f4c601e8b6af3bf03cff62bc75cee31bcbf9b54a6b70c2cf1a64a5c09ed964
products:
  - Salesforce Platform
---
# ExpenseReportEntry

Represents an entry in an expense report.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Amount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of the expense.

### ExpenseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The expense that corresponds to the expense report entry.
- **Relationship name:** Expense
- **Relationship type:** relationship
- **Refers to:** [Expense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expense.html)

### ExpenseReportEntryNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the expense report entry.

### ExpenseReportId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The expense report that’s associated with the expense report entry.
- **Relationship name:** ExpenseReport
- **Relationship type:** masterdetail
- **Refers to:** [ExpenseReport](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereport.html)

### ExpenseType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of expense. The default value is `Billable`.
- **Possible values:**
  - **Billable** — Billable
  - **Non-Billable** — Non-Billable

### Title

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A title that identifies the expense.

### TransactionDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The day that the expense was incurred, or the payment date for the expense.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ExpenseReportEntryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ExpenseReportEntryHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

