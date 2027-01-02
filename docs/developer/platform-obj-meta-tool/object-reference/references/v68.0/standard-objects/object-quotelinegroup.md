---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61349fc92477abeef6f8e5bba3c8329d1a204970e3a0b27bc89f6c911be25c52
title: QuoteLineGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-quotelinegroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelinegroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82efb702828f47f3f6fce0ec9e9d25f841100eef2eb1896e79b1ad3d2edc74e3
products:
  - Salesforce Platform
---
# QuoteLineGroup

Stores the group information for line items in a quote. It also stores the aggregated line field information (subtotal). It contains a parent-child relationship to quote.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the group.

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
- **Description:** The name of the group.

### ParentQuoteLineGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** ParentQuoteLineGroup
- **Relationship type:** relationship
- **Refers to:** [QuoteLineGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelinegroup.html)

### QuoteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The quote associated with the group.

This field is a relationship field.
- **Relationship name:** Quote
- **Relationship type:** masterdetail
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### RampUpliftType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### SegmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The time period for the segment.

The default value is `Yearly`.
- **Possible values:**
  - **Custom** — Custom
  - **FreeTrial** — FreeTrial — Free Trial
  - **Prorated** — Prorated
  - **Yearly** — Yearly (default)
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

The default value is `CPQQuoteGroup`.
- **Possible values:**
  - **CPQQuoteGroup** — CPQQuoteGroup (default) — CPQ Line Grouping
- **Default value:** CPQQuoteGroup

### UnitPriceUplift

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** The percentage increase of the quote line group's unit price.

