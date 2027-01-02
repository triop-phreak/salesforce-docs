---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98a09b4883a592bb3d38a261a91677ecc38ec659fa171034121fb9bbabff5890
title: Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-promotion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac78c2d8e56b8adc91bbf69173bdecfd8e117391adec36cca008fe4e922b0803
products:
  - Consumer Goods
---

# Promotion

Create promotional activities that are either part of a campaign or isolated targeted promotions to run at retail stores. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### Category

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Broad classification of promotions.

Possible values are:

-   `Advertising`
-   `Personal Selling`
-   `Sales Promotion`
-   `Publicity`

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the promotion.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** End date of the promotion.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the promotion is active.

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

**Description:** Level at which a promotion is applicable.

Possible values are:

-   `Product`
-   `Product Category`

### Methods

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Method of executing a promotion.

Possible values are:

-   `Display and Exhibition`
-   `Discounts`
-   `Coupons`
-   `Sampling and Demonstration`
-   `Trade Show`
-   `Exchange Offer`
-   `Free Services`
-   `Gifts`
-   `Credit Facility`
-   `Contests`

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

**Description:** ID of the promotion record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Start date of the promotion.
