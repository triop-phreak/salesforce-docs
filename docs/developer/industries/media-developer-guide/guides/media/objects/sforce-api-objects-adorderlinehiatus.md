---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 178662d1e296807ade8630a2bf91880696d58a06b88025f2395a6882d6af5196
title: AdOrderLineHiatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adorderlinehiatus.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adorderlinehiatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4f8994db0a1959557f96a084d10f2aec255a82fafddc7fd984cf75782ad7709
products:
  - Media
---

# AdOrderLineHiatus

Represents the hiatus details of the media placement in a order line. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdOrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Ad order line item that’s associated with the hiatus. This field is a relationship field.
-   **Relationship Name**: AdOrderItem
-   **Relationship Type**: Lookup
-   **Refers To**: AdOrderItem

### Days

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Days in the week when the hiatus is in effect.
-   **Possible values**:

    -   `Friday`
    -   `Monday`
    -   `Saturday`
    -   `Sunday`
    -   `Thursday`
    -   `Tuesday`
    -   `Wednesday`

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: End date of the ad hiatus interval.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp when the current user last viewed this record or list view. If this value is null, it’s possible that the user only accessed this record or list view (LastReferencedDate), but not viewed it.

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
-   **Description**: Type of order line hiatus.
-   **Possible values**:

    -   `Days`
    -   `Interval`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdOrderLineHiatusFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdOrderLineHiatusHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

