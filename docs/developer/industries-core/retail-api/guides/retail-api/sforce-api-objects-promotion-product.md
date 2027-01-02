---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8c290c2fe3a85ac6fabb3fb7ff19ddb2d6410a5aafec74d60b42404d304c8f3
title: PromotionProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-promotion-product.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-promotion-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0e71c20f878f4430063ed27027f42b4239c0fdea11db13d1ab55c2ac8de4255
products:
  - Consumer Goods
---

# PromotionProduct

Associate a promotion with a product. This object is available in API version 47.0 and later.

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
-   **Description**: Unique identifier for the association of a product and a promotion.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the product with which the promotion is associated.

### PromotionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the promotion with which the product is associated.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[PromotionProductFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed are available for the object.
-   **[PromotionProductHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

