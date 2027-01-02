---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd0274755b8999d4bf4cb901e07c944e7db32c62d7050382f45b21db9b459dbd
title: PromotionMarketSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-promotionmarketsegment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionmarketsegment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6abf48594d3ac538ec6f423094e54caa046e93426871a88a4f7943a42f49934c
products:
  - Salesforce Platform
---
# PromotionMarketSegment

Represents a market segment within B2B Commerce that promotions can be assigned to.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The PromotionMarketSegment object is available only if the B2B Commerce license is enabled.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the promotion segment.

### PromotionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the promotion that you want to associate with your promotion segment.

This is a relationship field.
- **Relationship name:** Promotion
- **Relationship type:** masterdetail
- **Refers to:** [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### PromotionSegmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the promotion segment that you want to associate with.

This is a relationship field.
- **Relationship name:** PromotionSegment
- **Relationship type:** relationship
- **Refers to:** [PromotionSegment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegment.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PromotionMarketSegmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PromotionMarketSegmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PromotionMarketSegmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

