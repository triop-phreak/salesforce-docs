---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4a1a80144117d5159989105a96e94f59bd16a5c0d27bc8d388a3764f363e5a0
title: BillingTreatmentItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-billingtreatmentitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingtreatmentitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a496c7dc9286988dd779008a959f38e295916d1d31fb8910b6e9366d802db728
products:
  - Salesforce Platform
---

# BillingTreatmentItem

A billing treatment item defines how the order item's total amount is distributed into billing schedules over the course of the order item's lifecycle. In the Subscription Management pilot, billing treatments must have only one billing treatment item, so that the billing treatment item covers 100% of the order item's total value.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingtreatmentitem.md).

## Fields

### BillingTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The parent billing treatment for the billing treatment item.

This field is a relationship field.
- **Relationship name:** BillingTreatment
- **Relationship type:** masterdetail
- **Refers to:** [BillingTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingtreatment.html)

### BillingType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines when Subscription Management invoices a product or service relative to when it’s provided to the customer. Advance billing invoices a product or service before it's provided, while arrears billing invoices a product or service after it has provided Subscription Management evaluates billing type when calculating an order product’s next billing date.
- **Possible values:**
  - **Advance** — Advance — If the order item is billed in advance, Subscription Management evaluates the order’s billing day of month to choose the nearest date on or before the order product’s start date. For example, if a monthly order product’s start date is January 1, and the order’s billing day of month is 15, the next billing date is December 15.
  - **Arrears** — Arrears — If the order item is billed in arrears, Subscription Management evaluates the order’s billing day of month to choose the nearest date after the order product’s start date. For example, if a monthly order product’s start date is January 1 and the order’s billing day of month is 15, the order product’s next billing date is January 15.

    **important:** Arrears billing isn't available in Subscription Management API Version 54.0.

### Controller

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** During the invoicing process, this field determines which value Subscription Management uses when the billing schedule group and billing schedule have a shared field with different values. For example, when `Controller` has a value of `BillingScheduleGroup`, if the billing schedule's billing day of month is 5 while the billing schedule group's billing day of month is 10, Subscription Management uses the value of 10.

In the Subscription Management API version 54.0, only `BillingScheduleGroup` is supported.
- **Possible values:**
  - **BillingScheduleGroup** — BillingScheduleGroup

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Optional user-defined description for the billing treatment item.

### FlatAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The amount in terms of units of currency (such as $10 or $21.52) to invoice from the order item. Used only when `Type` has a value of `FlatAmount`.

### Handling0Amount

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Shows how Subscription Management invoices billing period items that have an amount of $0.

Possible values are:

- Null —No invoice line is created.
- **Possible values:**
  - **CreateInvoice** — CreateInvoice — Create a $0 invoice line.

### MilestoneStartDate

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0

### MilestoneStartDateOffset

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0

### MilestoneStartDateOffsetUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0

### MilestoneType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Default name of this record.

### Percentage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage (such as 10% or 12.5%) to invoice from the order item. Used only when `Type` has a value of `Percentage`.

### ProcessingOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Defines the order in which Subscription Management creates billing schedules based on each billing treatment item. Lower numbers are evaluated first. For example, if your billing treatment has a billing treatment item that invoices at 25 `Percentage` and a `ProcessingOrder` of 1, and another item that invoices at 75 `Percentage` and a `ProcessingOrder` of 2, your first billing schedule will be for 25 percent of the order item's total amount, and your second billing schedule will be for 75% of the order item's total amount.

### Sequencing

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Allows users to define the number used to start invoice numbers on invoices generated from this billing treatment item.

Subscription Management API Version 54.0 supports only manual sequencing.
- **Possible values:**
  - **Manual—** — Manual— — `Invoices created from this billing treatment item begin with an invoice number of 1.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Draft billing treatment items aren't evaluated for creating billing schedules.
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines whether billing schedules created from this billing treatment item are based on a flat amount or a percentage of the order item's total amount.
- **Possible values:**
  - **FlatAmount** — FlatAmount — The billing schedule is for a flat currency amount of the order item's total amount (for example, $50 or $200.50.)
  - **Percentage** — Percentage — The billing schedule is for a percentage of the order item's total amount (for example, 12.5% or 54%).

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BillingTreatmentItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 55.0.

