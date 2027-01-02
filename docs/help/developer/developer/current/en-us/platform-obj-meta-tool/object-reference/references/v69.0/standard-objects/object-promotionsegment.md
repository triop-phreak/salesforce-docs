---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b78067de228ed12af4d88c2fcc335263ef00e124d2712ee72b6a7bc1c12c7a2b
title: PromotionSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-promotionsegment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f1d6116545d10eaa6018ad3ae906fc38bb122e90ef46fe8b0852ecc12a0795
products:
  - Salesforce Platform
---
# PromotionSegment

Represents a promotion segment, which you can assign to different stores or buyer groups, allowing them to access the promotion.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The PromotionSegment object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the promotion segment.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PromotionSegmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PromotionSegmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

