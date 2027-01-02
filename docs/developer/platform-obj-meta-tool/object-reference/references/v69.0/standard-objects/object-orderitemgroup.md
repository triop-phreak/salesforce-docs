---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3661c381b6a08315ac997c875717d65795cacda29e02dd8530e88e5ebefa9185
title: OrderItemGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderitemgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d3ccdd04f17410b4e82a7d3da843703e492d1dca104e6bcb0c77cafbeab80f4
products:
  - Salesforce Platform
---
# OrderItemGroup

Stores the group information for line items in an order. It also stores the aggregated line field information (subtotal). It contains a parent-child relationship to order.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the group.

### Discount

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### DiscountAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** Reserved for future use.

### IsRamped

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 64.0
- **Default value:** false

### Margin

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### MarginAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the group.

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the order that this order product is a child of.

This field is a relationship field.
- **Relationship name:** Order
- **Relationship type:** masterdetail
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### ParentOrderItemGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** ParentOrderItemGroup
- **Relationship type:** relationship
- **Refers to:** [OrderItemGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemgroup.html)

### RampUpliftType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### SegmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The duration type of the segment. You can use this field from Revenue Cloud only when the **Ramp Deals for Groups in Quotes and Orders** setting is turned on.

The default value is `Yearly`.
- **Possible values:**
  - **Custom** — Custom — Available in API version 65.0 and later.
  - **Prorated** — Prorated — Available in API version 67.0 and later.
  - **Trial** — Trial — Available in API version 67.0 and later.
  - **Yearly** — Yearly (default) — Available in API version 65.0 and later.
- **Default value:** Yearly

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Number indicating the sort order selected by the user.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** Reserved for future use.

### SummarySubtotal

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The total amount of all the line items in the group.

### SummaryTotalAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### TotalAdjustment

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### TotalCost

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### TotalMargin

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### TotalMarginAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of the group.

The default value is `CPQOrderGroup`.
- **Possible values:**
  - **CPQOrderGroup** — CPQOrderGroup (default) — CPQ Line Grouping
- **Default value:** CPQOrderGroup

### UnitPriceUplift

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** The percentage increase of the order item group's unit price.

