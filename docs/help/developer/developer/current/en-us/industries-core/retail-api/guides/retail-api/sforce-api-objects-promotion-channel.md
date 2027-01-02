---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da8029fc9de53233a8fb91e975d4e747d1bc35bcff6a5d6e4820c59060d25a72
title: PromotionChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-promotion-channel.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-promotion-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b7c9a6cdb981612fd30a55d17b91b37a89773ad92e015b91a9f94f07ef288c0
products:
  - Consumer Goods
---

# PromotionChannel

Associate a promotion with a store, store group, or an account. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the account with which the promotion is associated.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Final date that the association of the promotion with the stores is valid.

### InStoreLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the in-store location that’s associated with the promotion.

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
-   **Description**: Unique identifier of the association.

### PromotionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the promotion with which the store is associated.

### RetailLocationGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the retail store group with which the promotion is associated.

### RetailStoreId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the retail store with which the promotion is associated.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: First date that the association of the promotion with the stores is valid.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[PromotionChannelFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed are available for the object.
-   **[PromotionChannelHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

