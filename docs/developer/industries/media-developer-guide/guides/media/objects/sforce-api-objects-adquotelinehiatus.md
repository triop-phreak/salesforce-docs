---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 585c531dcab9b718a50a5f11e0c4b5e2133f147ddcacfd423874e91f33f94957
title: AdQuoteLineHiatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adquotelinehiatus.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adquotelinehiatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40bc2e1eeb415ea25c549499b7e803ec28418a70c3f27f41b114b6591f395bee
products:
  - Media
---

# AdQuoteLineHiatus

Represents the hiatus period details of a media placement. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdQuoteLineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Ad quote line that’s associated with the hiatus. This field is a relationship field.
-   **Relationship Name**: AdQuoteLine
-   **Relationship Type**: Lookup
-   **Refers To**: AdQuoteLine

### Days

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Day in the week when the quote line hiatus is in effect.
-   **Possible values**:

    -   `Sunday`
    -   `Monday`
    -   `Tuesday`
    -   `Wednesday`
    -   `Thursday`
    -   `Friday`
    -   `Saturday`

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: End date of the ad hiatus interval.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the record.

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Start date of the ad hiatus interval.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of quote line hiatus.
-   **Possible values**:

    -   `Days`
    -   `Interval`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdQuoteLineHiatusFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdQuoteLineHiatusHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

