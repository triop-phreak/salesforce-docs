---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ff39cc54d80b843540537094b20f1b2c3bdc75480e5ceb1cc616fea50f258a6
title: AdQuoteLineAdSpcSpecLoc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adquotelineadspcspecloc.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adquotelineadspcspecloc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ffd30b0c62266191323da2c79b881a470fe676bfee14ac851f4e6b01cc20095
products:
  - Media
---

# AdQuoteLineAdSpcSpecLoc

Represents the ad space specification location associated with an ad quote line. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdQuoteLineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad quote line associated with the ad quote line ad space spec location. This field is a relationship field.
-   **Relationship Name**: AdQuoteLine
-   **Relationship Type**: Master-detail
-   **Refers To**: AdQuoteLine (the master object)

### AdSpaceSpecLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the ad space spec location associated with the ad quote line ad space spec location. This field is a relationship field.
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
-   **Description**: The name of the ad quote line ad space spec location record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdQuoteLineAdSpcSpecLocFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdQuoteLineAdSpcSpecLocHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

