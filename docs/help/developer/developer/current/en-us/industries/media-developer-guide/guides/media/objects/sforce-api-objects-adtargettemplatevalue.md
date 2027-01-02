---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2106d6e08a56992b76a026d32eede84c998c25b689505dadc2e84f638492a291
title: AdTargetTemplateValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adtargettemplatevalue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adtargettemplatevalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc6ef407d9b39d397d1f264f38203c4cab3e188461207b6736478403ec42202e
products:
  - Media
---

# AdTargetTemplateValue

Represents a targeting value that's included in an ad target template. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdTargetCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad target category associated with the ad target template value. This field is a relationship field.
-   **Relationship Name**: AdTargetCategory
-   **Refers To**: AdTargetCategory

### AdTargetSegmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad target category segment associated with the ad target template value. This field is a relationship field.
-   **Relationship Name**: AdTargetSegment
-   **Refers To**: AdTargetCategorySegment

### AdTargetSegmentValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad target segment value associated with the ad target template value. This field is a relationship field.
-   **Relationship Name**: AdTargetSegmentValue
-   **Refers To**: AdTargetSegmentValue

### AdTargetTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad target template that the targeting value is a part of. This field is a relationship field.
-   **Relationship Name**: AdTargetTemplate
-   **Relationship Type**: Master-detail
-   **Refers To**: AdTargetTemplate (the master object)

### IsIncluded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a default target value is included (true) or not (false).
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
-   **Description**: The name of the ad target template value.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdTargetTemplateValueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdTargetTemplateValueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

