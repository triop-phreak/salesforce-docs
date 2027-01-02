---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32cdea33bdba703d0df8468045a43ece2c1e9a78806698d2beee2c9065b17143
title: AdProductDefaultTargetCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adproductdefaulttargetcategory.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adproductdefaulttargetcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ba9e68189619192866c5446402c46bb00678a0d93f4dc123f0c3e5c6f9b865c
products:
  - Media
---

# AdProductDefaultTargetCategory

Represents the default ad target category values for an ad product. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdProductTargetCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad product target cateogry associated with the ad product default target category. This field is a relationship field.
-   **Relationship Name**: AdProductTargetCategory
-   **Refers To**: AdProductTargetCategory

### DefaultValues

-   **Type**: textarea
-   **Properties**: Create
-   **Description**: Required. The list of default targeting values for the associated product.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the media type for which the default values are eligible.
-   **Possible values**:

    -   `Digital`
    -   `Other`
    -   `Outdoor`
    -   `Print`
    -   `Radio`
    -   `TV`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. The name of the ad product default target category.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad product default target category. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product associated with the ad product default target category. This field is a relationship field.
-   **Relationship Name**: Product
-   **Refers To**: Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdProductDefaultTargetCategoryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdProductDefaultTargetCategoryHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdProductDefaultTargetCategoryShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

