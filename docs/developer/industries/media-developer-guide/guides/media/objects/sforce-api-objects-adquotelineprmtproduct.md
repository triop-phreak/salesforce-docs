---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98a83ee9ee7781c1eee553a05f81f9b3060b94c73754bfe38660d464b5ea6ef0
title: AdQuoteLinePrmtProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adquotelineprmtproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adquotelineprmtproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c34b01d4e80130e89d08d060df006b4e14417fac3afa33023c2d0366a202d432
products:
  - Media
---

# AdQuoteLinePrmtProduct

Represents the SKUs promoted for the ad spaces associated with the line item. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdQuoteLineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ad quote line associated with the ad quote line promoted product. This field is a relationship field.
-   **Relationship Name**: AdQuoteLine
-   **Relationship Type**: Master-detail
-   **Refers To**: AdQuoteLine (the master object)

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
-   **Description**: The name of the ad quote line promoted product record.

### PromotedProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the promoted product associated with the ad quote line promoted product. This field is a relationship field.
-   **Relationship Name**: PromotedProduct
-   **Refers To**: Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdQuoteLinePrmtProductFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdQuoteLinePrmtProductHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

