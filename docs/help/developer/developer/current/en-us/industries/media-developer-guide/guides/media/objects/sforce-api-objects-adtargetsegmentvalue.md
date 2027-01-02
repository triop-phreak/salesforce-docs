---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6006701d90592c75e14c2edcdda8148c01b43180c633f6ebf41d8a9a02716c01
title: AdTargetSegmentValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adtargetsegmentvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adtargetsegmentvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f69b02ed057bbda8826446a624c7bf645ba4dfdcff3697da680ea3ed6a9e44f
products:
  - Media
---

# AdTargetSegmentValue

Represents a targeting value of an ad target category segment. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DependantSegmentValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad target segment value that the current ad target segment value is dependent on. This field is a relationship field.
-   **Relationship Name**: DependantSegmentValue
-   **Refers To**: AdTargetSegmentValue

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad target segment value.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad target segment value. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ServerIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The unique identifier of the ad target segment value on the ad server.

### TargetCategorySegmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad target category segment associated with the ad target segment value. This field is a relationship field.
-   **Relationship Name**: TargetCategorySegment
-   **Refers To**: AdTargetCategorySegment

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdTargetSegmentValueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdTargetSegmentValueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdTargetSegmentValueShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

