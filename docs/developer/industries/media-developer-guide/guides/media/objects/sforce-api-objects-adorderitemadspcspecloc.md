---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7df9066506463584fea7b1ec821d95232599e85a1f8107aea6ccf85b51d6d603
title: AdOrderItemAdSpcSpecLoc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adorderitemadspcspecloc.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adorderitemadspcspecloc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 511d8f70b003423f8d4864b937759661dce9f4af121be96a6cf34c56e49fc9c6
products:
  - Media
---

# AdOrderItemAdSpcSpecLoc

Represents the association between an ad order item and an ad space spec location. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdOrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad order item associated with the ad order item ad space spec location. This field is a relationship field.
-   **Relationship Name**: AdOrderItem
-   **Relationship Type**: Master-detail
-   **Refers To**: AdOrderItem (the master object)

### AdSpaceSpecLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the of ad space spec location associated with the ad order item ad space spec location. This field is a relationship field.
-   **Relationship Name**: AdSpaceSpecLocation
-   **Refers To**: AdSpaceSpecLocation

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the ad order item ad space spec location record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdOrderItemAdSpcSpecLocFeed](https://https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdOrderItemAdSpcSpecLocHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

