---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c62701c93643fdec657bbeebdab958c8fc3d3c11338f1e9fd8ea7de25ff2581b
title: DashboardTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-dashboardtag.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dashboardtag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61c353424602698191bdaff88b8d5f3a3ec090c411934fa04f2240f62f5d9276
products:
  - Salesforce Platform
---

# DashboardTag

Associates a word or short phrase with a Dashboard.

## Version

Introduced in API version 20.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### ItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the tagged item.
- **Relationship name:** Item
- **Relationship type:** relationship

### Name

- **Type:** string
- **Properties:** Create, Filter, Sort
- **Description:** Name of the tag. If this value does not already exist, a new TagDefinition is created and becomes the parent of this Tag object. Otherwise, a TagDefinition with the same name becomes the parent of this Tag object. Parent relationships are created automatically.

### TagDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the parent TagDefinition object that owns the tag.
- **Relationship name:** TagDefinition
- **Relationship type:** relationship
- **Refers to:** [TagDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tagdefinition.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Defines the visibility of a tag.

Valid values:
- **Possible values:**
  - **Public** — Public — The tag can be viewed and manipulated by all users in an organization.
  - **Personal** — Personal — The tag can be viewed or manipulated only by a user with a matching `OwnerId`.

## Usage

DashboardTag stores the relationship between its parent TagDefinition and the Dashboard being tagged. Tag objects act as metadata, allowing users to describe and organize their data.

When a tag is deleted, its parent TagDefinition will also be deleted if the name is not being used; otherwise, the parent remains. Deleting a TagDefinition sends it to the Recycle Bin, along with any associated tag entries.

