---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f3d3a07dde761078a717167934352499a3ad0f8802c3057d0fe227a2e925f9a
title: AdCreativeSizeType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adcreativesizetype.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adcreativesizetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a2ee0891ca715228f7b71bea3b6e9b04cafe1a6eb724dd0b6ff83268ece50a5
products:
  - Media
---

# AdCreativeSizeType

Represents the size of an ad creative such as 728 x 90 pixels. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdServerAdCreativeIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier for the ad creative in an external ad server

### CreativeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of ad creative.
-   **Possible values**:

    -   `Billboard`
    -   `Bookend`
    -   `PiggyBack`
    -   `Standard`

### Height

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The height of the creative asset.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the ad creative size type.
-   **Possible values**:

    -   `Digital Banner`
    -   `Digital Video`
    -   `Outdoor`
    -   `Print`
    -   `Radio`
    -   `TV`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad creative size type.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad creative size type. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RunTime

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The creative run time where applicable.

### StartX

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The x-axis coordinate for the start of the ad on the page

### StartY

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The y-axis coordinate for the start of the ad on the page

### UnitOfMeasure

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for defining the size of the creative asset.
-   **Possible values**:

    -   `Inches`
    -   `Minutes`
    -   `Pixels`
    -   `Seconds`
    -   `mm`

### Width

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The width of the creative asset.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdCreativeSizeTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdCreativeSizeTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdCreativeSizeTypeShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

