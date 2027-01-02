---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1747420ce663fa7dc820dae983111a8717dd41fb678e7698699fad434b385b4
title: DevopsProject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsproject.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsproject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7104d3055777ae17d33cd5ab8120e8284fcc00368ce61bd157cbcd4b931a93b
products:
  - Salesforce Platform
---

# DevopsProject

Represents a Lifecycle Center project. A project is the primary workspace where teams collaborate to manage changes for an app or customization. This object is the parent for all other Lifecycle Center objects, including pipelines, environments, and work items.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A text description of the project's purpose or scope. Lifecycle Center uses this field only to display the description in the UI.

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the project is currently active.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Lifecycle Center project.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsProjectFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsProjectHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DevopsProjectShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

