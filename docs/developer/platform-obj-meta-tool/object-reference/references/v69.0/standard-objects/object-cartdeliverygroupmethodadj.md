---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 467f0e2d4e5e1d3549f2730babe99721cc4eb8fffbd053affa6670981ecfb82c
title: CartDeliveryGroupMethodAdj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cartdeliverygroupmethodadj.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartdeliverygroupmethodadj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23f6bfb8450bf40030e6ed99fbeeb05ca2a9093cf461d00f1ae0a17f989df9f1
products:
  - Salesforce Platform
---

# CartDeliveryGroupMethodAdj

Represents the shipping promotion discount for a shipping method.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The CartDeliveryGroupMethodAdj object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** Amount subtracted from the price by the shipping promotion discount.

### AdjustmentBasisReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** ID of the adjustment basis reference. This is the coupon that causes the adjustment. This field is a relationship field.
- **Relationship name:** AdjustmentBasisReference
- **Relationship type:** relationship
- **Refers to:** [Coupon](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-coupon.html)

### AdjustmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Type of shipping promotion discount.
- **Possible values:**
  - **AdjustmentAmount** — AdjustmentAmount
  - **AdjustmentPercentage** — AdjustmentPercentage
  - **OverrideAmount** — OverrideAmount

### AdjustmentValue

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** Number representing the value of the price adjustment. For example, if the `AdjustmentType` is `AdjustmentPercentage`, a -10 `AdjustmentValue` means 10 percent off. If the `AdjustmentType` is `AdjustmentAmount`, a -10 `AdjustmentValue` means 10 dollars off.

### CartDeliveryGroupMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the cart delivery group method.

This field is a relationship field.
- **Relationship name:** CartDeliveryGroupMethod
- **Relationship type:** masterdetail
- **Refers to:** [CartDeliveryGroupMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartdeliverygroupmethod.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the cart delivery group method adjustment.

### PriceAdjustmentCauseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the price adjustment cause.

This field is a relationship field.
- **Relationship name:** PriceAdjustmentCause
- **Relationship type:** relationship
- **Refers to:** [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If there are multiple promotional adjustments, the order in which the shipping promotion is applied.

