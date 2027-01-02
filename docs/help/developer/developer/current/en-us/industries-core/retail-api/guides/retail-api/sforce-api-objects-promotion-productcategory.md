---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56b66911d2447a112f4bb11b1092aadc4a88159a8c4d7696be39160f4fc71d0a
title: PromotionProductCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-promotion-productcategory.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-promotion-productcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6107e2e30ed41ff9bc93a0d99c5d7cb1adb8988187cec927b0687971408ac46
products:
  - Consumer Goods
---

# PromotionProductCategory

Associate a promotional activity with a product category. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identifier for the association of a product category and a promotion.

### ProductCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the product category with which the promotion is associated.

### PromotionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the promotion with which the product category is associated.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[PromotionProductCategoryFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed are available for the object.
-   **[PromotionProductCategoryHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

