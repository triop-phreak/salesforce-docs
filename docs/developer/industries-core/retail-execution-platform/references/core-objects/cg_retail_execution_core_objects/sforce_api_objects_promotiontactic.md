---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0082580f04d9a32e1c8e391a1e5560a184204a5ba750c0547cf9caab381626b
title: PromotionTactic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_promotiontactic.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotiontactic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5756d6cf3efb124dac2506bfd9e0b7d219e21c02888fff01e7679201f9aa3c1
products:
  - Consumer Goods
---
# PromotionTactic

Each row represents a promotion tactic which is an executable action that is assoicated with a promotion to achieve business results such as customer loyalty and sales boost.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Description of the promotion tactic.

### EffectiveEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the promotion tactic ends.

### EffectiveStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the promotion tactic becomes effective.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date when the promotion tactic ends.

### IsExcluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the promotion tactic is excluded from the associated trade promotion.

### IsSyncPending

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the sync process is pending or not.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the promotion tactic.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ProcessingServiceVersion

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The version number assigned by the off-platform processing engine.

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-Detail

**Refers To:** Promotion

### PromotionTacticSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** PromotionTacticSpec

**Relationship Type:** Lookup

**Refers To:** PromotionTacticSpec

### ShouldSkipVersionUpdate

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** A flag used to bypass the versioning logic during a record update. By default, the value is stored as false.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date when the promotion tactic begins.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Status of the promotion tactic.

### TacticType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of promotion tactic.

### TradePromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The associated trade promotion.

This is a relationship field.

**Relationship Name:** TradePromotion

**Relationship Type:** Master-Detail

**Refers To:** TradePromotion

### Version

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The current version number of the promotion tactic.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PromotionTacticHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[PromotionTacticOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[PromotionTacticShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
