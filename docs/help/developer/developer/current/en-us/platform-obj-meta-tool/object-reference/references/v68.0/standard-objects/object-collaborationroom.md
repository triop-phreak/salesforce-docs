---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f7e8a0bd0aa13c8fd63ba992c83ead588c7bcce8d76ffb3d6d91e8bb774c377
title: CollaborationRoom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-collaborationroom.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationroom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ce21edbba01d39516cb6e84c4268a94d5f6b33c546cc16d1942502ec8785abf
products:
  - Salesforce Platform
---
# CollaborationRoom

Represents a collaboration room, which links Salesforce to a Slack channel used by applications with specific use cases, such as swarming or reporting.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, enable the Slack Terms of Service and one of:

- Sales Cloud for Slack App
- Service Cloud for Slack App
- CRM Analytics for Slack App
- Industries Cloud for Slack App
- Health Cloud for Slack App

## Fields

### IsArchived

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 54.0
- **Description:** Indicates whether the collaboration room is archived (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### IsAutoJoin

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Indicates whether new users automatically join the collaboration room. Used for Sales Cloud for Slack App.

The default value is `false`.
- **Default value:** false

### IsExternal

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 56.0
- **Description:** Indicates whether external users are members of the Slack channel (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of collaboration room.

### PlatformKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the Slack channel.

### TeamKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the Slack workspace.

