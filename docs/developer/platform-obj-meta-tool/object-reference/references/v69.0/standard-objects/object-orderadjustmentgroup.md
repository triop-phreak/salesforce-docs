---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13930540d998285d4cfc3bfc286980fd1d4221277053b9f6810a4db57446db3e
title: OrderAdjustmentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderadjustmentgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderadjustmentgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2bb3eacccbf8565baebc46b479cc406b065620fdb47c8cb15f92d7ae45ad993
products:
  - Salesforce Platform
---
# OrderAdjustmentGroup

Group containing a set of adjustments applied to an order.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access Commerce Orders entities, your org must have a Salesforce Order Management license. Commerce Orders entities are available only in Lightning Experience.

## Fields

### AdjustmentBasisReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** References the specific coupon applied.

This is a polymorphic relationship field.
- **Relationship name:** AdjustmentBasisReference
- **Relationship type:** polymorphic
- **Refers to:** [Coupon](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-coupon.html), FtestConcrete

### AdjustmentCauseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** References the specific promotions applied.

This field is a polymorphic relationship field.
- **Relationship name:** AdjustmentCause
- **Relationship type:** polymorphic
- **Refers to:** FtestMain, [PriceAdjustmentTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmenttier.html), [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### AdjustmentSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Indicates the origin of the adjustment.
- **Possible values:**
  - **Discretionary** — Discretionary — The adjustment originates from a decision made by an individual, for example, a manager’s discount granted to a client.
  - **Promotion** — Promotion — The adjustment originates from a promotion, for example, a holiday sale discount.
  - **Rule** — Rule — Reserved for future use.
  - **System** — System — The adjustment originates from the system, for example, a volume discount after the amount of items reaches a specific number.

### AdjustmentTierId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** The promotion tier that drove this adjustment group.
- **Relationship name:** AdjustmentTier
- **Relationship type:** relationship
- **Refers to:** [PromotionTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontier.html)

### AdjustmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Indicates the type of mathematical adjustment to be applied to the order.
- **Possible values:**
  - **AdjustmentAmount** — AdjustmentAmount — The adjustment is a numerical amount, for example, a cash discount of 20.
  - **AdjustmentPercentage** — AdjustmentPercentage — The adjustment is a percentage amount, for example, a 10% discount.
  - **OverrideAmount** — OverrideAmount — The adjustment is a manual price override.

### AdjustmentValue

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The specified `AdjustmentType`’s amount to be applied to the order.

For example, when the `AdjustmentType` value is `AdjustmentAmount`, the `AdjustmentValue` is expected to equal the value of the `TotalAmount` field.

When the `AdjustmentType` value is `AdjustmentPercentage`, the `AdjustmentValue` represents the percentage number, and the `TotalAmount` field’s value will show the calculated adjustment amount.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** User-entered information about the order adjustment group.

### GrandTotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The sum of all total amounts of all adjustments in this group, including tax.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The user-defined name of the order adjustment group.

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique identifier of the order related to the adjustments in this order adjustment group.

This field is a relationship field.
- **Relationship name:** Order
- **Relationship type:** masterdetail
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** A numeric value that represents the order of precedence of the order adjustment group.

It can also represent the order of precedence when applying the `AdjustmentType` values. For example, an order can have two adjustments: a $100 discount and a 10% discount. This field will tell the pricing engine which adjustment needs to be applied first.

### RelatedAdjustmentGroupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier of the original order’s adjustment group. This field is a useful reference in change order scenarios.

This field is a relationship field.
- **Relationship name:** RelatedAdjustmentGroup
- **Relationship type:** relationship
- **Refers to:** [OrderAdjustmentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderadjustmentgroup.html)

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The total of all order adjustments in this order adjustment group, excluding tax.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The total tax for all order adjustments in this order adjustment group.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates how the adjustment was applied to the order.
- **Possible values:**
  - **Header** — Header — The adjustment was applied to the order’s balance, and then distributed among the order products in the adjustment group.
  - **SplitLine** — SplitLine — The adjustment was applied to order product balances for the order products in the adjustment group.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderAdjustmentGroupChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [OrderAdjustmentGroupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [OrderAdjustmentGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [OrderAdjustmentGroupOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [OrderAdjustmentGroupShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

