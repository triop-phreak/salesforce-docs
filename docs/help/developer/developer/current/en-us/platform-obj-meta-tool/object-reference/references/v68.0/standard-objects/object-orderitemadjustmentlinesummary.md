---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb044c643f9b7cc65bfa9ad4dc3650654f7607225ed18f3174f770a60d0300c8
title: OrderItemAdjustmentLineSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderitemadjustmentlinesummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlinesummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64c86ba5f27a97512079d224d77ffed06e7ae8823a14badd381850478a28b488
products:
  - Salesforce Platform
---
# OrderItemAdjustmentLineSummary

Represents the current properties and state of price adjustments on an OrderItemSummary. Corresponds to one or more order item adjustment line item objects, consisting of an original object and any change objects applicable to it.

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

### Amount

- **Type:** currency
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** Amount, not including tax, of the OrderItemAdjustmentLineSummary.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the OrderItemAdjustmentLineSummary.

This field can be edited.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the OrderItemAdjustmentLineSummary.

### OrderAdjustmentGroupSummaryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If this object belongs to an OrderAdjustmentGroupSummary, this value is the ID of that OrderAdjustmentGroupSummary.
- **Relationship name:** OrderAdjustmentGroupSummary
- **Relationship type:** relationship
- **Refers to:** [OrderAdjustmentGroupSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderadjustmentgroupsummary.html)

### OrderItemSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the OrderItemSummary to which the OrderItemAdjustmentLineSummary applies.
- **Relationship name:** OrderItemSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the OrderSummary associated with the OrderItemSummary to which this OrderItemAdjustmentLineSummary applies.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### OriginalOrderItemAdjustmentLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the original OrderItemAdjustmentLine associated with this summary object. Nillable=true only if the associated order summary is unmanaged. For managed order summaries, nillable=false.
- **Relationship name:** OriginalOrderItemAdjustmentLineItem
- **Relationship type:** relationship
- **Refers to:** [OrderItemAdjustmentLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlineitem.html)

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** Numerical rank used to apply promotions in the correct order.

### TotalAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total amount of the adjustment, inclusive of tax. This amount is equal to Amount + TotalTaxAmount.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the Amount.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderItemAdjustmentLineSummaryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

