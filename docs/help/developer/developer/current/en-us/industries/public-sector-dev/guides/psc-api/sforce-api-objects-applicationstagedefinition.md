---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95ff7e3daf64aa6140fa5341e897b98da0b320832d2ebd2ae145336dc702d771
title: ApplicationStageDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-applicationstagedefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-applicationstagedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 891bff4eb4b2469fa2756dde21ee9bc97c29865e23666f3502179b05065fd822
products:
  - Public Sector
---

# ApplicationStageDefinition

Represents a stage of an application. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Applications system permission is assigned to users.

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the application stage definition.

### EditTypeAppRenderMethodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The render method for an editable form or application that's associated with this application stage definition.

    This field is a relationship field.

-   **Relationship Name**: EditTypeAppRenderMethod
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationRenderMethod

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
-   **Description**: The name of the application stage definition.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who owns the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the application stage definition.
-   **Possible values**:

    -   `Grantmaking`

### ViewTypeAppRenderMethodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The render method for a read-only form or application that's associated with this application stage definition.

    This field is a relationship field.

-   **Relationship Name**: ViewTypeAppRenderMethod
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationRenderMethod

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationStageDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ApplicationStageDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [ApplicationStageDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

    - : Sharing is available for the object.

