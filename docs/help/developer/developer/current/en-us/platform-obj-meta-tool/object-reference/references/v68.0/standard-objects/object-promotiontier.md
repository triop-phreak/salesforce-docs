---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12051d24de5bc71683e37d94f995d0f16cc9afecc57a7a34476e11097cfc8c59
title: PromotionTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-promotiontier.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b6a4ac3db3bd328c5fcdcdf3d90f24c78fedb80d5095988ad350f7eeee36ac7
products:
  - Salesforce Platform
---
# PromotionTier

Represents a tier of a promotion that includes multiple tiers. A promotion can have up to 10 tiers.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the promotion tier.

### PromotionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the promotion associated with the promotion tier.

This field is a relationship field.
- **Relationship name:** Promotion
- **Relationship type:** masterdetail
- **Refers to:** [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### Rank

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Priority of the tier among the associated promotion’s tiers. Tiers are evaluated in order from lowest to highest rank. Each tier in a promotion must have a unique rank.

### TierLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

## Usage

Use promotion tiers with promotion qualifiers and promotion targets to create tiered promotions. Instead of associating one promotion qualifier and one promotion target with each promotion, associate one promotion qualifier and one promotion target with each promotion tier.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PromotionTierFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PromotionTierHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

