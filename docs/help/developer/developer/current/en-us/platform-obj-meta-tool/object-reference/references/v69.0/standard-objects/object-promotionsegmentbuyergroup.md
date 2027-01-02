---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34b66843bf3a5eab4211b270c1e05a12e16bebfeb59b60f7f19faa5e1bd9fcf3
title: PromotionSegmentBuyerGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-promotionsegmentbuyergroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegmentbuyergroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 381fb184708188788919e08d8dc06aab5d3b2edde98c8276c1737b75c2c8e88e
products:
  - Salesforce Platform
---
# PromotionSegmentBuyerGroup

Represents a promotion segment, associated with a buyer group, and used for B2B Commerce.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The PromotionSegmentBuyerGroup object is available only if the B2B Commerce license is enabled.

## Fields

### BuyerGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Buyer Group that you want to include in your market segment.

This is a relationship field.
- **Relationship name:** BuyerGroup
- **Relationship type:** relationship
- **Refers to:** [BuyerGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergroup.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the promotion segment.

### PromotionSegmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the promotion segment you want to associate with your buyer group.

This is a relationship field.
- **Relationship name:** PromotionSegment
- **Relationship type:** masterdetail
- **Refers to:** [PromotionSegment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegment.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PromotionSegmentBuyerGroupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PromotionSegmentBuyerGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

