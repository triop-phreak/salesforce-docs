---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d835d06e371b4b592e66c4ed85acbb55631ef7cf840ceac07c874080a3052d41
title: AdSpaceGroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adspacegroupmember.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adspacegroupmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd4ad1023f83f3963da7608164319026442f5f15d9a15d80eb28770b4fd900d7
products:
  - Media
---

# AdSpaceGroupMember

Represents the junction between an ad space specification and an ad space group. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdSpaceGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the group type ad space specificaton that the ad space specification group member is a part of. This is a relationship field.
-   **Relationship Name**: AdSpaceGroupId__r
-   **Relationship Type**: Master-detail
-   **Refers To**: AdSpaceSpecification (the master object)

### AdSpaceGroupMemberNameId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID the ad space specification that's part of the related ad space group. This field is a relationship field.
-   **Relationship Name**: AdSpaceGroupMemberName
-   **Refers To**: AdSpaceSpecification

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
-   **Description**: The name of the ad space group member.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdSpaceGroupMemberFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdSpaceGroupMemberHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdSpaceGroupMemberShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

