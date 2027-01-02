---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95aaffa1b8e9f2564293d7b56aac5d4e2772172743fe9319ea1408c22bc1ba0d
title: AdOrderItemCreativeSizeType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adorderitemcreativesizetype.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adorderitemcreativesizetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15105007e2f2602de9beb328f32372c7f0e82e23c2d301abba560f9f23d4ae1c
products:
  - Media
---

# AdOrderItemCreativeSizeType

Represents a junction between ad order line and an ad creative size, including information about companion creative sizes for each ad creative size and the number of times each parent creative must be served. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Media Cloud license is enabled.

## Fields

### AdOrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of ad order item. This field is a relationship field.
-   **Relationship Name**: AdOrderItem
-   **Relationship Type**: Lookup
-   **Refers To**: AdOrderItem

### AdSpaceCreativeSizeTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The ID of the ad space creative size type. This field is a relationship field.
-   **Relationship Name**: AdSpaceCreativeSizeType
-   **Relationship Type**: Lookup
-   **Refers To**: AdSpaceCreativeSizeType

### CreativeTargetingName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name that's assigned to a set of creative targeting selections for the ad order item.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MediaOrientation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the expected orientation of the creative size.
-   **Possible values**:

    -   `Landscape`
    -   `Portrait`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Required. The name of the ad order item creative size type.

### PrimaryCreativeSizeTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The ID of the primary ad creative size type of the ad order item. This field is a relationship field.
-   **Relationship Name**: PrimaryCreativeSizeType
-   **Refers To**: AdCreativeSizeType

### Total

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The expected count of each of the creative sizes specified for the ad quote line item.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdOrderItemCreativeSizeTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdOrderItemCreativeSizeTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

