---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcc443df514591f86b37c6d8f0a40d88a2dc64175f168873dafde334a48c5773
title: OrderAdjustmentGroupSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderadjustmentgroupsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderadjustmentgroupsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6470263f30676e914b4fe5c183ec537eee886491ab941552de9c2b1e83ef8453
products:
  - Salesforce Platform
---
# OrderAdjustmentGroupSummary

Represents the current properties and state of a group of related price adjustments. Associated with a set of OrderItemAdjustmentLineSummaries that apply to OrderItemSummaries belonging to one OrderSummary. Corresponds to one or more order adjustment group objects, consisting of an original object and any change objects applicable to it.

An OrderAdjustmentGroupSummary can represent an adjustment to an entire order as a group of adjustments to each of its products. For example, representing “10% off the order” as a set of 10% off adjustments to each product on the order. It can also represent an adjustment that applies to a subset of the products on an order. For example, representing “buy one, get one 50% off” as a 25% off adjustment to each of two products.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce license is enabled.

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

This is a polymorphic relationship field.
- **Relationship name:** AdjustmentCause
- **Relationship type:** polymorphic
- **Refers to:** FtestMain, [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### AdjustmentTierId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** AdjustmentTier
- **Relationship type:** relationship
- **Refers to:** [PromotionTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontier.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the OrderAdjustmentGroupSummary.

This field can be edited.

### GrandTotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total, including tax, of the associated OrderItemAdjustmentLineSummaries.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the OrderAdjustmentGroupSummary.

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the OrderSummary associated with the OrderAdjustmentGroupSummary.
- **Relationship name:** OrderSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### OriginalOrderAdjGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the original OrderAdjustmentGroup associated with this summary object. Nillable=true only if the associated order summary is unmanaged. For managed order summaries, nillable=false.
- **Relationship name:** OriginalOrderAdjGroup
- **Relationship type:** relationship
- **Refers to:** [OrderAdjustmentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderadjustmentgroup.html)

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total, not including tax, of the associated OrderItemAdjustmentIineSummaries.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalAmount.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Type of the OrderAdjustmentGroupSummary. Header represents an order-level adjustment with an OrderItemAdjustmentLineSummary for each OrderItemSummary on the OrderSummary. SplitLine represents any other related set of OrderItemAdjustmentLineSummaries.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.
- **Possible values:**
  - **Header** — Header
  - **SplitLine** — SplitLine

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderAdjustmentGroupSummaryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

