---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3b3b64697b943544fdcaf5005cc4277b65c899699f9b2115816306015e9de9d
title: AdServerUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adserveruser.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adserveruser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7283e4da64dcfb33a1fe328262516e2f85cf7bdd7eef61aea6470664f708a889
products:
  - Media
---

# AdServerUser

Represents a junction between a user and an ad server. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdServerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Captures the ad server to which the user is mapped. This is a relationship field.
-   **Relationship Name**: AdServerId__r
-   **Relationship Type**: Lookup
-   **Refers To**: AdServer

### AdServerUserIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Captures the publisher's Contact and User Id sent during Order creation. This is equivalent of TraffickerId in GAM.

### AdServerUserProperties

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The custom properties of the ad server user.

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
-   **Description**: The name of the ad server user.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the ad server user. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Specifies the user persona as per the ad server definition.

### UserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the user for which the ad server mapping is created. This is a relationship field.
-   **Relationship Name**: UserId__r
-   **Relationship Type**: Lookup
-   **Refers To**: User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdServerUserFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdServerUserHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdServerUserShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

