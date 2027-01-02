---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f8f1bd1b60f9923fef54e8e012a0c344f3a9a072c4b6f60bb48e5357141e99e
title: OrderItemAdjustmentLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderitemadjustmentlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85d12bce6c1e47feec2756619669ecb2637efa515a6e108e1013abdcdf18701a
products:
  - Salesforce Platform
---
# OrderItemAdjustmentLineItem

An adjustment that has been made to an order item.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access Commerce Orders entities, your org must have a Salesforce Order Management license. Commerce Orders entities are available only in Lightning Experience.

## Fields

### AdjustmentAmountScope

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Used with `AdjustmentValue` to determine the amount of the adjustment.
- **Possible values:**
  - **Total** — Total — The adjustment scope is the total price.
  - **Unit** — Unit — The adjustment scope is the unit price.
  - **UnproratedTotal** — UnproratedTotal — The adjustment scope is the unprorated total price.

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

This is a polymorphic relationship field.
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
- **Description:** The specified `AdjustmentType`’s amount to be applied to the order item.

For example, when the `AdjustmentType` value is `AdjustmentAmount`, the `AdjustmentValue` is expected to equal the value of the `Amount` field.

When the `AdjustmentType` value is `AdjustmentPercentage`, the `AdjustmentValue` represents the percentage number, and the `Amount` field’s value will show the calculated adjustment amount.

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The net total value of the adjustment line. The value is rounded to the nearest possible amount associated with the currency of the order item.

### AppliedPromotionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The date and time on which the promotion was applied to the asset.

### CouponCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The ID of the coupon code that was applied.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Users can add a custom description to the record to provide additional detail.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the adjustment line.

### OrderAdjustmentGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The order adjustment group that contains the order item adjustment line item.
- **Relationship name:** OrderAdjustmentGroup
- **Relationship type:** relationship
- **Refers to:** [OrderAdjustmentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderadjustmentgroup.html)

### OrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The parent order of the order item related to the adjustment line.
- **Relationship name:** Order
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### OrderItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The order item that the adjustment line applies to.
- **Relationship name:** OrderItem
- **Relationship type:** masterdetail
- **Refers to:** [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** A numeric value that represents the order of precedence of the order adjustment group.

It can also represent the order of precedence when applying the `AdjustmentType` values. For example, an order can have two adjustments: a $100 discount and a 10% discount. This field will tell the pricing engine which adjustment needs to be applied first.

### RelatedAdjustmentLineItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The original order item adjustment line. Useful for reference in change order scenarios.
- **Relationship name:** RelatedAdjustmentLineItem
- **Relationship type:** relationship
- **Refers to:** [OrderItemAdjustmentLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlineitem.html)

### TotalAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Equals the order item’s price plus `TotalTaxAmount` for the order item adjustment line item.

This is a gross tax field.

To access Commerce Orders fields, your org must have a Salesforce Order Management license. Commerce Orders fields are available only in Lightning Experience.

This field is available in API v49.0 and later.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total amount of tax applied to the adjustment line.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderItemAdjustmentLineItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [OrderItemAdjustmentLineItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

