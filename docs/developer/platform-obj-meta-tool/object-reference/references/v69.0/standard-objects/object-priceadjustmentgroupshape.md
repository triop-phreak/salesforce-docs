---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 096978a5d445a3793408b57ba9d6131083837d172cfe9cbd64ce8e4a004e7cf5
title: PriceAdjustmentGroupShape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-priceadjustmentgroupshape.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmentgroupshape.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdc78c6ace9577afd0ea380313accdf1a36db21b7d735de1343ed46157d7cd9c
products:
  - Salesforce Platform
---
# PriceAdjustmentGroupShape

Defines the business logic for a top-level price adjustment, for example, a discount applied to an entire order.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available with Subscription Management, B2B Commerce, or B2C Commerce.

## Fields

### AdjustmentSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the source of the adjustment. This field is available with B2B Commerce.
- **Possible values:**
  - **Discretionary** — The adjustment is entered manually, for example, by a sales rep.
  - **Promotion** — The adjustment is part of a promotion.
  - **Rule** — Reserved for future use.
  - **System** — The adjustment is configured by the system data, for example, as part of a pricing rule or discount schedule.

### AdjustmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates whether the adjustment is a percentage, an amount, or an override.
- **Possible values:**
  - **AdjustmentAmount** — Reserved for future use. The adjustment value is a numerical amount.
  - **AdjustmentPercentage** — The adjustment value is a percentage.
  - **OverrideAmount** — The override value is a numerical amount.

### AdjustmentValue

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The value of the adjustment. To indicate a discount, use a negative number.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** User-entered description of the price adjustment group. Available in API versions 57.0.

### PriceAdjustmentCauseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the record that is the source of the adjustment. For example, if the price adjustment is due to a promotion, this field contains the ID of the promotion record. If the price adjustment is due to a price adjustment tier, this field contains the ID of the price adjustment tier record.

This field is a polymorphic relationship field.
- **Relationship name:** PriceAdjustmentCause
- **Relationship type:** relationship
- **Refers to:** [PriceAdjustmentTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmenttier.html)

### PriceAdjustmentGroupShapeName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** Name of the price adjustment group shape.

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** A positive integer indicating the order in which this price adjustment group is applied, relative to other price adjustment groups. A `Priority` of `1` indicates this price adjustment group is applied first.

Price adjustments with a null priority are applied after price adjustments with a specified priority. If two or more price adjustments have a null priority, percentage adjustments are applied **before** amount adjustments. Applying a percentage adjustment before an amount adjustment results in a larger total adjustment.

**note:** The value of `Priority` must be unique among price adjustment groups in the same sales transaction.

### SalesTransactionShapeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the sales transaction that the price adjustment group belongs to.

This field is a relationship field.
- **Relationship name:** SalesTransactionShape
- **Relationship type:** relationship
- **Refers to:** [SalesTransactionShape](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salestransactionshape.html)

### TotalAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The total amount of adjustments of all related price adjustment items, inclusive of quantity, prorated for the duration of the subscription. This field is a calculated field equal to the sum of the `TotalAmount` fields in the related price adjustment items.

