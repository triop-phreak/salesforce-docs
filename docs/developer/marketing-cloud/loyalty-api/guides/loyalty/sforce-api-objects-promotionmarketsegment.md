---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c5d71e3cfd38ecd1ebe2d6af53236535681de42dbc658386b57a7ac8ca48f43
title: PromotionMarketSegment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-promotionmarketsegment.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-promotionmarketsegment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6810b75aeefbc24979cfd5452f5ba0473b90beba7bd8a060f8ea70173465c93
products:
  - Loyalty Management
---

# PromotionMarketSegment

Represents a relationship between a promotion and Data 360 segment. It indicates the segments targeted for a particular promotion. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The currency ISO code of the promotion. This field is only available in orgs where multiple currencies are enabled.

Possible values are:

-   `USD`—U.S. Dollar

The default value is `USD`.

### IsExcluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the market segment is excluded from the promotion (true) or not (false).

The default value is `false`.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MarketSegmentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the market segment associated with the promotion market segment.

This is a relationship field.

**Relationship Name:** MarketSegment

**Refers To:** MarketSegment

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier for the promotion market segment.

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the promotion associated with the promotion market segment.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-detail

**Refers To:** Promotion

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PromotionMarketSegmentChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_associated_objects_change_event.htm) (API Version 62.0):** Change events are available for the object.

**[PromotionMarketSegmentFeed](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[PromotionMarketSegmentHistory](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

