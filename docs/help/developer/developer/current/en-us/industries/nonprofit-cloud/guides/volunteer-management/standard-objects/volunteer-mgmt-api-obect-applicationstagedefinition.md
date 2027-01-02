---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fb0c23f6e6a26e7454a5274d9926ba256b6acd75e1397c8171305a8b05ab8ee
title: ApplicationStageDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/volunteer-management/standard-objects/volunteer-mgmt-api-obect-applicationstagedefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/volunteer-mgmt-api-obect-applicationstagedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45a4c91ec75ece0d0b07e67c82cbb6a03ea82a4e23d4c5511a3f6bb61d4c80be
products:
  - Nonprofit
---

# ApplicationStageDefinition

Represents a stage of an application. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the VolunteerManagementPsl permission set license is enabled and the Manage Volunteer Data permission is assigned to users.

## Fields

### EditTypeAppRenderMethodId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Add an Omniscript or Flexcard for an editable form or application.

  This field is a relationship field.

- **Relationship Name**: EditTypeAppRenderMethod
- **Refers To**: ApplicationRenderMethod

### Type

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Select a type of application stage definition.
- **Possible values**:

  - `FormFramework`

### ViewTypeAppRenderMethodId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Add an Omniscript or Flexcard for a read-only form or application.

  This field is a relationship field.

- **Relationship Name**: ViewTypeAppRenderMethod
- **Refers To**: ApplicationRenderMethod

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as JopPositionAssignment.

- [ApplicationStageDefinitionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ApplicationStageDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationStageDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationStageDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ApplicationStageDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
