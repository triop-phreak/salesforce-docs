---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c162257b998b324de66e1372f3825a3107ea034fe2b5b2984ba2c20b96f8389f
title: AdQuoteLineTargetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adquotelinetargetvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adquotelinetargetvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87f3f2fa65db877ed2ddde37e38f8b6139c0aa0d9ec09f0c9ea46125f3e84ae6
products:
  - Media
---

# AdQuoteLineTargetValue

Represents the target values that are part of the targeting criteria of the ad order line. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdQuoteId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad quote associated with the ad quote line target value. This field is a relationship field.
-   **Relationship Name**: AdQuote
-   **Refers To**: AdQuote

### AdQuoteLineCreativeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad quote line creative associated with the ad quote line target value. This field is a relationship field.
-   **Relationship Name**: AdQuoteLineCreative
-   **Refers To**: AdQuoteLineCreativeSizeType

### AdQuoteLineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad quote line associated with the ad quote line target value. This field is a relationship field.
-   **Relationship Name**: AdQuoteLine
-   **Refers To**: AdQuoteLine

### AdTargetCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad target category that contains the selected ad target category value. This field is a relationship field.
-   **Relationship Name**: AdTargetCategory
-   **Refers To**: AdTargetCategory

### IsEditable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. Indicates whether the ad quote line target value can be edited during run time.

### IsIncluded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. Indicates whether an ad quote line target value is included in ad order (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the ad quote line target value.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad quote line target value. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### TargetCategorySegmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad target category segment associated with the ad quote line target value. This field is a relationship field.
-   **Relationship Name**: TargetCategorySegment
-   **Refers To**: AdTargetCategorySegment

### TargetCategorySegmentValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad target segment value associated with the ad quote line target value. This field is a relationship field.
-   **Relationship Name**: TargetCategorySegmentValue
-   **Refers To**: AdTargetSegmentValue

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdQuoteLineTargetValueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdQuoteLineTargetValueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdQuoteLineTargetValueShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

