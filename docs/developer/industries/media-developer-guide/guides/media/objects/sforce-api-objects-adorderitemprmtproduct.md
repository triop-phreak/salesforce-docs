---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3d27dcff321f5f8ed605a11052d3b5a0176e7b082995611e042ca198dbdaa98
title: AdOrderItemPrmtProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adorderitemprmtproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adorderitemprmtproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 240d5aff2e741adf5d964ce02889e04eafbe2df0c495501c6ca53fedde6e5e1d
products:
  - Media
---

# AdOrderItemPrmtProduct

Represents the products promoted as part of an ad order line item. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdOrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad order item associated with the ad order item promoted product. This field is a relationship field.
-   **Relationship Name**: AdOrderItem
-   **Relationship Type**: Master-detail
-   **Refers To**: AdOrderItem (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the ad order item promoted product record.

### PromotedProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the promoted product associated with the ad order item promoted product. This field is a relationship field.
-   **Relationship Name**: PromotedProduct
-   **Refers To**: Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdOrderItemPrmtProductFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdOrderItemPrmtProductHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

