---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5291fd932a9c33ca459ee95def84c4a62d6b5ebdfd3568cc8b1a7dedf030c1d0
title: StoreAssortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-store-assortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-store-assortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39ec21be74e2c1eb49621df3340fbddb7715e0e56d69bd986ffd81cfd3ac6840
products:
  - Consumer Goods
---

# StoreAssortment

Associate an assortment to either a store, a store group, or an account. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the account which the retail store is part of.

### AssortmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the assortment with which the store is associated.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date when the assortment stops being applicable to the store.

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

### RetailLocationGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the store group.

### RetailStoreId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the store with which the assortment is associated.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Start date of applicability of the assortment to a store, store group, or an account.

### cgcloud_Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Link to the detail page of the store assortment record.

    This field is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud_dev__RECORD_LINK, "_top")
    ```


## Associated Objects

This object has the following associated objects. Unless noted, they available in the same API version as this object.

-   **[StoreAssortmentFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed is available for the object.
-   **[StoreAssortmentHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

