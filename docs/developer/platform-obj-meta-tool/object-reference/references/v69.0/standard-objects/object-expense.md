---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c34acebc227028c5ebc256668e81cd2de05a1c25aec9d8ae7a8134cd8658326e
title: Expense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-expense.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd1c1b81605fa61d31177cccac00f4c415d892c13de33e1e0254eb97202a8a8d
products:
  - Salesforce Platform
---
# Expense

Represents an expense linked to a work order. Service resource technicians can log expenses, such as tools or travel costs.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the account associated with the linked work order.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The amount of the expense.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description for the expense.

### Discount

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The percentage deducted from the `Subtotal` price. Available in version 51.0 and later.

### ExpenseEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If the expense was incurred over multiple days, the Expense End Date is the last day that the expense covers.

### ExpenseNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The number that uniquely identifies the expense.

### ExpenseStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If the expense was incurred over multiple days, the Expense Start Date is the first day that the expense covers.

### ExpenseType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of expense. The default value is `Billable`.
- **Possible values:**
  - **Billable** — Billable
  - **Non-Billable** — Non-Billable

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The number of items purchased in this record. Available in version 51.0 and later.

### Subtotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The subtotal price calculated as the product of `Quantity` and `UnitPrice`. Available in version 51.0 and later.

This is a calculated field.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** A title that identifies the expense.

### TotalPrice

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The total price of the transaction which is equal to the discounted subtotal: `Subtotal` - (`Discount` * `Subtotal`). Available in version 51.0 and later.

This is a calculated field.

### TransactionDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The day that the expense was incurred, or the payment date for the expense.

### UnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The price of one item on the record. Available in version 51.0 and later.

### WorkOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the work order associated with the expense.
- **Relationship name:** WorkOrder
- **Relationship type:** relationship
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ExpenseChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

- [ExpenseFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ExpenseHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ExpenseOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ExpenseShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

