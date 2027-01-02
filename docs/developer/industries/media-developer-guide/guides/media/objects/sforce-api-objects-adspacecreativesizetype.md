---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fd345913ed52acb4a9d97b2fc0d3225a9400b36d3b843f8963a9414f91decc2
title: AdSpaceCreativeSizeType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adspacecreativesizetype.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adspacecreativesizetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 595e3a7d58b7a4d7a573d1d78b3d2196e95db47af4b08c21819e2efb38cdbef8
products:
  - Media
---

# AdSpaceCreativeSizeType

Represents an ad space creative size type the decides the compatibility of an ad space specification with an ad creative size type. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdCreativeSizeTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad creative size type associated with the ad space creative size type. This is a relationship field.
-   **Relationship Name**: AdCreativeSizeTypeId__r
-   **Relationship Type**: Lookup
-   **Refers To**: AdCreativeSizeType

### AdSpaceSpecificationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad space specification associated with the ad space creative size type. This is a relationship field.
-   **Relationship Name**: AdSpaceSpecificationId__r
-   **Relationship Type**: Master-detail
-   **Refers To**: AdSpaceSpecification (the master object)

### AppearanceOrder

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies the apprearance order of the creative in the associated ad space specification.

### AppearanceParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the parent ad creative size type associated with the ad space creative size type. This field is a relationship field.
-   **Relationship Name**: AppearanceParent
-   **Refers To**: AdCreativeSizeType

### IsAutoSelectCompanion

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the creative size is the default size for companion creatives served on the ad space
-   **Default value**: `false`

### IsDefault

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the creative size is the default one for the ad space.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad space creative size type.

### PriceAdjustmentType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of price adjustment for the ad space creative size type.
-   **Default value**: `Percentage`
-   **Possible values**:

    -   `Amount`
    -   `Percentage`
    -   `Price_Override`—Price Override

### PriceAdjustmentValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the value of the price adjustment for the ad space creative size type.

### Rank

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rank of the ad space creative size type.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdSpaceCreativeSizeTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdSpaceCreativeSizeTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

