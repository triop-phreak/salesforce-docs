---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 734a81919c7eb0dd9ede9c9d592003a9869dc74597005818c3cc488ebe466a8a
title: AdSpaceSpecification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adspacespecification.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adspacespecification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9b26d0db4aa8e66f370bfbd07ca3ce5bfeab582a8467b04fff6d56e368f97d3
products:
  - Media
---

# AdSpaceSpecification

Represents a specific place or a group of places where an ad creative is served. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdPageLayoutTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad page layout type associated with the ad space specification. This field is a relationship field.
-   **Relationship Name**: AdPageLayoutType
-   **Refers To**: AdPageLayoutType

### AdServerAdSpaceIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The unique identifier of the ad space specification on the ad server.

### AdServerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad server associated with the ad space specification. This is a relationship field.
-   **Relationship Name**: AdServerId__r
-   **Relationship Type**: Lookup
-   **Refers To**: AdServer

### AdSpaceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of ad space the ad space specification is a part of.
-   **Possible values**:

    -   `1 Page Standard`
    -   `1/2 Page Horizontal`
    -   `2 Page Spread`
    -   `2/3 Page Vertical`
    -   `Billboard`
    -   `Full banner WF DFP`
    -   `Graphic Image`
    -   `Leaderboard`
    -   `Mid-Roll`
    -   `Post-Roll`
    -   `Pre-Roll`
    -   `Skyscraper`

### AudienceSizeRating

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The audience rating size of the ad space specification.

### BroadcastDays

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the days of the week when the related ad creative can be served.
-   **Possible values**:

    -   `Friday`
    -   `Monday`
    -   `Saturday`
    -   `Sunday`
    -   `Thursday`
    -   `Tuesday`
    -   `Wednesday`

### CreativeFormatType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the media format of the creative that's displayed on the ad space.
-   **Possible values**:

    -   `Display`
    -   `Video or audio`

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the end date and time for a scheduled program specification.

### EndTime

-   **Type**: time
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the end time for a scheduled program specification.

### EndWeekDay

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the day of the week on which the ad space specification ends.
-   **Possible values**:

    -   `Sunday`
    -   `Monday`
    -   `Tuesday`
    -   `Wednesday`
    -   `Thursday`
    -   `Friday`
    -   `Saturday`

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the ad space specification is active.
-   **Default value**: `false`

### IsLiveBroadcast

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a broadcast schedule is a Live Telecast or a Recorded Telecast.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MediaChannelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the media channel related to the ad space specification. This is a relationship field.
-   **Relationship Name**: MediaChannelId__r
-   **Relationship Type**: Lookup
-   **Refers To**: MediaChannel

### MediaContentTitleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the media content title related to the ad space specification. This is a relationship field.
-   **Relationship Name**: MediaContentTitleId__r
-   **Relationship Type**: Lookup
-   **Refers To**: MediaContentTitle

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad space specification.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad space specification. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Page

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of page on which the related ad creative is displayed.
-   **Possible values**:

    -   `Back cover`
    -   `Front cover`
    -   `Page 3`

### Position

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the position of the related ad creative on the page.
-   **Possible values**:

    -   `Above the fold`
    -   `Bottom right`
    -   `Top left`

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product associated with the ad space specification. This is a relationship field.
-   **Relationship Name**: Product2Id__r
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProgramRunType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the schedule type of the ad space specification.
-   **Possible values**:

    -   `Premiere`
    -   `Regular`
    -   `Repeat`

### PublisherDayPart

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the day time type for the publisher.
-   **Possible values**:

    -   `Non Prime Time`
    -   `Prime Time`

### Section

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the section where the related ad creative is placed.
-   **Possible values**:

    -   `Entertainment`
    -   `Politics`
    -   `Sports`

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the start date and time for a scheduled program specification.

### StartTime

-   **Type**: time
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the start time for a scheduled program specification.

### StartWeekDay

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the day of the week on which the ad space specification begins.
-   **Possible values**:

    -   `Sunday`
    -   `Monday`
    -   `Tuesday`
    -   `Wednesday`
    -   `Thursday`
    -   `Friday`
    -   `Saturday`

### SubSection

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the subsection where the related ad creative is displayed.
-   **Possible values**:

    -   `Art`
    -   `Cricket`
    -   `Football`
    -   `India`
    -   `Movies`
    -   `Theatre`
    -   `World`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies the type for ad space specification.
-   **Possible values**:

    -   `Ad Space`
    -   `Ad Space Group`
    -   `Scheduled Program`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdSpaceSpecificationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdSpaceSpecificationHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdSpaceSpecificationShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

