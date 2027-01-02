---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc4507f394266adc3cbdb88a5b8128cf727fc328e6bfe8d2a20d14b65155199d
title: TradePromotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_tradepromotion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradepromotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b84c08ef7b3d14013b9bdb258b9723aad8474b3181f306511dc7321a1b74a882
products:
  - Consumer Goods
---
# TradePromotion

Each row represents a planned promotional activity between a manufacturer and a customer intended to increase product sales volume and profitability over a defined time frame.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Account associated with this trade promotion

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Master-Detail

**Refers To:** Account

### CommitDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date on which the trade promotion was committed.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Description of the trade promotion.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Promotion End Date

### GroupText

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The text used to group promotions together on the trade calendar.

### InstoreEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date for the period when the promotion is actively running in the store and products are available for consumer purchase.

### InstoreStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The start date for the period when the promotion is actively running in the store and products are available for consumer purchase.

### IsSyncPending

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the sync process is pending or not.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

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

### ProcessingServiceVersion

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The version number assigned by the off-platform processing engine.

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The associated promotion template.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-Detail

**Refers To:** Promotion

### ShouldSkipVersionUpdate

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** A flag used to bypass the versioning logic during a record update. By default, the value is stored as false.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Promotion Start Date

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The status of the trade promotion.

### TradePromotionSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** TradePromotionSpec

**Relationship Type:** Lookup

**Refers To:** TradePromotionSpec

### Version

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The current version number of the trade promotion.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TradePromotionHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[TradePromotionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[TradePromotionShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
