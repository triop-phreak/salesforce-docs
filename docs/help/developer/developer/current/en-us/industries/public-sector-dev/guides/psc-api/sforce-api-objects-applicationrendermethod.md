---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d5438bae936eaa3221493e3fe2f53528542363d7f12f9733e95e1a7484cba5a
title: ApplicationRenderMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-applicationrendermethod.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-applicationrendermethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c8f867a0eb74f279a8e08c8817391738014225177a46502cda3495972f78b18
products:
  - Public Sector
---

# ApplicationRenderMethod

Represents how a part of an application can be rendered. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Applications system permission is assigned to users.

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the application render method.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### MethodName

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the render method associated with the application.

### MethodRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record ID of the method that's associated with the application render method.

    This field is a polymorphic relationship field.

-   **Relationship Name**: MethodRecord
-   **Relationship Type**: Lookup
-   **Refers To**: OmniProcess, OmniUiCard

### MethodType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of method that's used to render components in the application.
-   **Possible values**:

    -   `FlexCard`
    -   `Flow`
    -   `OmniScript`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the application render method.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who owns the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the application render method.

    The default is `Grantmaking`.


## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationRenderMethodFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ApplicationRenderMethodHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [ApplicationRenderMethodShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

    - : Sharing is available for the object.

