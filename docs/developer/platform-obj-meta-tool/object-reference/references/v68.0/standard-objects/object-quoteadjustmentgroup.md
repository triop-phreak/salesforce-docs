---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74aab0eebddd146ec87168d212560286dd0325d38b310bd502617a22ca8f3263
title: QuoteAdjustmentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-quoteadjustmentgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quoteadjustmentgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdc3b0fc3b99479a7ad99da9c864086f33f03d398d60b644d41a03b4e8c440e7
products:
  - Salesforce Platform
---
# QuoteAdjustmentGroup

Group containing a set of adjustments applied to a quote.

## Version

Introduced in API version 58.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available with Subscription Management.

## Fields

### AdjustmentSource

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** Indicates the origin of the price adjustment.
- **Possible values:**
  - **Discretionary** — Discretionary — The adjustment is entered manually; for example, by a sales rep.
  - **Promotion** — Promotion — The adjustment is part of a promotion; for example, a holiday sale discount.
  - **Rule** — Rule — The adjustment is due to a price rule.
  - **System** — System — The adjustment originates from the system, for example, a volume discount.

### AdjustmentType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** Indicates the type of mathematical adjustment to be applied to the quote.
- **Possible values:**
  - **AdjustmentAmount** — AdjustmentAmount — The adjustment is a numerical amount, for example, a cash discount of 20.
  - **AdjustmentPercentage** — AdjustmentPercentage — The adjustment is a percentage amount, for example, a 10% discount.
  - **OverrideAmount** — OverrideAmount — The adjustment is a manual price override. Available in API version 59.0 and later.

### AdjustmentValue

- **Type:** double
- **Properties:** Filter, Sort
- **Introduced:** API version 56.0
- **Description:** The specified `AdjustmentType` amount that is applied to the quote. For example, when `AdjustmentType` is `AdjustmentAmount`, `AdjustmentValue` is the cash amount of the price adjustment. When `AdjustmentType` value is `AdjustmentPercentage`, `AdjustmentValue` is the percent value of the price adjustment. When `AdjustmentType` is `OverrideAmount`, `AdjustmentValue` overrides the total amount of the quote.

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** User-entered information about the quote adjustment group.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The user-defined name of the quote adjustment group.

### Priority

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** A numeric value that represents the order of precedence of the quote adjustment group. It can also represent the order of precedence when applying the `AdjustmentType` values.

For example, a quote can have two adjustments: a $100 discount and a 10% discount. This field indicates which adjustment to apply first.

### QuoteId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the quote related to the adjustments in this group.

This field is a relationship field.
- **Relationship name:** Quote
- **Relationship type:** masterdetail
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Sort
- **Introduced:** API version 56.0
- **Description:** The total of all quote adjustments in this quote adjustment group, excluding tax.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [QuoteAdjustmentGroupChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [QuoteAdjustmentGroupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [QuoteAdjustmentGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [QuoteAdjustmentGroupOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [QuoteAdjustmentGroupShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

