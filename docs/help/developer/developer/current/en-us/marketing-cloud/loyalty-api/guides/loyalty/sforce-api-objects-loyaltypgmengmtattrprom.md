---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40bb7ed2457446f1d8d56a909375d1f455349f1872c3f1ba8ded76815d8bc564
title: LoyaltyPgmEngmtAttrProm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltypgmengmtattrprom.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmengmtattrprom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3009bb7d56423068da6d4e095f5a3c0cb13c34d6ee4689423dafd4d176e2b8d2
products:
  - Loyalty Management
---

# LoyaltyPgmEngmtAttrProm

Represents a junction between Loyalty Program Engagement Attribute and Promotion. Associate an engagement attribute with a promotion if you want to track the engagement attribute during the promotion period. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramEngmtAttrId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The loyalty program engagement attribute associated with the promotion.

This is a relationship field.

**Relationship Name:** LoyaltyProgramEngmtAttr

**Relationship Type:** Master-detail

**Refers To:** LoyaltyPgmEngmtAttribute

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the loyalty program engagement attribute promotion. The name is autopopulated.

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The promotion associated with the loyalty program engagement attribute.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-detail

**Refers To:** Promotion

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyPgmEngmtAttrPromChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

**[LoyaltyPgmEngmtAttrPromHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.
