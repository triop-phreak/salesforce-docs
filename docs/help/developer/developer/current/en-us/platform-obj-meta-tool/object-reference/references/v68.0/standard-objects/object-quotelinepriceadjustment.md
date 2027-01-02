---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1b3c3b1933170551903959f16b733b768d9415c3796c4857018dda5d238cffa
title: QuoteLinePriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-quotelinepriceadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelinepriceadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d75f18c783bbd15dba21f656f268bc77a2b0bc051d9f0eb374d1998d34f82d7d
products:
  - Salesforce Platform
---
# QuoteLinePriceAdjustment

Indicates the calculated price adjustment that is applied to the quote line, for example, a calculated volume discount or the prorated value of a manual discount. Use the quote line price adjustment to inform potential customers about the type, value, and total amount of their discounts.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available with Subscription Management.

## Fields

### AdjustmentAmountScope

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Used with `AdjustmentValue` to determine the amount of the adjustment.
- **Possible values:**
  - **Total** — Total — The adjustment applies to the line item's total and isn’t multiplied by the quantity. The adjustment amount is prorated for the duration of the subscription.
  - **Unit** — Unit — The adjustment is multiplied by the line item’s quantity, prorated for the duration of the subscription.
  - **UnproratedTotal** — UnproratedTotal — The adjustment applies to the line item's total and isn’t multiplied by the quantity. The adjustment amount isn’t prorated for the duration of the subscription.

### AdjustmentSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The source of the adjustment.
- **Possible values:**
  - **Discretionary** — Discretionary — The adjustment is entered manually; for example, by a sales rep.
  - **Promotion** — Promotion — Reserved for future use.
  - **Rule** — Rule — The adjustment results from a system rule, such as a price rule or product rule.
  - **System** — System — The adjustment is determined by the pricing configuration for the product; for example, as part of a discount schedule.

### AdjustmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of adjustment to apply to a quote line.
- **Possible values:**
  - **AdjustmentAmount** — AdjustmentAmount — The adjustment is a numerical amount, for example, a cash discount of 20.
  - **AdjustmentPercentage** — AdjustmentPercentage — The adjustment is a percentage amount, for example, a 10% discount.
  - **OverrideAmount** — OverrideAmount — The adjustment is a manual price override. Available in API version 59.0 and later.

### AdjustmentValue

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The value of the adjustment. Used together with `AdjustmentAmountScope` to determine the amount of the adjustment.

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
- **Description:** The system-entered description of the quote line price adjustment.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The system-entered name of the quote line price adjustment.

### PriceAdjustmentCauseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the record that caused the adjustment. `Null` if `AdjustmentSource` is `Discretionary`, indicating a manual adjustment.

For example, if the price adjustment is due to a price adjustment tier, this field contains the ID of the `PriceAdjustmentTier` record.

This field is a polymorphic relationship field.
- **Relationship name:** PriceAdjustmentCause
- **Relationship type:** polymorphic
- **Refers to:** [PriceAdjustmentTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmenttier.html), ProductSurcharge, [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Reserved for future use.

### QuoteAdjustmentGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the quote adjustment group, which totals all price adjustments for the quote.

This field is a relationship field.
- **Relationship name:** QuoteAdjustmentGroup
- **Relationship type:** relationship
- **Refers to:** [QuoteAdjustmentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quoteadjustmentgroup.html)

### QuoteLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the quote line item that this price adjustment applies to.

This field is a relationship field.
- **Relationship name:** QuoteLineItem
- **Relationship type:** masterdetail
- **Refers to:** [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

### TotalAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The total amount of the adjustment that applies to the quote line item, inclusive of quantity, prorated for the duration of the subscription.

