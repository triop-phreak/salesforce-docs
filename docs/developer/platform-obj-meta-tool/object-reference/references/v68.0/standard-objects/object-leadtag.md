---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 549d0dd7e81388efe7a2cb5422ef7c330464390b4adf69f67368525874e21e22
title: LeadTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-leadtag.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-leadtag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0d4f249fe0d0ae6f34e194e03b6b405b0d14f8a8a9770c4da683e859742e19c
products:
  - Salesforce Platform
---

# LeadTag

Associates a word or short phrase with a Lead.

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

LeadTag stores the relationship between its parent TagDefinition and the Lead being tagged. Tag objects act as metadata, allowing users to describe and organize their data.

When a tag is deleted, its parent TagDefinition will also be deleted if the name is not being used; otherwise, the parent remains. Deleting a TagDefinition sends it to the Recycle Bin, along with any associated tag entries.

