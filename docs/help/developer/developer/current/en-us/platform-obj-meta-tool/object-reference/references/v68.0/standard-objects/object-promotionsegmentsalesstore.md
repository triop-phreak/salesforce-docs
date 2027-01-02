---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4cc80db81e9d2f25951a4ced45cc7973f6a74dac7c85133e68b6307e3dee437
title: PromotionSegmentSalesStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-promotionsegmentsalesstore.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegmentsalesstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ae11595de863d9bd9842baf9a0b4660dae0e220fb782568ad90eb3aa9b1f62b
products:
  - Salesforce Platform
---
# PromotionSegmentSalesStore

Represents a promotion segment, associated with a store, and used for B2B Commerce.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The PromotionSegmentSalesStore object is available only if the B2B Commerce license is enabled.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the promotion segment.

### PromotionSegmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the promotion segment you want to associate with your store.

This is a relationship field.
- **Relationship name:** PromotionSegment
- **Relationship type:** masterdetail
- **Refers to:** [PromotionSegment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegment.html)

### SalesStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the store you want to include in your promotion segment.

This is a relationship field.
- **Relationship name:** SalesStore
- **Relationship type:** polymorphic
- **Refers to:** RetailStore, [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PromotionSegmentSalesStoreFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PromotionSegmentSalesStoreHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

