---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b18d3c94fc261c1ff5bdbd341a7aabf5edddb053e6ab9ef28428319a733952d
title: AdQuoteLineCreativeSizeType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adquotelinecreativesizetype.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adquotelinecreativesizetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f380bf272b827340cc97399afcdbc6e6eab06c2fc5a57392bcf152066cd63af
products:
  - Media
---

# AdQuoteLineCreativeSizeType

Represents a junction between ad quote line and an ad creative size, including information about companion creative sizes for each ad creative size and the number of times each parent creative must be served. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdQuoteLineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of ad quote line associated with the ad quote line creative size type. This field is a relationship field.
-   **Relationship Name**: AdQuoteLine
-   **Relationship Type**: Lookup
-   **Refers To**: AdQuoteLine

### AdSpaceCreativeSizeTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The ID of ad space creative size type associated with the ad quote line creative size type. This field is a relationship field.
-   **Relationship Name**: AdSpaceCreativeSizeType
-   **Relationship Type**: Lookup
-   **Refers To**: AdSpaceCreativeSizeType

### CreativeTargetingName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name that's assigned to a set of creative targeting selections in the ad quote line item.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MediaOrientation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the expected orientation of the creative size.
-   **Possible values**:

    -   `Landscape`
    -   `Portrait`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Required. The name of the ad quote line creative size type.

### PrimaryCreativeSizeTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The ID of the primary creative size type associated with the ad quote line creative size type. This field is a relationship field.
-   **Relationship Name**: PrimaryCreativeSizeType
-   **Refers To**: AdCreativeSizeType

### Total

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The expected count of each of the parent creative sizes specified for the placement. The default count for each parent creative size in the placement is 1, but users can modify it.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdQuoteLineCreativeSizeTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdQuoteLineCreativeSizeTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

