---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71667e1df8d942b6cd2bf0889f6fd8c208d75f40ae4f8d645561cdcfdbb28e25
title: SolutionTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-solutiontag.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solutiontag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84114b16bac7a524208d567b5542b45bc2df0c66c703cd893f47c807b4cd22b8
products:
  - Salesforce Platform
---

# SolutionTag

Associates a word or short phrase with a Solution.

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

SolutionTag stores the relationship between its parent TagDefinition and the Solution being tagged. Tag objects act as metadata, allowing users to describe and organize their data.

When a tag is deleted, its parent TagDefinition will also be deleted if the name is not being used; otherwise, the parent remains. Deleting a TagDefinition sends it to the Recycle Bin, along with any associated tag entries.

