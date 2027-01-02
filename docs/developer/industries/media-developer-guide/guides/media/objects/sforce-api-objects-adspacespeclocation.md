---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9d577c1d861b74ff450f5ce5d1cea5fa58205a6a545c058445ef8cc3b353688
title: AdSpaceSpecLocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adspacespeclocation.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adspacespeclocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62a2ead2a72f7c8b1a0957f15b3809943f493330082652840134cf93374107a7
products:
  - Media
---

# AdSpaceSpecLocation

Represents the location associated with the ad space specification. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdSpaceSpecificationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the ad space specification associated with ad space spec location. This field is a relationship field.
-   **Relationship Name**: AdSpaceSpecification
-   **Refers To**: AdSpaceSpecification

### AverageDwellTime

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The average time customers spend at the associated location, such as an aisle or digital display.

### AverageWeeklyFootfallCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The average weekly foot traffic for the ad space specification at the associated location.

### AverageWeeklyImpressions

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The average number of weekly impressions for the ad space specification at the associated location.

### AverageWeeklyVehicleTraffic

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The estimated average number of vehicles passing the associated location, such as a specific billboard or media placement, during a 24-hour period or a 7-day week.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the location associated with ad space spec location. This field is a relationship field.
-   **Relationship Name**: Location
-   **Refers To**: Location

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad space spec location record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the ad space spec location record owner. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PriceAdjustmentType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of price adjustment for the ad space spec location.
-   **Default value**: `Percentage`
-   **Possible values**:

    -   `Amount`
    -   `Override`
    -   `Percentage`

### PriceAdjustmentValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value of the price adjustment for the ad space spec location.

### Rank

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rank of the ad space spec location.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdSpaceSpecLocationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdSpaceSpecLocationHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdSpaceSpecLocationShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

