---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b0120c7a51cc24b7e3dab72f2000efcffb7d98ddb6d1b9a46cd0192feacd0c1
title: TradePromSpecTacticSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_tradepromspectacticspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradepromspectacticspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50897fcd9dad206febbf3f69bfa6ed5856068005455a375d2dc169b8737c5257
products:
  - Consumer Goods
---
# TradePromSpecTacticSpec

Each row represents a junction between a (Trade) Promotion Specification and Promotion Tactic Specification to specify which promotion tactic specification can be used for a given promotion specification.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Determines the display order of the tactic template when adding a tactic to a promotion. By default, tactic specifications are shown in an ascending order.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PromotionTacticSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The associated promotion tactic specification.

This is a relationship field.

**Relationship Name:** PromotionTacticSpec

**Relationship Type:** Lookup

**Refers To:** PromotionTacticSpec

### TradePromotionSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The associated trade promotion specification.

This is a relationship field.

**Relationship Name:** TradePromotionSpec

**Relationship Type:** Master-Detail

**Refers To:** TradePromotionSpec

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TradePromSpecTacticSpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[TradePromSpecTacticSpecOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[TradePromSpecTacticSpecShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
