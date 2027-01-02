---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9d9da96b00a79e24df40df9a710840f17b51da710bb38b005512e1b9cb0ff46
title: PriceAdjustmentTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-priceadjustmenttier.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmenttier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cc871b2c898573d8558c4168f5a6d1f58dadde569b986981ce5da2cafd373df
products:
  - Salesforce Platform
---
# PriceAdjustmentTier

Represents a discount tier in a price adjustment schedule.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only if the B2B Commerce license is enabled.

## Fields

### LowerBound

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The minimum quantity the discount can be applied to. It must be a positive integer and less than or equal to the upper bound of the tier.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** For internal use only.

### PriceAdjustmentScheduleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the price adjustment schedule that the discount is applied to.
- **Relationship name:** PriceAdjustmentSchedule
- **Relationship type:** masterdetail
- **Refers to:** [PriceAdjustmentSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmentschedule.html)

### TierType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The unit of the discount.
- **Possible values:**
  - **AdjustmentAmount** — AdjustmentAmount — An amount discounted from an item’s list price. Label is Amount.
  - **AdjustmentPercentage** — AdjustmentPercentage — A percentage discounted from an item’s list price. Label is Percentage.
  - **AdjustmentOverride** — AdjustmentOverride — An override of an item’s list price. Label is Override.

### TierValue

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The value of the discount.

### UpperBound

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The maximum quantity the discount can be applied to. The quantity must be a positive integer. Not inclusive. Set this value one digit higher than the quantity you want the tier to include. For example, if a tier’s upper bound is 99, set the value of `UpperBound` to 100. For the last tier, the value is optional.

## Usage

To use PriceAdjustmentTiers, associate them with a PriceAdjustmentSchedule.

Tiers can’t overlap, and no gaps are allowed between tiers.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PriceAdjustmentTierHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PriceAdjustmentTierFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PriceAdjustmentTierOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

