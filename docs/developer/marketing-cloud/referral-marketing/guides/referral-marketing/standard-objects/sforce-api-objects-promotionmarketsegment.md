---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48f6ef9558cc69707b3ce7f994fc7a0431f6770a20f49b0b9541919d47acd0c2
title: PromotionMarketSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-promotionmarketsegment.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-promotionmarketsegment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13d3cc2bb5bd527081813cdda3eb6becb96c79fb726a3bb1d58d315b12ca5300
products:
  - Marketing
---

# PromotionMarketSegment

Represents a junction between a promotion and a Data Cloud segment. Associate a promotion with a segment when you want only the contacts associated with the segment to join as advocates of the referral promotion. This object is available in API version 59.0 and later. This object is available only for B2C referral programs.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

To associate a promotion with a Data Cloud segment, your org needs Data Cloud’s Segmentation and Activation license.

## Fields

### `IsExcluded`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the market segment is excluded from the promotion (true) or not (false).

The default value is `false`.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### `MarketSegmentId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the Data Cloud segment associated with the referral promotions. Contacts associated with the segment are eligible to join as advocates of the associated referral promotion.

This field is a relationship field.

**Relationship Name:** MarketSegment

**Refers To:** MarketSegment

### `Name`

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The unique number of the promotion marketing segment.

### `PromotionId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the referral promotion associated with the segment.

This field is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-detail

**Refers To:** Promotion

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[PromotionMarketSegmentFeed](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-feed.md): Feed tracking is available for the object.

[PromotionMarketSegmentHistory](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

