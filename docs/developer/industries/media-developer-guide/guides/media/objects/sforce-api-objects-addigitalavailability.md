---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9147cec63be29c4735cc8e8c700fd77a11ff9b8f2c8f777683b266a52c2e77c2
title: AdDigitalAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-addigitalavailability.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-addigitalavailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d221747736371435373998d6ea6dcc233654ef36437ce757ca630a5511003ed
products:
  - Media
---

# AdDigitalAvailability

Represents the daily, weekly, or monthly view of offered, available, booked, and forecasted units for the Digital media type calendar view. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Media Cloud license is enabled.

## Fields

### AdAvailabilityDimensionsId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Ad Availability Dimension that's associated with the digital availability. This field is a relationship field.
-   **Relationship Name**: AdAvailabilityDimensions
-   **Relationship Type**: Lookup
-   **Refers To**: AdAvailabilityDimensions

### AdPlacementPriorityType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of priority assigned to a digital advertisement slot.
-   **Possible values**:

    -   `Sponsorship`
    -   `Standard`

### CalendarPeriodType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The period that used to filter the unit count for a selected unit type.
-   **Possible values**:

    -   `Continuous`
    -   `Daily`
    -   `Monthly`
    -   `Weekly`

### CreativeSize

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The creative size of the digital advertisement slot.

### FromDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the availability of the digital advertisement slot.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of ad digital availability.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who created the relationship record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ToDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the availability of the digital advertisement slot.

### Units

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total number of units assigned for the digital advertisement slot.

### UnitsStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit type for the digital advertisement slot.
-   **Possible values**:

    -   `Available`
    -   `Booked`
    -   `Offered`
    -   `Total`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdDigitalAvailabilityFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdDigitalAvailabilityHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdDigitalAvailabilityShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

