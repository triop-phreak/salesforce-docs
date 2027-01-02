---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c287a5ddff92a8b353d3ea25fc861cd888ba5c39095fc8b4008c765bae54a357
title: LiveChatObjectAccessConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-livechatobjectaccessconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatobjectaccessconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aa60219e2f68a5cd74017acbda9e658414faa4d948ace3d89418589f87a0322
products:
  - Salesforce Platform
---
# LiveChatObjectAccessConfig

Represents the action you can perform on a specified object by the Chat API.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, enable Chat. To see the list of objects you can find or create in the UI using this API, enable the "Turns on findOrCreate in chat API" permission. You can find this permission in the Chat Settings page of the Setup UI.

## Fields

### AccessType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The API action you can perform on the object specified in `SobjectType`.
- **Possible values:**
  - **Create** — Create
  - **Find** — Find

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the associated LiveChatObjectAccessDefinition record.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** masterdetail
- **Refers to:** [LiveChatObjectAccessDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatobjectaccessdefinition.html)

### SobjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The object that the action specified by `AccessType` applies to.

Possible values are all standard and custom objects. Custom objects are available as picklist values in API version 55.0 and later.

