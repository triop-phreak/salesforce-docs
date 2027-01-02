---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40d467504c6ac57d9725454392b2a339cfe8596cf6a75f095616cba7ca8e6c48
title: WorkTypeGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-worktypegroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktypegroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53b570b915a2bbcba3c2357cabd37efb1a58ae7a7c0e680d0b31013c105a05ac
products:
  - Salesforce Platform
---
# WorkTypeGroup

Represents a grouping of work types used to categorize types of appointments available in Lightning Scheduler, or to define scheduling limits in Field Service.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of this work type group.

### GroupType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The category of this work type group.
- **Possible values:**
  - **Capacity** — Capacity — A group of work types used to define a work capacity limit in Field Service.
  - **Default** — Default — A non-capacity group of work types used in Lightning Scheduler.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Indicates whether this work type group can be used for appointment scheduling or work capacity limits. A work type can belong to only one active work type group of type Capacity.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of this work type group.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkTypeGroupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkTypeGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [WorkTypeGroupOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkTypeGroupShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

