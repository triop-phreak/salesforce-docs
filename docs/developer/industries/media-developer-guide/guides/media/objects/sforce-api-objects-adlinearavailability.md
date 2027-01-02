---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3b1663709e0a2ebc6a8d3bb830a0759b814f4574623d098246a5bb625691a71
title: AdLinearAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adlinearavailability.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adlinearavailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e74757a7df3aeebd0a39fead83177534e8863b9731fcd0b8fbdfb85bd3b4609
products:
  - Media
---

# AdLinearAvailability

Represents the daily, weekly, or monthly view of offered, available, booked, and forecasted units for the Linear media type calendar view. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Media Cloud license is enabled.

## Fields

### AdAvailabilityDimensionsId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Ad Availability Dimension that's associated with the linear availability. This field is a relationship field.
-   **Relationship Name**: AdAvailabilityDimensions
-   **Relationship Type**: Lookup
-   **Refers To**: AdAvailabilityDimensions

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

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The creative size of the linear advertisement slot.

### FromDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the availability of the linear advertisement slot.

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
-   **Description**: The name of ad linear availability.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who created the relationship record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ProgramRunType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program during which the advertisement is scheduled to run.
-   **Possible values**:

    -   `Premiere`
    -   `Regular`
    -   `Repeat`

### PublisherDayPart

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The daypart schedule to run the advertising campaign.
-   **Possible values**:

    -   `Non-Prime Time`
    -   `Prime Time`

### SponsorshipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The sponsorship type for the linear advertisement slot.
-   **Possible values**:

    -   `Co Presented By`
    -   `Presented By`
    -   `Sponsored By`

### ToDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the availability of the linear advertisement slot.

### Units

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total number of units assigned for the linear advertisement slot.

### UnitsStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit type for the linear advertisement slot.
-   **Possible values**:

    -   `Available`
    -   `Booked`
    -   `Offered`
    -   `Total`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdLinearAvailabilityFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdLinearAvailabilityHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdLinearAvailabilityShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

