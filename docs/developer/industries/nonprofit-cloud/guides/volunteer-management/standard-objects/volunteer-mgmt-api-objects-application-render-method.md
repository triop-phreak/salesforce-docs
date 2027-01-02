---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8eb236d5a431ba6e0cbca8049b8b02c80306f4a849ca021ce968922ae47b53db
title: ApplicationRenderMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/volunteer-management/standard-objects/volunteer-mgmt-api-objects-application-render-method.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/volunteer-mgmt-api-objects-application-render-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a1bc9ee2be98e409561832ba94019709f2d31bf650a4b84b072b1b1a8a81b8f
products:
  - Nonprofit
---

# ApplicationRenderMethod

Represents how a part of an application can be rendered. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the VolunteerManagementPsl permission set license is enabled and the Manage Volunteer Data permission is assigned to users.

## Fields

### MethodType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Adding a new attribute to relate Flow metadata in the MethodName field.
- **Possible values**:

  - `FlexCard`
  - `Flow`
  - `OmniScript`

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Adding a new attribute to relate Flow metadata in the MethodName field.
- **Possible values**:

  - `FormFramework`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationRenderMethodChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ApplicationRenderMethodFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationRenderMethodHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationRenderMethodOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ApplicationRenderMethodShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
