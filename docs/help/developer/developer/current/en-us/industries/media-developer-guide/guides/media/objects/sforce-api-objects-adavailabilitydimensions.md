---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a25f79f3c3d142ad7bb0e37f8150192f216f54d6aaeca960a09b00836e0edbd
title: AdAvailabilityDimensions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adavailabilitydimensions.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adavailabilitydimensions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a940a6a9ccee0646e7171d2f6854c4456744a46dab9b83d6bd1f719c560770e
products:
  - Media
---

# AdAvailabilityDimensions

Represents references to specific records with common filterable fields between media types. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Media Cloud license is enabled.

## Fields

### AdOrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The advertising order item that's associated with the advertisement slot sale. This field is a relationship field.
-   **Relationship Name**: AdOrderItem
-   **Relationship Type**: Lookup
-   **Refers To**: AdOrderItem

### AdQuoteLineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The advertising quote line that's associated with the advertisement slot sale. This field is a relationship field.
-   **Relationship Name**: AdQuoteLine
-   **Relationship Type**: Lookup
-   **Refers To**: AdQuoteLine

### AdServer

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the advertising server that's used to retrieve the dimension details.

### AdSpaceSpecificationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The advertising space specification that's associated with the advertising slot sale. This field is a relationship field.
-   **Relationship Name**: AdSpaceSpecification
-   **Relationship Type**: Lookup
-   **Refers To**: AdSpaceSpecification

### DealType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of deal to sell advertising slot units.
-   **Possible values**:

    -   `Direct-sales`
    -   `Preferred (Non-Guaranteed)`
    -   `Programmatic Guaranteed`

### DeliveredUnits

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of slots that were delivered in a specified period.

### JobId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Ad Availability Job that's associated with the dimension. This field is a relationship field.
-   **Relationship Name**: Job
-   **Relationship Type**: Lookup
-   **Refers To**: AdAvailabilityJob

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### MediaChannelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The media channel that's associated with the advertising slot sale. This field is a relationship field.
-   **Relationship Name**: MediaChannel
-   **Relationship Type**: Lookup
-   **Refers To**: MediaChannel

### MediaContentTitleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The media content title that's associated with advertising slot sale. This field is a relationship field.
-   **Relationship Name**: MediaContentTitle
-   **Relationship Type**: Lookup
-   **Refers To**: MediaContentTitle

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of media plan that's used to run the advertisements.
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
-   **Description**: The name of ad availability dimensions.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who created the relationship record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PricingModel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the pricing model for the media plan.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product that's associated with the advertisement sale. This field is a relationship field.
-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdAvailabilityDimensionsFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdAvailabilityDimensionsHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdAvailabilityDimensionsShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

