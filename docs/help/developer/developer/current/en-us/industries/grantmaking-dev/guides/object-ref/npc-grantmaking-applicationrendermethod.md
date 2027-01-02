---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a478e1c62dc78d4e82d7b0e870aee3354e9b2a0d008b77cb78672b86ba8a321d
title: ApplicationRenderMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/npc-grantmaking-applicationrendermethod.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-applicationrendermethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d00382ae798df70f6156aef66142a90f5195ede835b5ab02046b6b802f1fbbb
products:
  - Nonprofit
---

# ApplicationRenderMethod

Represents how a part of an application can be rendered. This object is available in Grantmaking API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Applications system permission is assigned to users.

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the application render method.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### MethodName

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The name of the render method associated with the application.

### MethodRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The record ID of the method that's associated with the application render method.

  This field is a polymorphic relationship field.

- **Relationship Name**: MethodRecord
- **Relationship Type**: Lookup
- **Refers To**: OmniProcess, OmniUiCard

### MethodType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of method that's used to render components in the application.
- **Possible values**:

  - `FlexCard`
  - `Flow`
  - `OmniScript`

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the application render method.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the usage type of the application render method.

  The default is `FormFramework`.

- **Possible values**:

  - `FormFramework` This value is available from API version 63.0 and later.
  - `Grantmaking`
  - `Program` This value is available from API version 65.0 and later.
  - `Volunteer` This value is available from API version 65.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationRenderMethodFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationRenderMethodHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationRenderMethodShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
