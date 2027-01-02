---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e04526ce8ece2671e6c9f2cd6c0897d2fad03b8cbe734ce38d878fdadde9e7b
title: Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_promotion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d2f3b7caeba49ee2dc071d7b43f19e3110649f37e18c0ab2532508d6d65d474
products:
  - Consumer Goods
---
# Promotion

Represents a promotion associated with the loyalty program. It captures the information such as type of the promotion, issue of a voucher or credit points, promotion enrollment, and status of the promotion.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the internal organization unit that contains the details of the Marketing Cloud business unit associated with the promotion. This field is a relationship field.

**Relationship Name:** BusinessUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### Category

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Broad classification of promotions. Possible values are: Advertising Personal Selling Publicity Sales Promotion

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the promotion.

### DisplayName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The display name of the promotion. This field is available in API version 60.0 and later where Global Promotions Management is enabled.

### EffectiveEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date when the promotion is no longer active.

### EffectiveStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The start date when the promotion becomes active.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** End date of the promotion.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the promotion is active. This field is available in API version 52.0 and later.

### IsProcessed

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the promotion has been processed by the off-platform engine.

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

### Level

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Level at which a promotion is applicable. Possible values are: Product Product Category

### Methods

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Method of executing a promotion. Possible values are: Contests Coupons Credit Facility Discounts Display and Exhibition Exchange Offer Free Services Gifts Sampling and Demonstration Trade Show

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Unique identifier for the promotion.

### Objective

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Business objective of the promotion. For example, launching a new product, keeping customers satisfied, or clearing stock.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the user who owns this record. This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ProcessingServiceVersion

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The version number assigned by the off-platform processing engine.

### PromotionCode

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The unique code of the promotion. This field is available in API version 60.0 and later, where Global Promotions Management is enabled.

### PromotionTemplateId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The referral promotion template that was used to create the promotion. This field is a relationship field.

**Relationship Name:** PromotionTemplate

**Relationship Type:** Lookup

**Refers To:** PromotionTemplate

### PromotionType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Possible values are:

-   `SellablePromotion`

### RelatedPromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the promotion that was cloned to create the promotion. This field is a relationship field.

**Relationship Name:** RelatedPromotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The start date of the promotion.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The status of the promotion. Possible values are: Cancelled Complete Draft InProgress

Possible values are:

-   `Cancelled`
-   `Committed`
-   `Complete`
-   `Draft`
-   `InProgress`

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Possible values are: LOYALTY —Loyalty MANUFACTURING —Manufacturing

Possible values are:

-   `LOYALTY`
-   `MANUFACTURING`
-   `TRADEPROMOTION`

### Version

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The current version number of the promotion.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PromotionHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[PromotionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[PromotionShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
