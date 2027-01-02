---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b538f12ed7063866d57ca6f2e52b2647386c2c488a9fe4fb232a4c75ad517f2
title: AdAvailableTargetSegmentValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adavailabletargetsegmentvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adavailabletargetsegmentvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8941a6b1ac201551c3377960c32c0542bba48f1953b0ad45a4ce29a45e711565
products:
  - Media
---

# AdAvailableTargetSegmentValue

Represents a junction between ad available target segment and ad target segment value. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdAvailableTargetSegmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad available target segment associated with the ad available target segment value. This field is a relationship field.
-   **Relationship Name**: AdAvailableTargetSegment
-   **Refers To**: AdAvailableTargetSegment

### AdTargetSegmentValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the ad available target segment associated with the ad available target segment value. This field is a relationship field.
-   **Relationship Name**: AdTargetSegmentValue
-   **Refers To**: AdTargetSegmentValue

### IsIncluded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. Indicates whether the ad target segment value is included in the ad campaign (true) or not (false).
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
-   **Description**: The name of the ad available target segment value.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad available target segment value. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdAvailableTargetSegmentValueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdAvailableTargetSegmentValueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdAvailableTargetSegmentValueShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

