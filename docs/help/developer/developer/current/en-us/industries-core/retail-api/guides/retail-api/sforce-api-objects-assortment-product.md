---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22e81ecf4b68ed7ff6beecda19d774200a727962079b0a7f2280710e1daa95ec
title: AssortmentProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-assortment-product.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-assortment-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 175b2bb81204488c2b44ba1f040a896c138e09de46fea73b0745d5ccc9f0bf59
products:
  - Consumer Goods
---

# AssortmentProduct

Associate products to an assortment. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AssortmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the related assortment.

### DefaultOrderQuantity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Default quantity to order.

### IsFavorite

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Top-selling items of a store.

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
-   **Description**: User-defined name for the assortment.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of each product within the assortment.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[AssortmentProductFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed are available for the object.
-   **[AssortmentProductHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

