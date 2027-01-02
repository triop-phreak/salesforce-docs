---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fbde13c6a3d82b40b4b937c429a5b1687f3aa030e44046de3ed82377cf327cc
title: IdeaReputationLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-ideareputationlevel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ideareputationlevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 859258a9cf991923b785169b1fbd15ad011f0c1fa9c79bbe87aaa21c03b440df
products:
  - Salesforce Platform
---
# IdeaReputationLevel

Represents a reputation level within an Ideas zone or internal organization and is used by the system to calculate reputation. You can create up to 25 levels per zone or internal organization.

## Version

Introduced in API version 28.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ContextId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the zone or internal organization.
- **Relationship name:** Context
- **Relationship type:** polymorphic
- **Refers to:** Community, [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Name of the reputation level. The name must be unique within the zone or internal organization. Maximum size is 50 characters.

### Threshold

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Minimum number of points for this level. The threshold must be unique within the zone or internal organization and must be greater than or equal to zero.

## Usage

Use to create or edit reputation levels for an Ideas zone or internal organization.

