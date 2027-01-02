---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b1f7653302ef66f03ce010bbe8c8359945102838e83f01d1209f032bf763502
title: CartItemPriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cartitempriceadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitempriceadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a106adeef51cd3ac84179c2628c2dbe4357e4b64b134db7788e773372ba6ab82
products:
  - Salesforce Platform
---

# CartItemPriceAdjustment

Price adjustment for a cart item.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The CartItemPriceAdjustment object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AdjustmentAmountScope

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Scope of the adjustment amount for a promotion.
- **Possible values:**
  - **Total** — Total — The amount off the total price.

### AdjustmentBasisReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Coupon code of the coupon associated with a promotion.

This is a relationship field.
- **Relationship name:** AdjustmentBasisReference
- **Relationship type:** relationship
- **Refers to:** [Coupon](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-coupon.html)

### AdjustmentSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Price adjustment type.
- **Possible values:**
  - **Discretionary** — Discretionary
  - **Promotion** — Promotion
  - **System** — System

### AdjustmentTargetType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Target for the price adjustment (the cart itself or individual items).
- **Possible values:**
  - **Cart** — Cart
  - **Item** — Item

### AdjustmentTierId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** AdjustmentTier
- **Relationship type:** relationship
- **Refers to:** [PromotionTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontier.html)

### AdjustmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates if the price adjustment is applied as percentage or an absolute amount.
- **Possible values:**
  - **AdjustmentAmount** — AdjustmentAmount
  - **AdjustmentPercentage** — AdjustmentPercentage

### AdjustmentValue

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** Numeric value of the adjustment (for example, 10 if the price adjustment is either 10% off or $10 off).

### CartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The ID of the WebCart that’s associated with a cart item.

This is a relationship field.
- **Relationship name:** Cart
- **Relationship type:** relationship
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

### CartItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the parent cart item to which this adjustment belongs.

This is a relationship field.
- **Relationship name:** CartItem
- **Relationship type:** masterdetail
- **Refers to:** [CartItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitem.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the price adjustment.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the price adjustment.

### PriceAdjustmentCauseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of entity that caused this adjustment (for example, a promotion ID). If unspecified, then `Description` populates the display name.

This is a relationship field.
- **Relationship name:** PriceAdjustmentCause
- **Relationship type:** relationship
- **Refers to:** [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If there are multiple price adjustments, sequence in which the price adjustments are applied.

### TotalAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Total price after applying price adjustments.

### TotalGrossAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The total gross amount (tax inclusive) after applying price adjustments.

### TotalNetAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The total net amount (tax exclusive) after applying price adjustments.

### TotalTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the total adjusted price.

### WebCartAdjustmentGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the cart’s adjustment group.

This is a relationship field.
- **Relationship name:** WebCartAdjustmentGroup
- **Relationship type:** relationship
- **Refers to:** [WebCartAdjustmentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcartadjustmentgroup.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CartItemPriceAdjustmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 58.0.

