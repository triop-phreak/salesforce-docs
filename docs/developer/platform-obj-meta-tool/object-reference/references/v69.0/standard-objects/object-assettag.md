---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 464295c8aa64b9a1f2b454b56d8c077296e0a81a5420e5ba10ea4ddfe6ec83d2
title: AssetTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assettag.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assettag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 929ccb7753fb3f7f067bd2475fa5f73ac3aa655f246cf1d7a1194826b43d87fd
products:
  - Salesforce Platform
---

# AssetTag

Associates a word or short phrase with an Asset.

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

AssetTag stores the relationship between its parent TagDefinition and the Asset being tagged. Tag objects act as metadata, allowing users to describe and organize their data.

When a tag is deleted, its parent TagDefinition will also be deleted if the name is not being used; otherwise, the parent remains. Deleting a TagDefinition sends it to the Recycle Bin, along with any associated tag entries.

