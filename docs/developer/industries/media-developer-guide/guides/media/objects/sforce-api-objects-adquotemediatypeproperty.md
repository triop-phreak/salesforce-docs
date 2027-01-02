---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aef427af9f9141a384f50567704725ab1f3c78fc6caa4a2181ba0c3dc278c36
title: AdQuoteMediaTypeProperty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adquotemediatypeproperty.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adquotemediatypeproperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a060df512f1d07b768a2c45c9b99c018b6025c2eb18cda7a6f23d75e94bf6e2c
products:
  - Media
---

# AdQuoteMediaTypeProperty

Each row represents the information associated with the media type for an ad quote. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Linear Media Planning is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

## Fields

### AdQuoteId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad quote record associated with the ad quote media type property. This field is a relationship field.
-   **Relationship Name**: AdQuote
-   **Relationship Type**: Master-detail
-   **Refers To**: AdQuote (the master object)

### AllocatedBudget

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The allocated budget for the media type in the ad quote.

### CalendarFrequency

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the granularity at which the allocations are expected.
-   **Default value**: `Daily`
-   **Possible values**:

    -   `Daily`
    -   `Weekly`

### CalendarType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of calendar selected for a media type in an ad quote.
-   **Possible values**:

    -   `Broadcast`
    -   `Gregorian`

### IsPrimaryDemoGuaranteed

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the publisher guarantees delivery for the audience associated with the Primary Demo Code (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The media type associated with the ad quote.
-   **Possible values**:

    -   `Digital`
    -   `Linear TV`
    -   `Local TV`
    -   `National TV`
    -   `TV`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**:

### PrimaryDemographicCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the primary demographic code associated with the ad quote. This field is a relationship field.
-   **Relationship Name**: PrimaryDemographicCode
-   **Refers To**: AdDemographicCode

### SecondaryDemographicCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the secondary demographic code associated with the ad quote. This field is a relationship field.
-   **Relationship Name**: SecondaryDemographicCode
-   **Refers To**: AdDemographicCode

### TaskStatus

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the task that was run for a media type in the ad quote associated with the ad quote media type property.
-   **Default value**: `Successful`
-   **Possible values**:

    -   `Failed`
    -   `In_Progress`—In Progress
    -   `Spot_Generation_In_Progress`—Spot Generation In Progress
    -   `Successful`

### TaskType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of task that was run for a media type in the ad quote associated with the ad quote media type property.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdQuoteMediaTypePropertyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdQuoteMediaTypePropertyHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

