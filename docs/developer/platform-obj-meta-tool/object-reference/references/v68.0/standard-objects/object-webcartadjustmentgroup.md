---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27cfe5427a0057136713e3451c835440cb1860e01d7a3232ccca22f658a308bd
title: WebCartAdjustmentGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-webcartadjustmentgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcartadjustmentgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1c1ddb06994ae20569d988b992285ba0d7d320f6f6317cb431b483456ca3967
products:
  - Salesforce Platform
---
# WebCartAdjustmentGroup

Group of price adjustments for a cart.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The WebCartAdjustmentGroup object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AdjustmentBasisReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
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
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the cart to which the price adjustment belongs.

This is a relationship field.
- **Relationship name:** Cart
- **Relationship type:** masterdetail
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the adjustment group.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the adjustment group.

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

### TaxAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Tax on the total adjusted price.

### TotalAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Total price after adjustments.

### TotalAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total adjusted price plus tax.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WebCartAdjustmentGroupChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 58.0.

