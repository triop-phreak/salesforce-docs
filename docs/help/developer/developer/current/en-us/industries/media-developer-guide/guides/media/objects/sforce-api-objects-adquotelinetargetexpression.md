---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4b6c982d190956642fd301b837eba8149af17bce02cc68b6d8fef0bff838e76
title: AdQuoteLineTargetExpression
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adquotelinetargetexpression.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adquotelinetargetexpression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 282985f3bedee222b0082cc130500459ebb87cf31901a8976efd3960e1a538ff
products:
  - Media
---

# AdQuoteLineTargetExpression

Represents the expression that decides the targeting criteria for an ad quote line. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdQuoteLineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad quote line associated with the ad quote line target expression. This field is a relationship field.
-   **Relationship Name**: AdQuoteLine
-   **Refers To**: AdQuoteLine

### Expression

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: Required. The logical expression used in the ad quote line target expression.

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
-   **Description**: The name of the ad quote line target expression.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad quote line target expression. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### TargetCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad target category associated with the ad quote line target expression. This field is a relationship field.
-   **Relationship Name**: TargetCategory
-   **Refers To**: AdTargetCategory

### TargetCategorySegmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad target category segment associated with the ad quote line target expression. This field is a relationship field.
-   **Relationship Name**: TargetCategorySegment
-   **Refers To**: AdTargetCategorySegment

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdQuoteLineTargetExpressionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdQuoteLineTargetExpressionHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdQuoteLineTargetExpressionShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

